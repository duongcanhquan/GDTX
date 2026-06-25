import type { ReactNode } from 'react'

type GlassPanelProps = {
  children: ReactNode
  className?: string
  glow?: boolean
  tint?: 'white' | 'sky' | 'pink' | 'mint' | 'sun'
}

const tintMap = {
  white: 'bg-white/85',
  sky: 'bg-sky-50/90',
  pink: 'bg-pink-50/90',
  mint: 'bg-emerald-50/90',
  sun: 'bg-amber-50/90',
}

export function GlassPanel({
  children,
  className = '',
  glow = false,
  tint = 'white',
}: GlassPanelProps) {
  return (
    <div
      className={`vivid-card ${tintMap[tint]} ${glow ? 'ring-2 ring-sky-300/50' : ''} ${className}`}
    >
      <div className="relative z-[1]">{children}</div>
    </div>
  )
}

export function SectionHeader({
  eyebrow,
  title,
  className = '',
  id,
}: {
  eyebrow?: string
  title: string
  className?: string
  id?: string
}) {
  return (
    <div className={`max-w-3xl ${className}`}>
      {eyebrow && (
        <p className="font-display inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-sky-600 shadow-sm sm:text-xs">
          <span className="h-2 w-2 rounded-full bg-gradient-to-r from-pink-400 to-amber-400" />
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className="font-display mt-5 text-[clamp(1.75rem,6vw,2.85rem)] font-extrabold leading-[1.08] tracking-tight text-slate-800"
      >
        <span className="text-rainbow">{title}</span>
      </h2>
    </div>
  )
}
