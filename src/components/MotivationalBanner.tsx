import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { heroSlides } from '../data/contentData'
import { pageImages } from '../data/pageImages'

/**
 * Banner động lực — KHÔNG được xóa, ghi đè hay ẩn trong bất kỳ cập nhật UI nào.
 * Hiển thị dạng slide có ảnh nền.
 */
export function MotivationalBanner() {
  const reduceMotion = useReducedMotion()
  const [index, setIndex] = useState(0)
  const slides = heroSlides

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % slides.length)
  }, [slides.length])

  const prev = useCallback(() => {
    setIndex((i) => (i - 1 + slides.length) % slides.length)
  }, [slides.length])

  useEffect(() => {
    if (reduceMotion) return
    const timer = window.setInterval(next, 5500)
    return () => window.clearInterval(timer)
  }, [next, reduceMotion])

  const slide = slides[index]
  const bg = pageImages.slides[index]

  return (
    <div
      data-component="motivational-banner"
      className="sticky top-0 z-50 overflow-hidden border-b border-white/30 shadow-lg"
      role="region"
      aria-label="Banner thông điệp"
      aria-live="polite"
    >
      <div className="relative min-h-[88px] sm:min-h-[96px]">
        <AnimatePresence mode="wait">
          <motion.img
            key={bg.src}
            src={bg.src}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover"
            initial={reduceMotion ? false : { scale: 1.08, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={reduceMotion ? undefined : { scale: 1.05, opacity: 0 }}
            transition={{ duration: 0.6 }}
          />
        </AnimatePresence>

        <div className={`absolute inset-0 bg-gradient-to-r ${slide.gradient} opacity-85 mix-blend-multiply`} />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/30 to-black/40" />

        <div className="relative mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:gap-4 sm:px-6 sm:py-4">
          <span className="hidden text-2xl drop-shadow sm:block" aria-hidden="true">
            {slide.emoji}
          </span>

          <div className="relative min-h-[2.75rem] flex-1 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -16 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col justify-center"
              >
                <p className="text-sm font-extrabold text-white drop-shadow sm:text-base">
                  {slide.title}
                </p>
                <p className="text-xs font-medium text-white/95 drop-shadow sm:text-sm">
                  {slide.subtitle}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={prev}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/25 text-white backdrop-blur-sm transition hover:bg-white/45"
              aria-label="Slide trước"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/25 text-white backdrop-blur-sm transition hover:bg-white/45"
              aria-label="Slide tiếp"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="relative mx-auto flex max-w-6xl justify-center gap-1.5 pb-2.5 sm:justify-start sm:pl-14 sm:pb-3">
          {slides.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? 'w-7 bg-white' : 'w-1.5 bg-white/55'
              }`}
              aria-label={`Chuyển tới slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
