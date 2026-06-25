import { brandLogos } from '../data/contentData'

type Props = {
  variant?: 'hero' | 'footer' | 'compact'
  className?: string
}

export function BrandLogos({ variant = 'hero', className = '' }: Props) {
  const sizes = {
    hero: { vietmy: 'h-16 sm:h-20', equest: 'h-10 sm:h-12' },
    footer: { vietmy: 'h-12', equest: 'h-8' },
    compact: { vietmy: 'h-10', equest: 'h-7' },
  }

  const s = sizes[variant]

  return (
    <div className={`flex flex-wrap items-center gap-4 sm:gap-6 ${className}`}>
      <img
        src={brandLogos.vietmy}
        alt={brandLogos.vietmyAlt}
        className={`${s.vietmy} w-auto object-contain`}
      />
      <div className="hidden h-10 w-px bg-slate-200 sm:block" aria-hidden="true" />
      <div className="rounded-xl bg-white px-3 py-2 shadow-sm">
        <img
          src={brandLogos.equest}
          alt={brandLogos.equestAlt}
          className={`${s.equest} w-auto object-contain`}
        />
      </div>
    </div>
  )
}
