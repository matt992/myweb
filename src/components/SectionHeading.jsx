import Reveal from './Reveal'

const serifFont = "font-['Fraunces','Noto_Serif_TC','PingFang_TC',serif]"

export default function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  align = 'center',
  delay = 0,
}) {
  const alignment =
    align === 'left' ? 'items-start text-left' : 'items-center text-center'

  return (
    <Reveal className={`flex flex-col gap-5 ${alignment}`} delay={delay}>
      <p className="inline-flex items-center gap-2.5 rounded-full border border-[#2E2A26]/10 bg-white px-4 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#2E2A26] shadow-sm sm:text-xs">
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#C96F4A]" />
        {eyebrow}
      </p>
      <h2
        className={`max-w-3xl text-3xl font-semibold leading-[1.3] tracking-tight text-[#2E2A26] sm:text-4xl lg:text-[2.75rem] ${serifFont}`}
      >
        {title}
        {accent ? (
          <span className="mt-1 block italic text-[#C96F4A]">{accent}</span>
        ) : null}
      </h2>
      {description ? (
        <p className="max-w-2xl text-base leading-relaxed text-[#6B665F] sm:text-lg">
          {description}
        </p>
      ) : null}
    </Reveal>
  )
}
