const variants = {
  accent:
    'bg-[#C96F4A] text-white shadow-[0_18px_40px_-20px_rgba(168,83,52,0.85)] hover:bg-[#A85334]',
  ink: 'bg-[#2E2A26] text-[#F6F1EA] hover:bg-[#A85334] hover:text-white',
  light:
    'bg-white text-[#2E2A26] border border-[#2E2A26]/15 hover:border-[#2E2A26]/40 hover:shadow-[0_16px_32px_-24px_rgba(46,42,38,0.6)]',
}

const sizes = {
  lg: 'px-8 py-4 text-[19px] font-bold',
  md: 'px-7 py-3.5 text-base font-semibold',
  sm: 'px-5 py-2.5 text-sm font-semibold',
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-full text-center transition-all duration-200 ease-out active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A85334] motion-reduce:transition-none motion-reduce:active:scale-100'

export default function PrimaryButton({
  href,
  type = 'button',
  onClick,
  variant = 'accent',
  size = 'lg',
  className = '',
  children,
}) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`

  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  )
}
