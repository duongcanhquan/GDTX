import { motion, useReducedMotion } from 'framer-motion'
import { useLayoutEffect, useRef } from 'react'
import { majorsScrollytelling } from '../data/contentData'
import { pageImages } from '../data/pageImages'
import { MajorIllustration } from './illustrations/MajorIllustration'
import { gsap } from '../motion/gsap'
import { GlassPanel, SectionHeader } from './ui/GlassPanel'
import { VisualImage } from './ui/VisualImage'

type View = (typeof majorsScrollytelling.views)[number]
type Major = View['majors'][number]

export function MajorsScrollytelling() {
  const reduceMotion = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    if (reduceMotion || !sectionRef.current) return

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.major-group').forEach((group) => {
        gsap.fromTo(
          group,
          { opacity: 0, y: 60, rotateX: 8 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 0.9,
            ease: 'back.out(1.35)',
            scrollTrigger: {
              trigger: group,
              start: 'top 88%',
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
      id="nganh-nghe"
      ref={sectionRef}
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28"
      aria-labelledby="majors-title"
    >
      <SectionHeader
        eyebrow={majorsScrollytelling.subtitle}
        title={majorsScrollytelling.title}
        id="majors-title"
      />

      <div className="mt-12 space-y-16">
        {majorsScrollytelling.views.map((view, groupIndex) => (
          <article
            key={view.id}
            className="major-group overflow-hidden rounded-[2rem] border-2 border-white/90 bg-white shadow-xl shadow-sky-100/60"
          >
            <div className="relative">
              <VisualImage
                src={pageImages.majorGroups[groupIndex]}
                alt={view.backgroundAlt}
                aspect="wide"
                overlay="cool"
                className="rounded-none rounded-t-[1.85rem]"
                kenBurns
              />
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-3 sm:bottom-6 sm:left-6 sm:right-6">
                <div>
                  <p className="font-display text-[11px] font-bold uppercase tracking-[0.22em] text-white drop-shadow">
                    {view.subtitle}
                  </p>
                  <h3 className="font-display mt-1 text-2xl font-extrabold text-white drop-shadow sm:text-3xl">
                    {view.title}
                  </h3>
                </div>
                <MajorIllustration
                  variant={view.illustration}
                  className="hidden w-28 drop-shadow-lg sm:block lg:w-36"
                />
              </div>
            </div>

            <div className={`grid gap-5 bg-gradient-to-br p-6 sm:grid-cols-2 sm:p-8 ${view.gradient}`}>
              {view.majors.map((major, majorIndex) => (
                <MajorCard
                  key={major.name}
                  major={major}
                  imageSrc={pageImages.majors[groupIndex * 2 + majorIndex]}
                  groupIndex={groupIndex}
                />
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function MajorCard({
  major,
  imageSrc,
  groupIndex,
}: {
  major: Major
  imageSrc: string
  groupIndex: number
}) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ delay: groupIndex * 0.05, duration: 0.55, ease: [0.34, 1.4, 0.64, 1] }}
      whileHover={reduceMotion ? undefined : { y: -6 }}
    >
      <GlassPanel tint="white" className="h-full overflow-hidden p-0">
        <VisualImage
          src={imageSrc}
          alt={major.name}
          aspect="video"
          overlay="warm"
          className="rounded-none rounded-t-[1.25rem]"
        />
        <div className={`bg-gradient-to-r px-5 py-3 ${major.color}`}>
          <span className="text-2xl" aria-hidden="true">
            {major.emoji}
          </span>
          <h4 className="font-display mt-1 text-base font-extrabold text-white sm:text-lg">
            {major.name}
          </h4>
        </div>
        <p className="p-5 text-sm leading-relaxed text-slate-600 sm:text-base">
          {major.description}
        </p>
      </GlassPanel>
    </motion.div>
  )
}
