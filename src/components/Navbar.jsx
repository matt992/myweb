import { useEffect, useState } from 'react'
import PrimaryButton from './PrimaryButton'
import GitHubMark, { GITHUB_URL } from './GitHubMark'

const navLinks = [
  { href: '#services', label: '服務特色' },
  { href: '#how', label: '運作方式' },
  { href: '#stats', label: '成效數據' },
  { href: '#contact', label: '聯絡我們' },
]

const headingFont = "font-['Fraunces','Noto_Serif_TC','PingFang_TC',serif]"

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [barClosed, setBarClosed] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <div className="sticky top-0 z-50">
      {!barClosed ? (
        <div className="relative bg-[#5E2A22] text-[#F6F1EA]">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-3 gap-y-1 px-10 py-2.5 text-center text-xs sm:px-12 sm:text-[13px]">
            <span className="rounded-full bg-[#A85334] px-2.5 py-0.5 text-[10px] font-bold tracking-[0.2em] text-white">
              NEW
            </span>
            <span className="text-[#F6F1EA]/85">
              115 學年度課程與社團報名開放中
            </span>
            <a
              href="#services"
              className="font-semibold text-white underline decoration-[#C96F4A] underline-offset-4 transition-colors duration-200 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DFA07E]"
            >
              查看課程表 →
            </a>
          </div>
          <button
            type="button"
            onClick={() => setBarClosed(true)}
            aria-label="關閉公告"
            className="absolute right-2.5 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full text-[#F6F1EA]/75 transition-colors duration-200 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DFA07E]"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className="h-3.5 w-3.5">
              <path d="M6 6l12 12" />
              <path d="M18 6L6 18" />
            </svg>
          </button>
        </div>
      ) : null}

      <header
        className={`transition-all duration-300 motion-reduce:transition-none ${
          scrolled
            ? 'bg-[#F6F1EA]/90 shadow-[0_1px_0_rgba(46,42,38,0.12)] backdrop-blur-xl'
            : 'bg-transparent'
        }`}
      >
        <nav
          aria-label="主要導覽"
          className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"
        >
          <a
            href="#top"
            className="group flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A85334]"
          >
            <span
              aria-hidden="true"
              className={`grid h-9 w-9 place-items-center rounded-xl bg-[#2E2A26] text-sm font-bold text-[#F6F1EA] transition-transform duration-300 group-hover:rotate-6 motion-reduce:transition-none ${headingFont}`}
            >
              S
            </span>
            <span
              className={`text-lg font-semibold tracking-tight transition-colors duration-300 ${
                scrolled ? 'text-[#2E2A26]' : 'text-[#F6F1EA]'
              } ${headingFont}`}
            >
              S-Class
            </span>
          </a>

          <ul
            className={`hidden items-center gap-1 rounded-full border p-1.5 backdrop-blur-md md:flex ${
              scrolled
                ? 'border-[#2E2A26]/10 bg-white/80'
                : 'border-white/15 bg-[#2E2A26]/75'
            }`}
          >
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`block rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A85334] ${
                    scrolled
                      ? 'text-[#2E2A26]/75 hover:bg-[#F6F1EA] hover:text-[#2E2A26]'
                      : 'text-[#F6F1EA]/80 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub 專案原始碼（另開新視窗）"
              className={`grid h-10 w-10 place-items-center rounded-full border transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A85334] ${
                scrolled
                  ? 'border-[#2E2A26]/15 text-[#2E2A26] hover:border-[#2E2A26]/40 hover:bg-white'
                  : 'border-white/25 text-[#F6F1EA] hover:bg-white/10 hover:text-white'
              }`}
            >
              <GitHubMark className="h-5 w-5" />
            </a>
            <PrimaryButton
              href="#register"
              variant={scrolled ? 'ink' : 'light'}
              size="sm"
            >
              立即報名課程
            </PrimaryButton>
          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? '關閉選單' : '開啟選單'}
            className={`grid h-11 w-11 place-items-center rounded-full border transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A85334] md:hidden ${
              scrolled
                ? 'border-[#2E2A26]/15 bg-white/70 text-[#2E2A26] hover:border-[#2E2A26]/40'
                : 'border-white/25 bg-white/10 text-[#F6F1EA] hover:bg-white/20'
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
              className="h-5 w-5"
            >
              {open ? (
                <>
                  <path d="M6 6l12 12" />
                  <path d="M18 6L6 18" />
                </>
              ) : (
                <>
                  <path d="M4 7h16" />
                  <path d="M4 12h16" />
                  <path d="M4 17h16" />
                </>
              )}
            </svg>
          </button>
        </nav>

        <div
          id="mobile-menu"
          className={`absolute inset-x-0 top-full border-t border-[#2E2A26]/10 bg-[#F6F1EA]/95 px-5 pb-6 pt-3 shadow-[0_24px_48px_-32px_rgba(46,42,38,0.5)] backdrop-blur-xl transition-all duration-300 motion-reduce:transition-none md:hidden ${
            open
              ? 'visible translate-y-0 opacity-100'
              : 'invisible -translate-y-2 opacity-0'
          }`}
        >
          <ul className="flex flex-col">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-[#2E2A26]/10 py-3.5 text-base font-medium text-[#2E2A26] transition-colors duration-200 hover:text-[#A85334]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <PrimaryButton
            href="#register"
            variant="accent"
            size="md"
            className="mt-5 w-full"
            onClick={() => setOpen(false)}
          >
            立即報名課程
          </PrimaryButton>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex items-center justify-center gap-2 text-sm font-medium text-[#6B665F] transition-colors duration-200 hover:text-[#A85334] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A85334]"
          >
            <GitHubMark className="h-4 w-4" />
            GitHub 專案原始碼
          </a>
        </div>
      </header>
    </div>
  )
}
