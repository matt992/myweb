import { useState } from 'react'
import PrimaryButton from './PrimaryButton'
import Reveal from './Reveal'

const serifFont = "font-['Fraunces','Noto_Serif_TC','PingFang_TC',serif]"

const inputClasses =
  'w-full rounded-xl border border-[#6B665F] bg-white px-4 py-3 text-[15px] text-[#2E2A26] placeholder:text-[#6B665F] transition-all duration-200 focus:border-[#A85334] focus:shadow-[0_0_0_4px_rgba(201,111,74,0.16)] focus:outline-none'

function Field({ id, label, required = false, hint, children }) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-semibold text-[#2E2A26]"
      >
        {label}
        {required ? (
          <span aria-hidden="true" className="ml-1 text-[#A85334]">
            *
          </span>
        ) : null}
      </label>
      {children}
      {hint ? (
        <p className="mt-1.5 text-xs text-[#6B665F]">{hint}</p>
      ) : null}
    </div>
  )
}

const contactItems = [
  {
    label: '電子郵件',
    value: 'hello@s-class.edu.tw',
    href: 'mailto:hello@s-class.edu.tw',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-5 w-5">
        <rect x="3" y="5" width="18" height="14" rx="2.5" />
        <path d="M3.5 7l8.5 6 8.5-6" />
      </svg>
    ),
  },
  {
    label: '聯絡電話',
    value: '(02) 2345-6789',
    href: 'tel:+886223456789',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-5 w-5">
        <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.4 1.8.6 2.8.8a2 2 0 0 1 1.7 2z" />
      </svg>
    ),
  },
  {
    label: '服務時間',
    value: '週一至週五 09:00–18:00',
    href: null,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-5 w-5">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
]

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.checkValidity()) {
      form.reportValidity()
      return
    }
    setSubmitted(true)
    form.reset()
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-28 bg-[#F6F1EA] py-20 sm:py-28"
    >
      <div id="register" className="mx-auto max-w-6xl scroll-mt-28 px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal className="flex flex-col gap-7">
            <div>
              <p className="inline-flex items-center gap-2.5 rounded-full border border-[#2E2A26]/10 bg-white px-4 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#2E2A26] shadow-sm sm:text-xs">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#C96F4A]" />
                開始使用
              </p>
              <h2
                id="contact-heading"
                className={`mt-5 text-3xl font-semibold leading-[1.3] tracking-tight text-[#2E2A26] sm:text-4xl ${serifFont}`}
              >
                立即報名課程，
                <span className="mt-1 block italic text-[#C96F4A]">
                  或預約校園示範。
                </span>
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-[#6B665F] sm:text-lg">
                填寫右側表單，S-Class
                團隊會在一個工作日內與您聯繫，依學校規模安排適合的導入方式。
              </p>
            </div>

            <ul className="flex flex-col gap-4">
              {contactItems.map((item) => (
                <li key={item.label} className="flex items-center gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[#5E2A22] text-[#DFA07E]">
                    {item.icon}
                  </span>
                  <div>
                    <p className="text-xs font-medium text-[#6B665F]">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-[15px] font-semibold text-[#2E2A26] transition-colors duration-200 hover:text-[#A85334] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A85334]"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-[15px] font-semibold text-[#2E2A26]">
                        {item.value}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <p className="rounded-2xl border border-[#2E2A26]/10 bg-white p-5 text-sm leading-relaxed text-[#6B665F]">
              團體報名（10 校以上）可另行安排到校說明會，請於留言註明預計人數與時段。
            </p>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-3xl border border-[#2E2A26]/10 bg-white p-6 shadow-[0_32px_64px_-40px_rgba(46,42,38,0.45)] sm:p-8">
              <div
                role="status"
                aria-live="polite"
                className={submitted ? 'mb-6' : 'hidden'}
              >
                <div className="flex items-start gap-3 rounded-2xl border border-[#C96F4A]/30 bg-[#C96F4A]/10 p-4">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#A85334]">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M8.5 12.5l2.5 2.5 4.5-5" />
                  </svg>
                  <div>
                    <p className="text-sm font-semibold text-[#2E2A26]">
                      報名已送出
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#6B665F]">
                      我們將在一個工作日內以電子郵件與您聯繫確認。
                    </p>
                  </div>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field id="school" label="學校名稱" required>
                    <input
                      id="school"
                      name="school"
                      type="text"
                      required
                      autoComplete="organization"
                      placeholder="例如：明德國中"
                      className={inputClasses}
                    />
                  </Field>
                  <Field id="name" label="您的姓名" required>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="王小明"
                      className={inputClasses}
                    />
                  </Field>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field id="role" label="您的身分" required>
                    <div className="relative">
                      <select
                        id="role"
                        name="role"
                        required
                        defaultValue=""
                        className={`${inputClasses} appearance-none pr-10`}
                      >
                        <option value="" disabled>
                          請選擇
                        </option>
                        <option value="admin">行政人員</option>
                        <option value="teacher">教師</option>
                        <option value="student">學生</option>
                        <option value="parent">家長</option>
                      </select>
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B665F]"
                      >
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </div>
                  </Field>
                  <Field id="email" label="電子郵件" required>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="name@school.edu.tw"
                      className={inputClasses}
                    />
                  </Field>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field id="phone" label="聯絡電話">
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="0912-345-678"
                      className={inputClasses}
                    />
                  </Field>
                  <Field id="topic" label="想報名的課程或活動" required>
                    <div className="relative">
                      <select
                        id="topic"
                        name="topic"
                        required
                        defaultValue=""
                        className={`${inputClasses} appearance-none pr-10`}
                      >
                        <option value="" disabled>
                          請選擇
                        </option>
                        <option value="workshop">Share Calendar 工作坊</option>
                        <option value="rollout">課程報名系統導入</option>
                        <option value="demo">校園行事曆示範</option>
                        <option value="unsure">尚未確定，需要建議</option>
                      </select>
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B665F]"
                      >
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </div>
                  </Field>
                </div>

                <Field id="message" label="補充說明" hint="選填：想先了解的功能、校內人數或預計上線時間。">
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="例如：全校 24 班，希望在下學期前完成導入。"
                    className={`${inputClasses} resize-y`}
                  />
                </Field>

                <label
                  htmlFor="consent"
                  className="flex items-start gap-3 text-sm leading-relaxed text-[#6B665F]"
                >
                  <input
                    id="consent"
                    name="consent"
                    type="checkbox"
                    required
                    className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#6B665F] accent-[#C96F4A]"
                  />
                  <span>
                    我已閱讀並同意 S-Class 個人資料使用規範，並同意以此資料回覆報名事宜。
                    <span aria-hidden="true" className="ml-1 text-[#A85334]">
                      *
                    </span>
                  </span>
                </label>

                <PrimaryButton type="submit" variant="ink" size="lg" className="w-full sm:w-auto">
                  立即報名課程
                </PrimaryButton>
                <p className="text-xs text-[#6B665F]">
                  帶 * 為必填欄位。送出即表示同意我們以電子郵件與您聯繫。
                </p>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
