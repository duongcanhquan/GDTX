import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import { useLayoutEffect, useRef, type MouseEvent } from 'react'
import { whyVietMy } from '../data/contentData'
import { pageImages } from '../data/pageImages'
import { gsap } from '../motion/gsap'
import { SectionHeader } from './ui/GlassPanel'

const sizeClass = {
  large: 'md:col-span-2 md:row-span-2',
  medium: 'md:col-span-1 md:row-span-1',
  wide: 'md:col-span-3',
} as const

function BentoCard({
  item,
  index,
}: {
  item: (typeof whyVietMy.bento)[number]
  index: number
}) {
  const reduceMotion = useReducedMotion()
  const img = pageImages.bento[index]
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), {
    stiffness: 200,
    damping: 20,
  })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), {
    stiffness: 200,
    damping: 20,
  })

  const onMove = (event: MouseEvent<HTMLDivElement>) => {
    if (reduceMotion) return
    const rect = event.currentTarget.getBoundingClientRect()
    x.set((event.clientX - rect.left) / rect.width - 0.5)
    y.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  const onLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.article
      className={`bento-card vivid-card group relative min-h-[220px] overflow-hidden ${sizeClass[item.size]}`}
      style={
        reduceMotion
          ? undefined
          : { rotateX, rotateY, transformStyle: 'preserve-3d' }
      }
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      whileHover={reduceMotion ? undefined : { scale: 1.02, y: -4 }}
      transition={{ type: 'spring', stiffness: 280, damping: 20 }}
    >
      <img
        src={img.src}
        alt={img.alt}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div
        className={`absolute inset-0 bg-gradient-to-br ${item.accent} mix-blend-multiply`}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-slate-900/35 to-transparent" />

      <div className="relative z-[1] flex h-full flex-col justify-end p-5 sm:p-7">
        <span className="text-3xl drop-shadow" aria-hidden="true">
          {item.emoji}
        </span>
        <span className="font-display mt-3 block text-[10px] font-bold uppercase tracking-[0.24em] text-pink-200">
          Ưu thế 0{index + 1}
        </span>
        <h3 className="font-display mt-2 text-lg font-extrabold text-white sm:text-xl">
          {item.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-white/90 sm:text-base">
          {item.body}
        </p>
      </div>
    </motion.article>
  )
}

export function WhyVietMySection() {
  const reduceMotion = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    if (reduceMotion || !sectionRef.current) return

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.bento-card').forEach((card, i) => {
        gsap.fromTo(
          card,
          { scale: 0.85, opacity: 0, y: 50, rotate: i % 2 === 0 ? -3 : 3 },
          {
            scale: 1,
            opacity: 1,
            y: 0,
            rotate: 0,
            duration: 0.85,
            ease: 'back.out(1.5)',
            delay: i * 0.06,
            scrollTrigger: {
              trigger: card,
              start: 'top 92%',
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
      id="vi-sao-viet-my"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28"
      aria-labelledby="why-vietmy-title"
    >
      <SectionHeader
        eyebrow={whyVietMy.subtitle}
        title={whyVietMy.title}
        id="why-vietmy-title"
      />

      <div
        className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3 md:auto-rows-[minmax(220px,auto)]"
        style={{ perspective: '1400px' }}
      >
        {whyVietMy.bento.map((item, index) => (
          <BentoCard key={item.id} item={item} index={index} />
        ))}
      </div>
    </section>
  )
}
