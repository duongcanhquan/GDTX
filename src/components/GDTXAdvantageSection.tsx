import { useReducedMotion } from 'framer-motion'
import { useLayoutEffect, useRef } from 'react'
import { gdtxAdvantage } from '../data/contentData'
import { pageImages } from '../data/pageImages'
import { gsap } from '../motion/gsap'
import { GlassPanel, SectionHeader } from './ui/GlassPanel'
import { VisualImage } from './ui/VisualImage'

const cardTints = ['sun', 'pink', 'mint'] as const
const cardEmojis = ['🔥', '✌️', '💰']

const fromMap = {
  left: { x: -100, y: 30, rotate: -8 },
  right: { x: 100, y: 30, rotate: 8 },
  bottom: { x: 0, y: 80, rotate: 0 },
} as const

export function GDTXAdvantageSection() {
  const reduceMotion = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    if (reduceMotion || !sectionRef.current) return

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.advantage-card').forEach((card, i) => {
        const dir = gdtxAdvantage.cards[i]?.direction ?? 'bottom'
        const from = fromMap[dir]

        gsap.fromTo(
          card,
          { ...from, opacity: 0, scale: 0.85 },
          {
            x: 0,
            y: 0,
            rotate: 0,
            opacity: 1,
            scale: 1,
            duration: 0.9,
            ease: 'back.out(1.6)',
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              toggleActions: 'play none none reverse',
            },
          },
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reduceMotion])

  return (
    <section
      ref={sectionRef}
      id="loi-the-gdtx"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28"
      aria-labelledby="gdtx-advantage-title"
    >
      <SectionHeader
        eyebrow={gdtxAdvantage.subtitle}
        title={gdtxAdvantage.title}
        id="gdtx-advantage-title"
      />

      <div className="mt-12 grid gap-6 md:grid-cols-3 md:gap-7">
        {gdtxAdvantage.cards.map((card, index) => {
          const img = pageImages.advantage[index]
          return (
            <div key={card.id} className="advantage-card">
              <GlassPanel glow={index === 1} tint={cardTints[index]} className="h-full overflow-hidden p-0">
                <VisualImage
                  src={img.src}
                  alt={img.alt}
                  aspect="video"
                  overlay="cool"
                  className="rounded-none rounded-t-[1.5rem]"
                />
                <div className="p-6 sm:p-7">
                  <span className="text-3xl" aria-hidden="true">
                    {cardEmojis[index]}
                  </span>
                  <span className="font-display mt-3 block text-xs font-bold uppercase tracking-[0.2em] text-pink-500">
                    Lý do 0{index + 1}
                  </span>
                  <h3 className="font-display mt-2 text-xl font-extrabold text-slate-800 sm:text-2xl">
                    {card.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {card.body}
                  </p>
                </div>
              </GlassPanel>
            </div>
          )
        })}
      </div>
    </section>
  )
}
