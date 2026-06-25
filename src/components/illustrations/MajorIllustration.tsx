type MajorIllustrationProps = {
  variant: 'language' | 'tech' | 'creative' | 'business'
  className?: string
}

export function MajorIllustration({ variant, className = '' }: MajorIllustrationProps) {
  const scenes = {
    language: (
      <>
        <circle cx="200" cy="120" r="50" fill="#fbbf24" fillOpacity="0.5" />
        <rect x="80" y="180" width="240" height="140" rx="20" fill="#38bdf8" />
        <ellipse cx="200" cy="160" rx="55" ry="35" fill="#fde68a" />
        <path d="M130 250 Q200 290 270 250" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
        <circle cx="120" cy="100" r="18" fill="#f472b6" />
        <circle cx="290" cy="90" r="14" fill="#34d399" />
      </>
    ),
    tech: (
      <>
        <rect x="70" y="150" width="260" height="160" rx="16" fill="#6366f1" />
        <rect x="95" y="175" width="210" height="110" rx="8" fill="#e0e7ff" />
        <rect x="115" y="195" width="80" height="10" rx="5" fill="#818cf8" />
        <rect x="115" y="215" width="120" height="10" rx="5" fill="#a5b4fc" />
        <circle cx="280" cy="120" r="40" fill="#22d3ee" fillOpacity="0.6" />
        <path d="M300 80 L330 50 L360 80" stroke="#f472b6" strokeWidth="6" strokeLinecap="round" />
      </>
    ),
    creative: (
      <>
        <rect x="90" y="170" width="200" height="150" rx="12" fill="#f472b6" />
        <circle cx="200" cy="130" r="45" fill="#fcd34d" />
        <path d="M60 280 L120 220 L180 260 L240 200 L300 250" stroke="#34d399" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="260" y="160" width="50" height="50" rx="8" fill="#a78bfa" transform="rotate(12 285 185)" />
      </>
    ),
    business: (
      <>
        <rect x="100" y="200" width="200" height="120" rx="16" fill="#34d399" />
        <rect x="130" y="170" width="140" height="40" rx="8" fill="#10b981" />
        <circle cx="200" cy="120" r="40" fill="#fde68a" />
        <path d="M80 320 L160 260 L240 300 L320 240" stroke="#0ea5e9" strokeWidth="8" strokeLinecap="round" />
        <circle cx="310" cy="100" r="22" fill="#fb7185" fillOpacity="0.7" />
      </>
    ),
  }

  return (
    <svg
      viewBox="0 0 400 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {scenes[variant]}
    </svg>
  )
}
