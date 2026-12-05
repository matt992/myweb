import PrimaryButton from './PrimaryButton'
import Reveal from './Reveal'

const serifFont = "font-['Fraunces','Noto_Serif_TC','PingFang_TC',serif]"

export default function CtaBand() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="relative overflow-hidden bg-[#5E2A22] py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_70%_at_15%_20%,rgba(201,111,74,0.35),transparent_65%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(45%_60%_at_90%_90%,rgba(246,241,234,0.1),transparent_60%)]"
      />

      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
        <Reveal className="flex flex-col items-center gap-7">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#F6F1EA] sm:text-xs">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#DFA07E]" />
            現在開始
          </p>
          <h2
            id="cta-heading"
            className={`max-w-2xl text-3xl font-semibold leading-[1.3] tracking-tight text-[#F6F1EA] sm:text-4xl lg:text-[2.75rem] ${serifFont}`}
          >
            本學期的課程與活動，
            <span className="mt-1 block italic text-[#DFA07E]">
              現在就開放報名。
            </span>
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-[#F6F1EA]/80 sm:text-lg">
            留下資料，我們會在一個工作日內與您聯繫，協助共享行事曆在校內展開。
          </p>
          <PrimaryButton href="#register" variant="light" size="lg">
            立即報名課程
          </PrimaryButton>
          <p className="text-sm text-[#F6F1EA]/70">
            或來信{' '}
            <a
              href="mailto:hello@s-class.edu.tw"
              className="font-semibold text-white underline decoration-[#DFA07E] decoration-2 underline-offset-4 transition-colors duration-200 hover:text-[#DFA07E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DFA07E]"
            >
              hello@s-class.edu.tw
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
