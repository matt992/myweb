import { useMemo, useState } from 'react'

const headingFont = "font-['Inter','PingFang_TC','Microsoft_JhengHei',sans-serif]"

const WEEKDAYS = ['日', '一', '二', '三', '四', '五', '六']
const WEEKDAYS_MON_FIRST = ['一', '二', '三', '四', '五', '六', '日']

const KIND_STYLES = {
  admin: 'bg-[#C96F4A]/10 text-[#A85334]',
  club: 'bg-[#C96F4A]/10 text-[#A85334]',
  exam: 'bg-[#2E2A26]/10 text-[#2E2A26]/75',
  activity: 'bg-[#2E2A26]/10 text-[#2E2A26]/75',
}

const KIND_LABELS = {
  admin: '行政',
  club: '社團',
  exam: '考試',
  activity: '活動',
}

const EVENT_SEEDS = [
  { offset: -5, time: '08:00', title: '朝會演講', kind: 'admin' },
  { offset: -2, time: '15:00', title: '社團聯合展演', kind: 'club' },
  { offset: 0, time: '08:30', title: '全校晨會', kind: 'admin' },
  { offset: 0, time: '10:00', title: '九年級數學段考', kind: 'exam' },
  { offset: 0, time: '14:00', title: '校慶園遊會彩排', kind: 'activity' },
  { offset: 2, time: '09:00', title: '家長座談會', kind: 'admin' },
  { offset: 3, time: '13:30', title: '科學展覽初選', kind: 'activity' },
  { offset: 6, time: '10:00', title: '英文朗讀比賽', kind: 'activity' },
  { offset: 9, time: '08:30', title: '全校晨會', kind: 'admin' },
  { offset: 12, time: '19:00', title: '期末家長日', kind: 'admin' },
]

const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate())
const addDays = (d, n) => {
  const x = new Date(d)
  x.setDate(x.getDate() + n)
  return x
}
const sameDay = (a, b) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate()
const dateKey = (d) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`

const TODAY = startOfDay(new Date())
const EVENTS = EVENT_SEEDS.map((e) => ({ ...e, date: addDays(TODAY, e.offset) }))
const EVENTS_BY_DAY = EVENTS.reduce((map, event) => {
  const key = dateKey(event.date)
  map[key] = map[key] || []
  map[key].push(event)
  return map
}, {})

function TodayBadge({ children }) {
  return (
    <span
      className={`grid h-5 w-5 place-items-center rounded-full bg-[#2E2A26] text-[10px] font-bold text-[#F6F1EA] ${headingFont}`}
    >
      {children}
    </span>
  )
}

function EventChip({ event, withTime = false }) {
  return (
    <span
      className={`block truncate rounded-[4px] px-1 py-px text-[10px] font-semibold leading-4 ${KIND_STYLES[event.kind]}`}
    >
      {withTime ? `${event.time} ${event.title}` : event.title}
    </span>
  )
}

function MonthView({ cursor }) {
  const first = new Date(cursor.getFullYear(), cursor.getMonth(), 1)
  const lead = (first.getDay() + 6) % 7
  const daysInMonth = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0).getDate()
  const rows = Math.ceil((lead + daysInMonth) / 7)
  const cells = Array.from({ length: rows * 7 }, (_, i) => addDays(first, i - lead))

  return (
    <div className="grid grid-cols-7 gap-px bg-[#2E2A26]/10 text-left">
      {WEEKDAYS_MON_FIRST.map((day) => (
        <div
          key={day}
          className="bg-[#F6F1EA] px-1 py-1 text-center text-[10px] font-semibold text-[#6B665F]"
        >
          {day}
        </div>
      ))}
      {cells.map((day) => {
        const outside = day.getMonth() !== cursor.getMonth()
        const isToday = sameDay(day, TODAY)
        const dayEvents = outside ? [] : EVENTS_BY_DAY[dateKey(day)] || []
        const shown = dayEvents.slice(0, 1)
        const more = dayEvents.length - shown.length
        return (
          <div
            key={dateKey(day)}
            className={`min-h-[58px] p-1 ${outside ? 'bg-[#FAF8F5]' : 'bg-white'}`}
          >
            <div className="flex justify-end">
              {isToday ? (
                <TodayBadge>{day.getDate()}</TodayBadge>
              ) : (
                <span
                  className={`text-[11px] leading-5 ${outside ? 'text-[#6B665F]' : 'text-[#2E2A26]/70'}`}
                >
                  {day.getDate()}
                </span>
              )}
            </div>
            <div className="mt-0.5 space-y-0.5">
              {shown.map((event) => (
                <EventChip key={event.title} event={event} />
              ))}
              {more > 0 ? (
                <span className="block text-[10px] text-[#6B665F]">+{more}</span>
              ) : null}
            </div>
          </div>
        )
      })}
    </div>
  )
}

function WeekView({ cursor }) {
  const lead = (cursor.getDay() + 6) % 7
  const start = addDays(cursor, -lead)
  const days = Array.from({ length: 7 }, (_, i) => addDays(start, i))

  return (
    <div className="grid grid-cols-7 gap-px bg-[#2E2A26]/10">
      {days.map((day) => {
        const isToday = sameDay(day, TODAY)
        const dayEvents = EVENTS_BY_DAY[dateKey(day)] || []
        return (
          <div key={dateKey(day)} className="bg-white p-1">
            <div className="flex flex-col items-center gap-0.5 pb-1.5">
              <span className="text-[10px] text-[#6B665F]">
                {WEEKDAYS[day.getDay()]}
              </span>
              {isToday ? (
                <TodayBadge>{day.getDate()}</TodayBadge>
              ) : (
                <span className="text-xs font-bold leading-5 text-[#2E2A26]/80">
                  {day.getDate()}
                </span>
              )}
            </div>
            <div className="min-h-[136px] space-y-1 border-t border-[#2E2A26]/10 pt-1.5">
              {dayEvents.map((event) => (
                <EventChip key={event.title} event={event} withTime />
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}

function DayView({ cursor }) {
  const dayEvents = [...(EVENTS_BY_DAY[dateKey(cursor)] || [])].sort((a, b) =>
    a.time.localeCompare(b.time),
  )

  return (
    <div className="bg-white p-3">
      <div className="flex items-baseline justify-between border-b border-[#2E2A26]/10 pb-2">
        <p className={`text-sm font-bold text-[#2E2A26] ${headingFont}`}>
          {cursor.getMonth() + 1} 月 {cursor.getDate()} 日（{WEEKDAYS[cursor.getDay()]}）
        </p>
        <p className="text-[11px] text-[#6B665F]">{dayEvents.length} 個行程</p>
      </div>
      {dayEvents.length === 0 ? (
        <p className="py-10 text-center text-xs text-[#6B665F]">
          這天沒有安排行程
        </p>
      ) : (
        <ul className="divide-y divide-[#2E2A26]/8">
          {dayEvents.map((event) => (
            <li key={event.title} className="flex items-center gap-3 py-2.5">
              <span className="w-11 shrink-0 text-[11px] font-semibold tabular-nums text-[#6B665F]">
                {event.time}
              </span>
              <span
                className={`flex-1 truncate rounded-md border-l-[3px] border-[#C96F4A] px-2.5 py-1.5 text-xs font-semibold ${KIND_STYLES[event.kind]}`}
              >
                {event.title}
              </span>
              <span className="hidden shrink-0 rounded-full border border-[#2E2A26]/10 bg-[#F6F1EA] px-2 py-0.5 text-[10px] font-semibold text-[#6B665F] sm:block">
                {KIND_LABELS[event.kind]}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

const VIEWS = [
  { id: 'month', label: '月' },
  { id: 'week', label: '週' },
  { id: 'day', label: '日' },
]

export default function CalendarMock() {
  const [view, setView] = useState('month')
  const [cursor, setCursor] = useState(() => startOfDay(new Date()))

  const unit = view === 'month' ? '月' : view === 'week' ? '週' : '日'

  const shift = (dir) => {
    const next = new Date(cursor)
    if (view === 'month') {
      next.setMonth(next.getMonth() + dir)
    } else {
      next.setDate(next.getDate() + (view === 'week' ? 7 : 1) * dir)
    }
    setCursor(next)
  }

  const rangeLabel = useMemo(() => {
    if (view === 'month') {
      return `${cursor.getFullYear()} 年 ${cursor.getMonth() + 1} 月`
    }
    if (view === 'week') {
      const start = addDays(cursor, -((cursor.getDay() + 6) % 7))
      const end = addDays(start, 6)
      return `${start.getMonth() + 1}/${start.getDate()} – ${end.getMonth() + 1}/${end.getDate()}`
    }
    return `${cursor.getMonth() + 1} 月 ${cursor.getDate()} 日（${WEEKDAYS[cursor.getDay()]}）`
  }, [view, cursor])

  const chevronClasses =
    'grid h-7 w-7 place-items-center rounded-full text-[#6B665F] transition-colors duration-200 hover:bg-[#2E2A26]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A85334]'

  return (
    <div className="mx-auto w-full max-w-[440px] rounded-3xl border border-[#2E2A26]/10 bg-white p-4 shadow-[0_36px_72px_-36px_rgba(46,42,38,0.4)] sm:p-5 lg:max-w-none">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6B665F]">
            Share Calendar
          </p>
          <h2 className={`mt-1.5 text-lg font-bold text-[#2E2A26] ${headingFont}`}>
            S-Class 校園行事曆
          </h2>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#C96F4A]/10 px-3 py-1.5 text-xs font-semibold text-[#A85334]">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#C96F4A] motion-reduce:animate-none"
          />
          即時同步
        </span>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setCursor(TODAY)}
            className="rounded-full border border-[#A85334]/40 px-3 py-1 text-xs font-semibold text-[#A85334] transition-colors duration-200 hover:bg-[#C96F4A]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A85334]"
          >
            今天
          </button>
          <button
            type="button"
            onClick={() => shift(-1)}
            aria-label={`上一個${unit}`}
            className={chevronClasses}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-4 w-4">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => shift(1)}
            aria-label={`下一個${unit}`}
            className={chevronClasses}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-4 w-4">
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>
          <p className={`ml-1.5 text-sm font-bold tracking-tight text-[#2E2A26] sm:text-base ${headingFont}`}>
            {rangeLabel}
          </p>
        </div>

        <div
          role="group"
          aria-label="檢視模式"
          className="flex items-center gap-0.5 rounded-full border border-[#2E2A26]/10 bg-[#F6F1EA] p-0.5"
        >
          {VIEWS.map((item) => {
            const active = view === item.id
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setView(item.id)}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A85334] ${
                  active
                    ? 'bg-white text-[#2E2A26] shadow-sm'
                    : 'text-[#6B665F] hover:text-[#2E2A26]'
                }`}
              >
                {item.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-3 overflow-hidden rounded-xl border border-[#2E2A26]/10">
        {view === 'month' ? <MonthView cursor={cursor} /> : null}
        {view === 'week' ? <WeekView cursor={cursor} /> : null}
        {view === 'day' ? <DayView cursor={cursor} /> : null}
      </div>
    </div>
  )
}
