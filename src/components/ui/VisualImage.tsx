import { motion, useReducedMotion } from 'framer-motion'
import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../../motion/gsap'

type VisualImageProps = {
  src: string
  alt: string
  className?: string
  aspect?: 'video' | 'square' | 'portrait' | 'wide' | 'auto'
  overlay?: 'light' | 'warm' | 'cool' | 'none'
  parallax?: boolean
  kenBurns?: boolean
  priority?: boolean
}

const aspectClass = {
  video: 'aspect-video',
  square: 'aspect-square',
  portrait: 'aspect-[4/5]',
  wide: 'aspect-[21/9]',
  auto: 'aspect-auto min-h-[180px]',
}

const overlayClass = {
  light: 'from-white/30 via-transparent to-white/50',
  warm: 'from-amber-200/40 via-transparent to-pink-200/30',
  cool: 'from-sky-200/40 via-transparent to-indigo-200/30',
  none: '',
}

export function VisualImage({
  src,
  alt,
  className = '',
  aspect = 'video',
  overlay = 'light',
  parallax = true,
  kenBurns = true,
  priority = false,
}: VisualImageProps) {
  const reduceMotion = useReducedMotion()
  const wrapRef = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)

  useLayoutEffect(() => {
    if (reduceMotion || !parallax || !wrapRef.current || !imgRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgRef.current,
        { scale: 1.12, yPercent: -4 },
        {
          scale: 1,
          yPercent: 4,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      )
    }, wrapRef)

    return () => ctx.revert()
  }, [parallax, reduceMotion])

  return (
    <motion.div
      ref={wrapRef}
      className={`visual-image group relative overflow-hidden rounded-2xl ${aspectClass[aspect]} ${className}`}
      initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.34, 1.4, 0.64, 1] }}
      whileHover={reduceMotion ? undefined : { scale: 1.02 }}
    >
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        className={`h-full w-full object-cover ${kenBurns && !parallax && !reduceMotion ? 'animate-ken-burns' : ''}`}
      />

      {overlay !== 'none' && (
        <div
          className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${overlayClass[overlay]}`}
          aria-hidden="true"
        />
      )}

      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        aria-hidden="true"
      >
        <div className="img-shine absolute inset-0" />
      </div>
    </motion.div>
  )
}
