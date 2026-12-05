import PrimaryButton from './PrimaryButton'

const headingFont = "font-['Inter','PingFang_TC','Microsoft_JhengHei',sans-serif]"

const serviceLinks = [
  { href: '#services', label: '服務特色' },
  { href: '#how', label: '運作方式' },
  { href: '#stats', label: '成效數據' },
]

const startLinks = [
  { href: '#register', label: '立即報名課程' },
  { href: '#contact', label: '預約校園示範' },
  { href: 'mailto:hello@s-class.edu.tw', label: '團體到校說明會' },
]

export default function Footer() {
  return (
    <footer className="bg-[#2E2A26] text-[#F6F1EA]">
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-7 px-5 py-16 sm:px-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h2
              className={`text-2xl font-bold leading-snug tracking-tight sm:text-3xl ${headingFont}`}
            >
              準備好讓校園行程一目了然了嗎？
            </h2>
            <p className="mt-2.5 text-[15px] text-[#F6F1EA]/70 sm:text-base">
              留下資料，本學期就能開始使用共享行事曆。
            </p>
          </div>
          <PrimaryButton
            href="#register"
            variant="accent"
            size="lg"
            className="shrink-0"
          >
            立即報名課程
          </PrimaryButton>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className={`grid h-9 w-9 place-items-center rounded-xl bg-[#C96F4A] text-sm font-extrabold text-white ${headingFont}`}
            >
              S
            </span>
            <span className={`text-lg font-bold tracking-tight ${headingFont}`}>
              S-Class
            </span>
          </div>
          <p className="mt-4 text-sm font-semibold text-[#F6F1EA]">
            讓校園行程，一目了然
          </p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#F6F1EA]/60">
            為學校打造的共享行事曆與課程報名平台，讓行政、教師與家長即時同步。
          </p>
        </div>

        <nav aria-label="頁尾服務導覽">
          <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-[#F6F1EA]/60">
            服務
          </h3>
          <ul className="mt-4 flex flex-col gap-3">
            {serviceLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-[#F6F1EA]/70 transition-colors duration-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C96F4A]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="頁尾開始導覽">
          <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-[#F6F1EA]/60">
            開始使用
          </h3>
          <ul className="mt-4 flex flex-col gap-3">
            {startLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-sm text-[#F6F1EA]/70 transition-colors duration-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C96F4A]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-[#F6F1EA]/60">
            聯絡
          </h3>
          <ul className="mt-4 flex flex-col gap-3 text-sm text-[#F6F1EA]/70">
            <li>
              <a
                href="mailto:hello@s-class.edu.tw"
                className="transition-colors duration-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C96F4A]"
              >
                hello@s-class.edu.tw
              </a>
            </li>
            <li>
              <a
                href="tel:+886223456789"
                className="transition-colors duration-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C96F4A]"
              >
                (02) 2345-6789
              </a>
            </li>
            <li>週一至週五 09:00–18:00</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-sm text-[#F6F1EA]/60 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© 2026 S-Class. 版權所有。</p>
          <p>為學校而生的共享行事曆</p>
        </div>
      </div>
    </footer>
  )
}
