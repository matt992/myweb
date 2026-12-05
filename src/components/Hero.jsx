import CalendarMock from './CalendarMock'
import PrimaryButton from './PrimaryButton'
import Reveal from './Reveal'

const headingFont = "font-['Inter','PingFang_TC','Microsoft_JhengHei',sans-serif]"

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pb-20 pt-28 sm:pb-24 sm:pt-36 lg:pb-28 lg:pt-44"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 hidden h-[480px] w-[480px] rounded-full bg-[#C96F4A]/10 blur-3xl motion-reduce:blur-none lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-56 -left-40 h-[420px] w-[420px] rounded-full bg-[#2E2A26]/5 blur-3xl motion-reduce:blur-none"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <Reveal className="flex flex-col items-start gap-6">
          <span className="inline-flex items-center gap-2.5 rounded-full border border-[#2E2A26]/10 bg-white px-4 py-2 text-xs font-semibold text-[#6B665F] shadow-sm sm:text-sm">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#C96F4A]"
            />
            為學校打造的共享行事曆
          </span>

          <h1
            id="hero-heading"
            className={`text-[2.5rem] font-extrabold leading-[1.18] tracking-tight text-[#2E2A26] sm:text-5xl lg:text-[3.5rem] ${headingFont}`}
          >
            一個行事曆，
            <br className="hidden sm:block" />
            掌握全校
            <span className="text-[#C96F4A]">課程與活動</span>
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-[#6B665F] sm:text-lg">
            S-Class Share Calendar
            把課表、考試、社團與校園活動集中在同一頁，師生與家長即時同步，課程報名線上完成——不再錯過任何重要安排。
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <PrimaryButton href="#register" variant="accent" size="lg">
              立即報名課程
            </PrimaryButton>
            <a
              href="#services"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#2E2A26]/15 bg-white px-7 py-4 text-[15px] font-semibold text-[#2E2A26] transition-all duration-200 hover:border-[#2E2A26]/40 hover:shadow-[0_16px_32px_-24px_rgba(46,42,38,0.6)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A85334]"
            >
              查看服務特色
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5 motion-reduce:transition-none"
              >
                <path d="M12 5v14" />
                <path d="M6 13l6 6 6-6" />
              </svg>
            </a>
          </div>

          <p className="text-sm text-[#6B665F]">
            已服務{' '}
            <strong className="font-semibold text-[#2E2A26]">128 所學校</strong>{' '}
            · 30 天免費試用 · 無需信用卡
          </p>
        </Reveal>

        <Reveal delay={150} className="relative">
          <CalendarMock />

          <div className="absolute -bottom-6 left-0 rounded-2xl bg-[#2E2A26] px-4 py-3 shadow-[0_20px_40px_-20px_rgba(46,42,38,0.8)] sm:-left-6">
            <p className="text-[11px] font-medium text-[#F6F1EA]/70">
              今日新報名
            </p>
            <p
              className={`mt-0.5 text-lg font-bold text-[#F6F1EA] ${headingFont}`}
            >
              + 24 人
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
