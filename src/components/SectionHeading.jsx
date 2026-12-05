import Reveal from './Reveal'

const headingFont = "font-['Inter','PingFang_TC','Microsoft_JhengHei',sans-serif]"

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  delay = 0,
}) {
  const alignment =
    align === 'left' ? 'items-start text-left' : 'items-center text-center'

  return (
    <Reveal className={`flex flex-col gap-4 ${alignment}`} delay={delay}>
      <p className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.18em] text-[#6B665F] sm:text-sm">
        <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#C96F4A]" />
        {eyebrow}
      </p>
      <h2
        className={`max-w-3xl text-3xl font-bold leading-[1.25] tracking-tight text-[#2E2A26] sm:text-4xl lg:text-[2.75rem] ${headingFont}`}
      >
        {title}
      </h2>
      {description ? (
        <p className="max-w-2xl text-base leading-relaxed text-[#6B665F] sm:text-lg">
          {description}
        </p>
      ) : null}
    </Reveal>
  )
}
