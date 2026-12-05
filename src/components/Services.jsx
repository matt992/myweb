import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const headingFont = "font-['Inter','PingFang_TC','Microsoft_JhengHei',sans-serif]"

const iconProps = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  className: 'h-6 w-6',
}

const services = [
  {
    title: 'Share Calendar 共享行事曆',
    description:
      '全校課程、社團與活動集中於一頁，依身分分層授權，任何更新即時同步到所有成員。',
    featured: true,
    icon: (
      <svg viewBox="0 0 24 24" {...iconProps}>
        <rect x="3" y="5" width="18" height="16" rx="2.5" />
        <path d="M8 3v4M16 3v4M3 10h18" />
        <path d="M9 15.5l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: '課程與活動報名',
    description:
      '線上表單一鍵開放報名，名額即時更新，額滿自動關閉並產生參加名單。',
    icon: (
      <svg viewBox="0 0 24 24" {...iconProps}>
        <circle cx="12" cy="12" r="9" />
        <path d="M8.5 12.5l2.5 2.5 4.5-5" />
      </svg>
    ),
  },
  {
    title: '行程衝突提醒',
    description:
      '自動偵測撞課與重疊活動，提早在行事曆標註，減少臨時更動的溝通成本。',
    icon: (
      <svg viewBox="0 0 24 24" {...iconProps}>
        <path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
        <path d="M13.7 21a2 2 0 0 1-3.4 0" />
      </svg>
    ),
  },
  {
    title: '家長與學生視圖',
    description:
      '依身分顯示專屬行事曆，重要日期一鍵加入手機日曆，家長不錯過家長會與校外教學。',
    icon: (
      <svg viewBox="0 0 24 24" {...iconProps}>
        <path d="M17 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9.5" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    title: '學期統計與匯出',
    description:
      '匯出報名與出席紀錄，協助教務處整理學期活動成果與補助申請文件。',
    icon: (
      <svg viewBox="0 0 24 24" {...iconProps}>
        <path d="M18 20V10M12 20V4M6 20v-6" />
      </svg>
    ),
  },
  {
    title: '校園資料安全',
    description:
      '資料加密傳輸，僅校內授權帳號可存取，並提供角色權限控管與操作紀錄。',
    icon: (
      <svg viewBox="0 0 24 24" {...iconProps}>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
]

function ServiceCard({ service, index }) {
  return (
    <Reveal delay={index * 70} className="h-full">
      <article
        className={`flex h-full flex-col rounded-3xl border bg-white p-6 transition-all duration-300 motion-reduce:transition-none sm:p-7 ${
          service.featured
            ? 'border-[#C96F4A]/30 shadow-[0_24px_48px_-32px_rgba(46,42,38,0.3)]'
            : 'border-[#2E2A26]/10 hover:-translate-y-1 hover:border-[#C96F4A]/30 hover:shadow-[0_24px_48px_-32px_rgba(46,42,38,0.25)]'
        }`}
      >
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#C96F4A]/10 text-[#A85334]">
          {service.icon}
        </span>
        <h3
          className={`mt-5 text-lg font-bold leading-snug text-[#2E2A26] ${headingFont}`}
        >
          {service.title}
        </h3>
        <p className="mt-2.5 flex-1 text-[15px] leading-relaxed text-[#6B665F]">
          {service.description}
        </p>
        {service.featured ? (
          <span className="mt-5 inline-flex w-fit rounded-full bg-[#C96F4A]/10 px-3 py-1 text-xs font-semibold text-[#A85334]">
            核心功能
          </span>
        ) : null}
      </article>
    </Reveal>
  )
}

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-24 bg-[#F6F1EA] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div id="services-heading">
          <SectionHeading
            eyebrow="服務項目"
            title="圍繞共享行事曆，把校園流程一次搞定"
            description="從行程同步到課程報名，S-Class 以一個共享行事曆為核心，串起行政、教師與學生的日常。"
          />
        </div>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {services.map((service, index) => (
            <li key={service.title} className="h-full">
              <ServiceCard service={service} index={index} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
