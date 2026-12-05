import { useEffect, useState } from 'react'
import PrimaryButton from './PrimaryButton'

const navLinks = [
  { href: '#services', label: '服務特色' },
  { href: '#how', label: '運作方式' },
  { href: '#stats', label: '成效數據' },
  { href: '#contact', label: '聯絡我們' },
]

const headingFont = "font-['Inter','PingFang_TC','Microsoft_JhengHei',sans-serif]"

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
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
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 motion-reduce:transition-none ${
        scrolled
          ? 'bg-[#F6F1EA]/90 shadow-[0_1px_0_rgba(46,42,38,0.1)] backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <nav
        aria-label="主要導覽"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:h-[72px] sm:px-8"
      >
        <a
          href="#top"
          className="group flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A85334]"
        >
          <span
            aria-hidden="true"
            className={`grid h-9 w-9 place-items-center rounded-xl bg-[#2E2A26] text-sm font-extrabold text-[#F6F1EA] transition-transform duration-300 group-hover:rotate-6 motion-reduce:transition-none ${headingFont}`}
          >
            S
          </span>
          <span className={`text-lg font-bold tracking-tight ${headingFont}`}>
            S-Class
          </span>
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-[#2E2A26]/75 transition-colors duration-200 hover:text-[#A85334] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A85334]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <PrimaryButton href="#register" variant="ink" size="sm">
            立即報名課程
          </PrimaryButton>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? '關閉選單' : '開啟選單'}
          className="grid h-11 w-11 place-items-center rounded-full border border-[#2E2A26]/15 bg-white/70 text-[#2E2A26] transition-colors duration-200 hover:border-[#2E2A26]/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A85334] lg:hidden"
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
        className={`absolute inset-x-0 top-full border-t border-[#2E2A26]/10 bg-[#F6F1EA]/95 px-5 pb-6 pt-3 shadow-[0_24px_48px_-32px_rgba(46,42,38,0.5)] backdrop-blur-xl transition-all duration-300 motion-reduce:transition-none lg:hidden ${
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
      </div>
    </header>
  )
}
