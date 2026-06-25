import { useReducedMotion } from 'framer-motion'
import { useLayoutEffect, useRef } from 'react'
import { b2bPartnership } from '../data/contentData'
import { pageImages } from '../data/pageImages'
import { BrandLogos } from './BrandLogos'
import { gsap } from '../motion/gsap'
import { GlassPanel, SectionHeader } from './ui/GlassPanel'
import { VisualImage } from './ui/VisualImage'

export function B2BPartnershipSection() {
  const reduceMotion = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    if (reduceMotion || !sectionRef.current) return

    const ctx = gsap.context(() => {
      gsap.from('.b2b-banner', {
        scale: 0.95,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.b2b-banner', start: 'top 90%' },
      })

      gsap.from('.b2b-intro', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'back.out(1.4)',
        scrollTrigger: { trigger: '.b2b-intro', start: 'top 88%' },
      })

      gsap.utils.toArray<HTMLElement>('.b2b-role').forEach((card, i) => {
        gsap.fromTo(
          card,
          { x: i === 0 ? -60 : 60, opacity: 0, scale: 0.9 },
          {
            x: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: 'back.out(1.5)',
            scrollTrigger: {
              trigger: card,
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
      ref={sectionRef}
      id="doi-tac-b2b"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28"
      aria-labelledby="b2b-title"
    >
      <SectionHeader
        eyebrow={b2bPartnership.subtitle}
        title={b2bPartnership.title}
        id="b2b-title"
      />

      <div className="b2b-banner relative mt-10 overflow-hidden rounded-[2rem]">
        <VisualImage
          src={pageImages.b2b.banner}
          alt={pageImages.b2b.bannerAlt}
          aspect="wide"
          overlay="none"
          className="rounded-[2rem]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/70 via-violet-900/50 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-center p-6 sm:p-10">
          <div className="w-fit rounded-2xl bg-white/90 p-4 shadow-lg backdrop-blur-sm">
            <BrandLogos variant="compact" />
          </div>
          <p className="mt-4 max-w-lg text-sm font-medium text-white/95 sm:text-base">
            Kết nối TTGDTX địa phương với chất lượng đào tạo nghề Việt Mỹ — EQuest
          </p>
        </div>
      </div>

      <p className="b2b-intro mt-8 max-w-3xl rounded-2xl bg-white/80 px-5 py-4 text-sm leading-relaxed text-slate-600 shadow-sm sm:text-base">
        {b2bPartnership.mutualBenefit}
      </p>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {[
          { role: b2bPartnership.roles.gdtx, img: pageImages.b2b.gdtx, emoji: '🏫', tint: 'sky' as const },
          { role: b2bPartnership.roles.vietmy, img: pageImages.b2b.vietmy, emoji: '🎯', tint: 'pink' as const },
        ].map(({ role, img, emoji, tint }) => (
          <div key={role.title} className="b2b-role">
            <GlassPanel glow tint={tint} className="h-full overflow-hidden p-0">
              <VisualImage
                src={img}
                alt={role.title}
                aspect="video"
                overlay="light"
                className="rounded-none rounded-t-[1.5rem]"
              />
              <div className="p-6 sm:p-7">
                <span className="text-3xl" aria-hidden="true">
                  {emoji}
                </span>
                <h3 className="font-display mt-3 text-xl font-extrabold text-slate-800 sm:text-2xl">
                  {role.title}
                </h3>
                <ul className="mt-5 space-y-3">
                  {role.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-sm leading-relaxed text-slate-600 sm:text-base"
                    >
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gradient-to-r from-pink-400 to-sky-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </GlassPanel>
          </div>
        ))}
      </div>

      <p className="b2b-intro mt-10 rounded-2xl border-2 border-emerald-300/60 bg-emerald-50/90 px-5 py-4 text-sm font-medium leading-relaxed text-emerald-800">
        ✅ {b2bPartnership.transparency}
      </p>
    </section>
  )
}
