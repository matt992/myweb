import { useEffect, useRef, useState } from 'react'

const serifFont = "font-['Fraunces','Noto_Serif_TC','PingFang_TC',serif]"

const stats = [
  { value: 128, decimals: 0, suffix: '', label: '所合作學校', note: '涵蓋國中小與高中職' },
  { value: 45000, decimals: 0, suffix: '+', label: '學期報名人次', note: '每學期持續成長' },
  { value: 4.9, decimals: 1, suffix: '', label: '平均使用滿意度', note: '滿分 5 分' },
  { value: 99.9, decimals: 1, suffix: '%', label: '行事曆同步率', note: '過去 12 個月' },
]

function formatValue(value, decimals) {
  if (decimals > 0) return value.toFixed(decimals)
  return Math.round(value).toLocaleString('en-US')
}

function useCountUp(target, decimals, duration = 1500) {
  const ref = useRef(null)
  const [value, setValue] = useState(0)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const reduceMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduceMotion || typeof IntersectionObserver === 'undefined') {
      setValue(target)
      return
    }

    let frame = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const start = performance.now()
        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1)
          const eased = 1 - Math.pow(1 - progress, 3)
          setValue(target * eased)
          if (progress < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.4 },
    )

    observer.observe(node)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [target, duration])

  return [ref, value]
}

function StatItem({ stat }) {
  const [ref, value] = useCountUp(stat.value, stat.decimals)
  const finalText = `${formatValue(stat.value, stat.decimals)}${stat.suffix}`

  return (
    <div
      ref={ref}
      className="flex flex-col items-center px-2 text-center lg:border-l lg:border-[#2E2A26]/10 lg:first:border-l-0"
    >
      <p
        className={`text-[2.5rem] font-semibold leading-none tracking-tight text-[#C96F4A] tabular-nums sm:text-5xl lg:text-[3.25rem] ${serifFont}`}
      >
        <span aria-hidden="true">
          {formatValue(value, stat.decimals)}
          {stat.suffix}
        </span>
        <span className="sr-only">{finalText}</span>
      </p>
      <p className="mt-3.5 text-sm font-semibold text-[#2E2A26] sm:text-base">
        {stat.label}
      </p>
      <p className="mt-1 text-xs text-[#6B665F]">{stat.note}</p>
    </div>
  )
}

export default function Stats() {
  return (
    <section
      id="stats"
      aria-labelledby="stats-heading"
      className="scroll-mt-28 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 id="stats-heading" className="sr-only">
          成效數據
        </h2>
        <div className="grid grid-cols-2 gap-y-12 sm:gap-x-6 lg:grid-cols-4">
          {stats.map((stat) => (
            <StatItem key={stat.label} stat={stat} />
          ))}
        </div>
      </div>
    </section>
  )
}
