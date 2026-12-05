import { mkdirSync } from 'node:fs'
import { chromium } from 'playwright'
import AxeBuilder from '@axe-core/playwright'

const BASE = process.env.BASE_URL || 'http://localhost:4173/'
mkdirSync('debug-shots', { recursive: true })

const results = []
const tally = (name, ok, detail = '') =>
  results.push({ name, ok: !!ok, detail: String(detail) })

const browser = await chromium.launch({ channel: 'chrome', headless: true })

const consoleIssues = []
const pageErrors = []
const badResponses = []

function wire(page, label) {
  page.on('console', (m) => {
    if (m.type() === 'error' || m.type() === 'warning') {
      consoleIssues.push(`[${label}][console.${m.type()}] ${m.text()}`)
    }
  })
  page.on('pageerror', (e) => pageErrors.push(`[${label}] ${e}`))
  page.on('response', (r) => {
    if (r.status() >= 400) badResponses.push(`[${label}] ${r.url()} → HTTP ${r.status()}`)
  })
  page.on('requestfailed', (r) =>
    badResponses.push(`[${label}] ${r.url()} → ${r.failure()?.errorText}`),
  )
}

/* ---------- Desktop ---------- */
const desktop = await browser.newContext({ viewport: { width: 1280, height: 800 } })
const page = await desktop.newPage()
wire(page, 'desktop')

await page.goto(BASE, { waitUntil: 'load' })
await page.waitForLoadState('networkidle').catch(() => {})
await page.waitForTimeout(1800) // let reveals settle
console.log('  [desktop] page loaded — checking SEO/semantics…')

tally('Title contains brand', (await page.title()).includes('S-Class'), await page.title())
tally(
  'meta description ≥ 50 chars',
  ((await page.locator('meta[name="description"]').getAttribute('content')) || '').length >= 50,
)
tally('Single h1', (await page.locator('h1').count()) === 1, `${await page.locator('h1').count()} h1`)
tally(
  'lang attribute',
  (await page.locator('html').getAttribute('lang')) === 'zh-Hant',
  await page.locator('html').getAttribute('lang'),
)

// CTA copy repeated
const ctaCount = await page.getByRole('link', { name: '立即報名課程' }).count()
tally('Primary CTA repeated ≥ 4', ctaCount >= 4, `${ctaCount} links`)

// overflow at three widths
for (const width of [1280, 768, 375]) {
  await page.setViewportSize({ width, height: 800 })
  await page.waitForTimeout(350)
  const delta = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  )
  tally(`No horizontal overflow @${width}`, delta <= 0, `delta ${delta}px`)
}

await page.setViewportSize({ width: 1280, height: 800 })
await page.waitForTimeout(350)

/* ---------- Calendar widget ---------- */
console.log('  [desktop] testing calendar widget…')
const seg = page.getByRole('group', { name: '檢視模式' })

await page.screenshot({ path: 'debug-shots/01-calendar-month.png' })

await seg.getByRole('button', { name: '週' }).click()
const weekLabel = (await page.locator('#main p', { hasText: '–' }).first().textContent()) || ''
tally('Week view label', /\d+\/\d+\s*–\s*\d+\/\d+/.test(weekLabel), weekLabel.trim())
await page.screenshot({ path: 'debug-shots/02-calendar-week.png' })

await seg.getByRole('button', { name: '日' }).click()
const dayCount = await page.getByText('個行程').count()
tally('Day view renders', dayCount >= 1, `${dayCount} match(es)`)
await page.screenshot({ path: 'debug-shots/03-calendar-day.png' })

// navigation arrows shift the range
await page.getByRole('button', { name: '下一個日' }).click()
const shifted = await page.locator('#main p', { hasText: /月 \d+ 日/ }).first().textContent()
tally('Next-day navigation', /12 月 6 日/.test(shifted || ''), (shifted || '').trim())
await page.getByRole('button', { name: '今天' }).click()
const backToday = await page.locator('#main p', { hasText: /月 \d+ 日/ }).first().textContent()
tally('Today resets', /12 月 5 日/.test(backToday || ''), (backToday || '').trim())

/* ---------- Contact form ---------- */
console.log('  [desktop] testing contact form…')
await page.locator('#register').scrollIntoViewIfNeeded()
await page.waitForTimeout(600)

const submit = page.locator('#contact form button[type="submit"]')
await submit.click()
const successShownEarly = await page.getByText('報名已送出').isVisible().catch(() => false)
tally('Empty submit blocked by validation', !successShownEarly, 'no success banner')

await page.fill('#school', '明德國中')
await page.fill('#name', '王小明')
await page.selectOption('#role', 'teacher')
await page.fill('#email', 'wang@school.edu.tw')
await page.selectOption('#topic', 'workshop')
await page.check('#consent')
await submit.click()
await page.getByText('報名已送出').waitFor({ state: 'visible', timeout: 5000 })
tally('Valid submit shows success', true, 'success banner visible')
await page.screenshot({ path: 'debug-shots/04-form-success.png' })

/* ---------- Keyboard access ---------- */
console.log('  [desktop] testing keyboard access…')
await page.reload({ waitUntil: 'load' })
await page.waitForLoadState('networkidle').catch(() => {})
await page.waitForTimeout(1500)
await page.keyboard.press('Tab') // skip link is first focusable
await page.waitForTimeout(600)
const firstFocus = await page.evaluate(() => document.activeElement?.textContent?.trim())
tally('First Tab hits skip link', firstFocus === '跳至主要內容', firstFocus)
await page.keyboard.press('Enter')
await page.waitForTimeout(400)
const mainFocused = await page.evaluate(() => document.activeElement?.id)
tally('Skip link jumps to #main', mainFocused === 'main', `focus id=${mainFocused}`)

// let reveal transitions finish so axe samples final colors
await page.waitForTimeout(1400)

await new AxeBuilder({ page })
  .withTags(['wcag2a', 'wcag2aa'])
  .analyze()
  .then((r) => {
    const v = r.violations.map((x) => `${x.id}×${x.nodes.length}`).join(', ')
    for (const violation of r.violations) {
      for (const node of violation.nodes.slice(0, 6)) {
        console.log(`  [desktop-axe] ${violation.id} | ${node.target.join(' ')} | ${(node.failureSummary || '').slice(0, 160)}`)
      }
    }
    tally('axe WCAG A/AA (desktop)', r.violations.length === 0, v || 'clean')
  })

await desktop.close()

/* ---------- Mobile ---------- */
console.log('  [mobile] testing mobile flows…')
const mobile = await browser.newContext({
  viewport: { width: 375, height: 812 },
  isMobile: true,
  hasTouch: true,
})
const mpage = await mobile.newPage()
wire(mpage, 'mobile')

await mpage.goto(BASE, { waitUntil: 'load' })
await mpage.waitForLoadState('networkidle').catch(() => {})
await mpage.waitForTimeout(1500)
console.log('  [mobile] loaded, probing menu…')
await mpage.screenshot({ path: 'debug-shots/05-mobile-hero.png' })

const menuBtn = mpage.locator('button[aria-controls="mobile-menu"]')
await menuBtn.waitFor({ state: 'visible', timeout: 15000 })
await menuBtn.click({ timeout: 15000 })
tally('Mobile menu opens', (await menuBtn.getAttribute('aria-expanded')) === 'true')
await mpage.screenshot({ path: 'debug-shots/06-mobile-menu.png' })

await mpage.keyboard.press('Escape')
tally('Escape closes menu', (await menuBtn.getAttribute('aria-expanded')) === 'false')

await menuBtn.click()
const expandedBeforeNav = await menuBtn.getAttribute('aria-expanded')
console.log(`  [mobile] menu expanded before nav click: ${expandedBeforeNav}`)
await mpage.locator('#mobile-menu').getByRole('link', { name: '服務特色' }).click({ timeout: 15000 })
await mpage.waitForTimeout(1700)
tally(
  'Menu link scrolls to section',
  await mpage.evaluate(() => window.scrollY > 200),
  `scrollY=${await mpage.evaluate(() => Math.round(window.scrollY))}`,
)
tally('Menu closes after click', (await menuBtn.getAttribute('aria-expanded')) === 'false')

await new AxeBuilder({ page: mpage })
  .withTags(['wcag2a', 'wcag2aa'])
  .analyze()
  .then((r) => {
    const v = r.violations.map((x) => `${x.id}×${x.nodes.length}`).join(', ')
    tally('axe WCAG A/AA (mobile)', r.violations.length === 0, v || 'clean')
  })

await mobile.close()
await browser.close()

/* ---------- Report ---------- */
tally('No console errors/warnings', consoleIssues.length === 0, consoleIssues.join(' | ') || 'clean')
tally('No uncaught page errors', pageErrors.length === 0, pageErrors.join(' | ') || 'clean')
tally('No failed/4xx+ requests', badResponses.length === 0, badResponses.join(' | ') || 'clean')

const failed = results.filter((r) => !r.ok)
for (const r of results) {
  console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.detail ? `  → ${r.detail}` : ''}`)
}
console.log(`\n${results.length - failed.length}/${results.length} checks passed`)
process.exit(failed.length ? 1 : 0)
