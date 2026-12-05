import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const headingFont = "font-['Inter','PingFang_TC','Microsoft_JhengHei',sans-serif]"

const steps = [
  {
    title: '建立校園行事曆',
    description: '匯入現有課表與校曆，設定學期、時段與活動分類。',
  },
  {
    title: '邀請成員加入',
    description: '以班級或部門為單位邀請師生與家長，各自開啟專屬視圖。',
  },
  {
    title: '開放課程報名',
    description: '建立活動與課程表單，分享連結即開始收集報名。',
  },
]

export default function HowItWorks() {
  return (
    <section
      id="how"
      aria-labelledby="how-heading"
      className="scroll-mt-24 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div id="how-heading">
          <SectionHeading
            eyebrow="運作方式"
            title="三個步驟，本學期就能上線"
            description="不需要資訊部門長時間備援，依循既有校曆，當週就能邀請師生加入。"
          />
        </div>

        <ol className="mt-14 grid gap-10 md:mt-16 md:grid-cols-3 md:gap-8">
          {steps.map((step, index) => (
            <li key={step.title}>
              <Reveal delay={index * 100} className="relative">
                <span
                  aria-hidden="true"
                  className={`grid h-12 w-12 place-items-center rounded-full bg-[#2E2A26] text-base font-bold text-[#F6F1EA] ${headingFont}`}
                >
                  {index + 1}
                </span>
                <h3
                  className={`mt-5 text-lg font-bold text-[#2E2A26] ${headingFont}`}
                >
                  {step.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#6B665F]">
                  {step.description}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal delay={120}>
          <figure className="mt-16 rounded-3xl border border-[#2E2A26]/10 bg-[#F6F1EA] p-7 sm:p-10">
            <blockquote
              className={`text-lg font-medium leading-relaxed text-[#2E2A26] sm:text-xl ${headingFont}`}
            >
              「過去用紙本和群組公告，常常有人漏接活動。導入 S-Class
              之後，家長在手機上就能看到所有日期，報名名單也自動整理好。」
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3.5">
              <span
                aria-hidden="true"
                className={`grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#2E2A26] text-sm font-bold text-[#F6F1EA] ${headingFont}`}
              >
                林
              </span>
              <div>
                <p className="text-sm font-semibold text-[#2E2A26]">
                  林怡君 主任
                </p>
                <p className="text-sm text-[#6B665F]">
                  教務處 · 明德國中
                </p>
              </div>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
