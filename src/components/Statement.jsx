import Reveal from './Reveal'

const serifFont = "font-['Fraunces','Noto_Serif_TC','PingFang_TC',serif]"

const tiles = [
  { label: '段考週', date: '12/16', className: 'left-[6%] top-[12%] -rotate-6' },
  { label: '家長座談會', date: '12/18', className: 'left-[22%] top-[64%] rotate-3 hidden md:flex' },
  { label: '社團聯展', date: '12/19', className: 'right-[10%] top-[8%] rotate-6' },
  { label: '校慶彩排', date: '12/26', className: 'right-[24%] bottom-[10%] -rotate-3 hidden md:flex' },
  { label: '期末家長日', date: '1/08', className: 'left-[10%] bottom-[16%] rotate-2 hidden lg:flex' },
  { label: '+24 報名', date: '今天', className: 'right-[38%] top-[20%] rotate-2 hidden lg:flex' },
]

export default function Statement() {
  return (
    <section
      aria-labelledby="statement-heading"
      className="relative overflow-hidden bg-[#F6F1EA] py-24 sm:py-32"
    >
      {tiles.map((tile) => (
        <div
          key={tile.label}
          aria-hidden="true"
          className={`absolute flex w-32 items-center gap-2.5 rounded-xl border border-[#2E2A26]/10 bg-white p-3 shadow-[0_16px_32px_-24px_rgba(46,42,38,0.5)] ${tile.className}`}
        >
          <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-[#C96F4A]" />
          <span className="min-w-0">
            <span className="block truncate text-xs font-semibold text-[#2E2A26]">
              {tile.label}
            </span>
            <span className="block text-[10px] text-[#6B665F]">{tile.date}</span>
          </span>
        </div>
      ))}

      <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
        <Reveal className="flex flex-col items-center gap-6">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-[#2E2A26]/10 bg-white px-4 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#2E2A26] shadow-sm sm:text-xs">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#C96F4A]" />
            校園行程的解方
          </p>
          <h2
            id="statement-heading"
            className={`text-3xl font-semibold leading-[1.35] tracking-tight text-[#2E2A26] sm:text-4xl lg:text-[2.75rem] ${serifFont}`}
          >
            校園行程不需要更多群組，
            <span className="mt-1 block italic text-[#C96F4A]">
              只需要一目了然。
            </span>
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-[#6B665F] sm:text-lg">
            紙本通知與群組轉發容易漏接。S-Class
            把整個學期收進一頁共享行事曆，該誰知道、何時知道，一次說清楚。
          </p>
        </Reveal>
      </div>
    </section>
  )
}
