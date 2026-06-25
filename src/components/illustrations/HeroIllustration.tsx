type Props = { className?: string }

export function HeroIllustration({ className = '' }: Props) {
  return (
    <svg
      viewBox="0 0 520 560"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Minh họa học sinh GDTX hướng tới tương lai rực rỡ"
    >
      <ellipse cx="260" cy="510" rx="200" ry="32" fill="#38bdf8" fillOpacity="0.2" />

      <circle cx="90" cy="120" r="55" fill="#fbbf24" fillOpacity="0.35" />
      <circle cx="430" cy="90" r="40" fill="#f472b6" fillOpacity="0.4" />
      <circle cx="400" cy="380" r="30" fill="#34d399" fillOpacity="0.45" />

      <path
        d="M80 200 Q160 80 260 110 Q360 80 440 200 L420 440 Q260 490 100 440 Z"
        fill="url(#heroSceneGrad)"
        stroke="#fff"
        strokeWidth="4"
      />

      <g transform="translate(200 155)">
        <circle cx="60" cy="45" r="52" fill="#fcd34d" stroke="#f59e0b" strokeWidth="3" />
        <circle cx="42" cy="38" r="7" fill="#1e293b" />
        <circle cx="78" cy="38" r="7" fill="#1e293b" />
        <path d="M48 62 Q60 74 72 62" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" />
        <path d="M20 95 Q60 120 100 95 L95 180 Q60 200 25 180 Z" fill="#38bdf8" />
        <path d="M35 110 L60 95 L85 110" stroke="#0ea5e9" strokeWidth="3" strokeLinecap="round" />
      </g>

      <g transform="translate(120 280)">
        <rect x="0" y="0" width="200" height="140" rx="20" fill="#a78bfa" stroke="#7c3aed" strokeWidth="3" />
        <rect x="20" y="22" width="160" height="96" rx="10" fill="#ede9fe" />
        <rect x="38" y="42" width="60" height="10" rx="5" fill="#8b5cf6" />
        <rect x="38" y="62" width="90" height="10" rx="5" fill="#c4b5fd" />
        <rect x="38" y="82" width="75" height="10" rx="5" fill="#c4b5fd" />
        <circle cx="165" cy="35" r="10" fill="#f472b6" />
      </g>

      <g transform="translate(310 250)">
        <path d="M0 80 L50 20 L100 50 L70 120 Z" fill="#34d399" stroke="#059669" strokeWidth="3" />
        <rect x="55" y="0" width="70" height="90" rx="12" fill="#fb7185" stroke="#e11d48" strokeWidth="3" transform="rotate(12 90 45)" />
        <text x="68" y="55" fill="white" fontSize="28" fontWeight="800" transform="rotate(12 90 45)">AI</text>
      </g>

      <g transform="translate(60 420)">
        <rect x="0" y="0" width="400" height="56" rx="28" fill="white" fillOpacity="0.9" stroke="#38bdf8" strokeWidth="3" />
        <text x="200" y="38" textAnchor="middle" fill="#0369a1" fontSize="20" fontWeight="800" fontFamily="system-ui">
          Học Văn Hóa · Nắm Nghề Trong Tay
        </text>
      </g>

      <path d="M450 180 L490 140 M490 180 L450 140" stroke="#fbbf24" strokeWidth="6" strokeLinecap="round" />
      <path d="M30 300 L55 275 M55 300 L30 275" stroke="#f472b6" strokeWidth="5" strokeLinecap="round" />

      <defs>
        <linearGradient id="heroSceneGrad" x1="80" y1="100" x2="440" y2="440">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="40%" stopColor="#fbcfe8" />
          <stop offset="100%" stopColor="#bae6fd" />
        </linearGradient>
      </defs>
    </svg>
  )
}
