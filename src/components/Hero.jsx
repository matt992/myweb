import CalendarMock from './CalendarMock'
import PrimaryButton from './PrimaryButton'
import Reveal from './Reveal'

const serifFont = "font-['Fraunces','Noto_Serif_TC','PingFang_TC',serif]"

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative -mt-16 overflow-hidden bg-[#4A201A] pb-24 pt-[7.5rem] sm:-mt-20 sm:pb-28 sm:pt-[8.5rem] lg:pb-32 lg:pt-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_88%_62%,rgba(201,111,74,0.4),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_60%_at_8%_8%,rgba(246,241,234,0.1),transparent_60%)]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <Reveal className="flex flex-col items-start gap-7">
          <span className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-[0.18em] text-[#F6F1EA] sm:text-[13px]">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#DFA07E]"
            />
            給學校的共享行事曆
          </span>

          <h1
            id="hero-heading"
            className={`text-[2.6rem] font-semibold leading-[1.22] tracking-tight text-[#F6F1EA] sm:text-5xl lg:text-[3.6rem] ${serifFont}`}
          >
            一個行事曆，
            <br className="hidden sm:block" />
            掌握全校
            <span className="italic text-[#DFA07E]">課程與活動。</span>
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-[#F6F1EA]/80 sm:text-lg">
            S-Class Share Calendar
            把課表、考試、社團與校園活動集中在同一頁，師生與家長即時同步，課程報名線上完成——不再錯過任何重要安排。
          </p>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <PrimaryButton href="#register" variant="light" size="lg">
              立即報名課程
            </PrimaryButton>
            <a
              href="#services"
              className="group inline-flex items-center justify-center gap-2 text-[15px] font-semibold text-[#F6F1EA] underline decoration-[#DFA07E] decoration-2 underline-offset-8 transition-colors duration-200 hover:text-[#DFA07E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DFA07E]"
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
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
              >
                <path d="M5 12h14" />
                <path d="M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>

          <p className="text-sm text-[#F6F1EA]/70">
            已服務{' '}
            <strong className="font-semibold text-[#F6F1EA]">128 所學校</strong>{' '}
            · 30 天免費試用 · 無需信用卡
          </p>
        </Reveal>

        <Reveal delay={150} className="relative">
          <CalendarMock />

          <div className="absolute -bottom-6 left-0 rounded-2xl bg-[#2E2A26] px-4 py-3 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.6)] sm:-left-6">
            <p className="text-[11px] font-medium text-[#F6F1EA]/70">
              今日新報名
            </p>
            <p
              className={`mt-0.5 text-lg font-bold text-[#F6F1EA] ${serifFont}`}
            >
              + 24 人
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
