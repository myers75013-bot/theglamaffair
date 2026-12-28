interface MonogramProps {
  className?: string
  title?: string
}

/** Interlocking GA monogram: a closed G with a clear spur, crossed by an A. */
export function Monogram({ className, title = 'GA monogram' }: MonogramProps) {
  return (
    <svg className={className} viewBox="0 0 132 96" role="img" aria-label={title}>
      <title>{title}</title>
      <defs>
        <linearGradient id="ga-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f0ddb0" />
          <stop offset="42%" stopColor="#d4b475" />
          <stop offset="100%" stopColor="#a78445" />
        </linearGradient>
      </defs>
      <path
        d="M78 30c-4-10-14-16-26-16C34 14 20 28 20 48s14 34 32 34c12 0 22-6 27-16"
        fill="none"
        stroke="url(#ga-gold)"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M52 50h30v16"
        fill="none"
        stroke="url(#ga-gold)"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M58 84 86 12l28 72"
        fill="none"
        stroke="url(#ga-gold)"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M70 58h32"
        fill="none"
        stroke="url(#ga-gold)"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  )
}
