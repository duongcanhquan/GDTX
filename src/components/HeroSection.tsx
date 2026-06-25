import { useReducedMotion } from 'framer-motion'
import { useLayoutEffect, useRef } from 'react'
import { hero } from '../data/contentData'
import { pageImages } from '../data/pageImages'
import { gsap } from '../motion/gsap'
import { HeroIllustration } from './illustrations/HeroIllustration'
import { BrandLogos } from './BrandLogos'
import { MotivationalBanner } from './MotivationalBanner'
import { VisualImage } from './ui/VisualImage'

export function HeroSection() {
  const reduceMotion = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const illoRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (reduceMotion || !sectionRef.current) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'back.out(1.4)' } })

      tl.from('.hero-sticker', { scale: 0, opacity: 0, duration: 0.6, stagger: 0.1 })
        .from('.hero-brand-line', { y: 20, opacity: 0, duration: 0.5 }, '-=0.3')
        .from('.hero-title-word', { y: 60, opacity: 0, rotate: 4, duration: 0.7, stagger: 0.08 }, '-=0.2')
        .from('.hero-sub', { y: 24, opacity: 0, duration: 0.55 }, '-=0.35')
        .from('.hero-message', { y: 20, opacity: 0, duration: 0.5 }, '-=0.3')
        .from('.hero-cta', { scale: 0.8, opacity: 0, duration: 0.5, stagger: 0.1 }, '-=0.25')

      gsap.fromTo(
        illoRef.current,
        { scale: 0.7, opacity: 0, y: 40, rotation: -8 },
        { scale: 1, opacity: 1, y: 0, rotation: 0, duration: 1.1, ease: 'elastic.out(1, 0.6)', delay: 0.15 },
      )

      gsap.to('.hero-float-deco', {
        y: -20,
        rotation: 4,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reduceMotion])

  return (
    <header ref={sectionRef}>
      <MotivationalBanner />

      <section className="relative mx-auto grid min-h-[100svh] max-w-6xl items-center gap-10 px-4 pb-16 pt-8 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:pb-20 lg:pt-12">
        <div className="relative z-10">
          <BrandLogos variant="hero" className="hero-brand-line mb-6" />

          <div className="mb-5 flex flex-wrap gap-2">
            {hero.stickers.map((s, i) => (
              <span
                key={s}
                className="hero-sticker sticker bg-white text-sky-700"
                style={{ animationDelay: `${i * 0.4}s` }}
              >
                {s}
              </span>
            ))}
          </div>

          <p className="hero-brand-line text-xs font-bold uppercase tracking-[0.18em] text-pink-500 sm:text-sm">
            {hero.brandLine}
          </p>

          <h1 className="font-display mt-4">
            <span className="hero-title-word block text-[clamp(2.4rem,11vw,4.5rem)] font-extrabold leading-[0.95] text-slate-800">
              {hero.equestLabel}
            </span>
            <span className="hero-title-word mt-2 block text-[clamp(1.5rem,6vw,2.6rem)] font-extrabold leading-tight text-rainbow">
              {hero.schoolLabel}
            </span>
          </h1>

          <p className="hero-sub mt-5 text-lg font-bold text-sky-600 sm:text-xl">
            {hero.subHeadline}
          </p>
          <p className="hero-message mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base md:text-lg">
            {hero.message}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#dang-ky"
              className="hero-cta btn-vivid inline-flex min-h-12 items-center justify-center px-8 py-3.5 text-sm"
            >
              Đăng ký tư vấn ngay ✨
            </a>
            <a
              href="#nganh-nghe"
              className="hero-cta btn-outline-vivid inline-flex min-h-12 items-center justify-center px-8 py-3.5 text-sm"
            >
              Khám phá 8 ngành nghề
            </a>
          </div>
        </div>

        <div ref={illoRef} className="hero-float-deco relative mx-auto w-full max-w-md lg:max-w-lg">
          <div className="absolute -left-4 top-8 z-20 animate-wiggle rounded-2xl bg-amber-300 px-3 py-2 text-xs font-extrabold text-amber-900 shadow-lg">
            3.4 năm · 2 bằng 🎓
          </div>
          <div
            className="absolute -right-2 bottom-20 z-20 rounded-2xl bg-pink-400 px-3 py-2 text-xs font-extrabold text-white shadow-lg"
            style={{ animation: 'sticker-float 5s ease-in-out infinite 1s' }}
          >
            100% học phí nghề
          </div>

          <div className="relative">
            <VisualImage
              src={pageImages.hero.photo}
              alt={pageImages.hero.photoAlt}
              aspect="portrait"
              overlay="warm"
              className="absolute -right-3 top-6 z-0 w-[55%] rotate-3 opacity-90"
              parallax={false}
              kenBurns
              priority
            />
            <div className="vivid-card relative z-10 animate-float-bounce overflow-hidden p-3 sm:p-5">
              <HeroIllustration className="mx-auto w-full max-w-[340px]" />
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider mx-auto mb-4 max-w-6xl" />
    </header>
  )
}
