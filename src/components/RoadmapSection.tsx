import { useReducedMotion } from 'framer-motion'
import { useLayoutEffect, useRef } from 'react'
import { roadmap } from '../data/contentData'
import { pageImages } from '../data/pageImages'
import { gsap } from '../motion/gsap'
import { GlassPanel, SectionHeader } from './ui/GlassPanel'
import { VisualImage } from './ui/VisualImage'

const milestoneTints = ['sky', 'pink', 'mint'] as const
const milestoneEmojis = ['📚', '🎓', '🚀']

export function RoadmapSection() {
  const reduceMotion = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const pathRef = useRef<SVGPathElement>(null)
  const timelineRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (reduceMotion || !sectionRef.current || !pathRef.current) return

    const path = pathRef.current
    const length = path.getTotalLength()
    path.style.strokeDasharray = String(length)
    path.style.strokeDashoffset = String(length)

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: timelineRef.current,
          start: 'top 75%',
          end: 'bottom 35%',
          scrub: 1.2,
        },
      })

      tl.to(path, { strokeDashoffset: 0, ease: 'none', duration: 1 })

      gsap.utils.toArray<HTMLElement>('.milestone-card').forEach((card, i) => {
        tl.fromTo(
          card,
          { opacity: 0.3, y: 50, scale: 0.9 },
          { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: 'back.out(1.5)' },
          i * 0.28,
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reduceMotion])

  return (
    <section
      ref={sectionRef}
      id="lo-trinh"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28"
      aria-labelledby="roadmap-title"
    >
      <SectionHeader eyebrow={roadmap.subtitle} title={roadmap.title} id="roadmap-title" />

      <div ref={timelineRef} className="relative mt-14 grid gap-8 md:grid-cols-[80px_1fr]">
        <div className="relative hidden md:block">
          <svg viewBox="0 0 80 520" className="h-full w-20" aria-hidden="true" preserveAspectRatio="none">
            <path
              ref={pathRef}
              d="M40 20 V500"
              fill="none"
              stroke="url(#roadmap-gradient)"
              strokeWidth="6"
              strokeLinecap="round"
              style={reduceMotion ? { strokeDashoffset: 0 } : undefined}
            />
            <defs>
              <linearGradient id="roadmap-gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f472b6" />
                <stop offset="50%" stopColor="#fbbf24" />
                <stop offset="100%" stopColor="#38bdf8" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="space-y-8">
          {roadmap.milestones.map((milestone, index) => {
            const img = pageImages.roadmap[index]
            const imageLeft = index % 2 === 0
            return (
              <article key={milestone.id} className="milestone-card">
                <GlassPanel
                  glow={index === 1}
                  tint={milestoneTints[index]}
                  className="overflow-hidden p-0"
                >
                  <div
                    className={`grid gap-0 sm:grid-cols-2 ${imageLeft ? '' : 'sm:[&>*:first-child]:order-2'}`}
                  >
                    <VisualImage
                      src={img.src}
                      alt={img.alt}
                      aspect="video"
                      overlay="warm"
                      className="h-full min-h-[200px] rounded-none sm:min-h-full"
                    />
                    <div className="p-5 sm:p-7">
                      <span className="text-3xl" aria-hidden="true">
                        {milestoneEmojis[index]}
                      </span>
                      <p className="font-display mt-3 text-[11px] font-bold uppercase tracking-[0.22em] text-sky-600">
                        {milestone.label} · {milestone.duration}
                      </p>
                      <h3 className="font-display mt-2 text-xl font-extrabold text-slate-800 sm:text-2xl">
                        {milestone.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                        {milestone.description}
                      </p>
                      <span className="mt-5 inline-flex rounded-full bg-gradient-to-r from-pink-400 to-sky-400 px-4 py-1.5 text-xs font-bold text-white">
                        Mốc {index + 1}/3
                      </span>
                    </div>
                  </div>
                </GlassPanel>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
