import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const serifFont = "font-['Fraunces','Noto_Serif_TC','PingFang_TC',serif]"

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
    label: '共享核心',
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
    label: '線上報名',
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
    label: '智慧提醒',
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
    label: '角色視圖',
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
    label: '數據整理',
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
    label: '資料安全',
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

const indents = [
  'md:ml-0',
  'md:ml-[2.5rem]',
  'md:ml-[5rem]',
  'md:ml-[7.5rem]',
  'md:ml-[10rem]',
  'md:ml-[12.5rem]',
]

function ServiceRow({ service, index }) {
  return (
    <Reveal delay={index * 60}>
      <article
        style={{ zIndex: services.length - index }}
        className={`relative flex flex-col gap-5 rounded-3xl border border-[#2E2A26]/10 bg-white p-6 shadow-[0_24px_48px_-36px_rgba(46,42,38,0.5)] transition-all duration-300 motion-reduce:transition-none sm:flex-row sm:items-center sm:gap-7 sm:p-7 ${
          index > 0 ? 'md:-mt-9' : ''
        } ${indents[index]} hover:-translate-y-1 hover:shadow-[0_32px_56px_-36px_rgba(46,42,38,0.6)]`}
      >
        <div className="flex items-center gap-5">
          <span
            className={`grid h-16 w-16 shrink-0 place-items-center rounded-2xl sm:h-20 sm:w-20 ${
              service.featured
                ? 'bg-[#5E2A22] text-[#DFA07E]'
                : 'bg-[#C96F4A]/10 text-[#A85334]'
            } ${serifFont} text-xl sm:text-2xl`}
          >
            {String(index + 1).padStart(2, '0')}
          </span>
          <div className="sm:hidden">
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-[#A85334]">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#C96F4A]" />
              {service.label}
            </p>
            <h3 className={`mt-1 text-lg font-semibold leading-snug text-[#2E2A26] ${serifFont}`}>
              {service.title}
            </h3>
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <p className="hidden items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-[#A85334] sm:inline-flex">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#C96F4A]" />
            {service.label}
          </p>
          <h3
            className={`mt-1 hidden text-xl font-semibold leading-snug text-[#2E2A26] sm:block ${serifFont}`}
          >
            {service.title}
          </h3>
          <p className="mt-1.5 text-[15px] leading-relaxed text-[#6B665F]">
            {service.description}
          </p>
          {service.featured ? (
            <span className="mt-4 inline-flex rounded-full bg-[#C96F4A]/10 px-3 py-1 text-xs font-semibold text-[#A85334]">
              核心功能
            </span>
          ) : null}
        </div>

        <span
          aria-hidden="true"
          className="hidden h-11 w-11 shrink-0 place-items-center rounded-full border border-[#2E2A26]/15 text-[#2E2A26] sm:grid"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
            <path d="M7 17L17 7" />
            <path d="M9 7h8v8" />
          </svg>
        </span>
      </article>
    </Reveal>
  )
}

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-28 bg-[#ECEDE0] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div id="services-heading">
          <SectionHeading
            eyebrow="服務項目"
            title="圍繞共享行事曆，"
            accent="把校園流程一次搞定。"
            description="以一個共享行事曆為核心，串起行政、教師與學生的日常。"
          />
        </div>

        <ul className="mt-14 flex flex-col gap-6 lg:mt-16">
          {services.map((service, index) => (
            <li key={service.title}>
              <ServiceRow service={service} index={index} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
