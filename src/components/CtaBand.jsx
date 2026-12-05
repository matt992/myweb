import PrimaryButton from './PrimaryButton'
import Reveal from './Reveal'

const headingFont = "font-['Inter','PingFang_TC','Microsoft_JhengHei',sans-serif]"

export default function CtaBand() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="relative overflow-hidden bg-[#2E2A26] py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 -top-28 h-72 w-72 rounded-full bg-[#C96F4A]/25 blur-3xl motion-reduce:blur-none"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -right-24 h-80 w-80 rounded-full bg-[#C96F4A]/15 blur-3xl motion-reduce:blur-none"
      />

      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
        <Reveal className="flex flex-col items-center gap-7">
          <p className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.18em] text-[#F6F1EA]/70 sm:text-sm">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#C96F4A]" />
            現在開始
          </p>
          <h2
            id="cta-heading"
            className={`max-w-2xl text-3xl font-bold leading-[1.25] tracking-tight text-[#F6F1EA] sm:text-4xl lg:text-[2.75rem] ${headingFont}`}
          >
            本學期的課程與活動，
            <br className="hidden sm:block" />
            現在就開放報名
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-[#F6F1EA]/75 sm:text-lg">
            留下資料，我們會在一個工作日內與您聯繫，協助共享行事曆在校內展開。
          </p>
          <PrimaryButton href="#register" variant="accent" size="lg">
            立即報名課程
          </PrimaryButton>
          <p className="text-sm text-[#F6F1EA]/60">
            或來信{' '}
            <a
              href="mailto:hello@s-class.edu.tw"
              className="font-semibold text-[#F6F1EA] underline decoration-[#C96F4A] decoration-2 underline-offset-4 transition-colors duration-200 hover:text-[#F6F1EA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C96F4A]"
            >
              hello@s-class.edu.tw
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
