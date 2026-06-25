import { motion, useReducedMotion } from 'framer-motion'
import { GraduationCap, MapPin } from 'lucide-react'
import { siteMeta } from '../data/gdtLanding'
import { MotivationalBanner } from './MotivationalBanner'

const headlineWords = siteMeta.heroHeadline.split(' ')

export function HeroSection() {
  const reduceMotion = useReducedMotion()

  return (
    <header className="relative">
      <MotivationalBanner />

      <div className="mx-auto max-w-6xl px-4 pb-10 pt-6 sm:px-6 sm:pb-14 sm:pt-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-slate-200 backdrop-blur-md sm:text-sm"
        >
          <GraduationCap className="h-4 w-4 text-cyan-300" aria-hidden="true" />
          <span>{siteMeta.program}</span>
          <span className="text-white/30" aria-hidden="true">
            |
          </span>
          <MapPin className="h-4 w-4 text-fuchsia-300" aria-hidden="true" />
          <span className="line-clamp-1">{siteMeta.school}</span>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-10">
          <div className="order-2 lg:order-1">
            <h1 className="max-w-xl text-[clamp(1.85rem,7.4vw,3.4rem)] font-bold leading-[1.08] tracking-tight text-white">
              {reduceMotion ? (
                <>
                  {siteMeta.heroHeadline}
                  <span className="mt-2 block bg-gradient-to-r from-cyan-300 via-violet-300 to-fuchsia-300 bg-clip-text text-transparent">
                    {siteMeta.heroSubheadline}
                  </span>
                </>
              ) : (
                <>
                  <span className="flex flex-wrap gap-x-[0.3em] gap-y-1">
                    {headlineWords.map((word, index) => (
                      <motion.span
                        key={`${word}-${index}`}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: 0.08 * index,
                          duration: 0.45,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="inline-block"
                      >
                        {word}
                      </motion.span>
                    ))}
                  </span>
                  <motion.span
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.55, duration: 0.5 }}
                    className="mt-3 block bg-gradient-to-r from-cyan-300 via-violet-300 to-fuchsia-300 bg-clip-text text-[clamp(1.2rem,4.8vw,2rem)] font-semibold text-transparent"
                  >
                    {siteMeta.heroSubheadline}
                  </motion.span>
                </>
              )}
            </h1>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.45 }}
              className="mt-4 max-w-lg text-sm leading-relaxed text-slate-300 sm:text-base"
            >
              Chương trình liên kết đào tạo hệ Trung cấp/Cao đẳng dành cho khối
              GDTX — kết hợp nền tảng văn hóa vững chắc với 8 ngành nghề xu hướng,
              tích hợp thực chiến và AI.
            </motion.p>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85, duration: 0.4 }}
              className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <a
                href="#dang-ky"
                className="inline-flex min-h-11 items-center justify-center rounded-2xl bg-gradient-to-r from-violet-500 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition active:scale-[0.98]"
              >
                Đăng ký tư vấn ngay
              </a>
              <a
                href="#nganh-nghe"
                className="inline-flex min-h-11 items-center justify-center rounded-2xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-slate-100 backdrop-blur-md transition hover:bg-white/10"
              >
                Khám phá 8 ngành nghề
              </a>
            </motion.div>
          </div>

          <motion.figure
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:order-2"
          >
            <div className="relative overflow-hidden rounded-[1.75rem] border border-white/15 bg-white/5 p-2 shadow-2xl shadow-violet-900/20 backdrop-blur-md">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.35rem] sm:aspect-[5/6] lg:aspect-[4/5]">
                <img
                  src={siteMeta.heroImage}
                  alt={siteMeta.heroImageAlt}
                  className="h-full w-full object-cover object-center"
                  loading="eager"
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 520px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                <figcaption className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                  <p className="text-sm font-semibold text-white sm:text-base">
                    Sinh viên GDTX năng động
                  </p>
                  <p className="mt-1 text-xs text-slate-200 sm:text-sm">
                    Học văn hóa song song thực hành nghề tại Việt Mỹ Hà Nội
                  </p>
                </figcaption>
              </div>
            </div>
          </motion.figure>
        </div>
      </div>
    </header>
  )
}
