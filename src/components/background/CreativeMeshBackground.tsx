import { useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { useScrollDepth } from '../../motion/gsap'

type Props = { children: ReactNode }

export function CreativeMeshBackground({ children }: Props) {
  const reduceMotion = useReducedMotion()
  useScrollDepth()

  return (
    <div className="relative min-h-[100svh] overflow-x-hidden bg-[#fff8f0] text-slate-800">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="mesh-base absolute inset-0" />

        <div
          className={`blob blob-1 ${reduceMotion ? '' : 'animate-blob-1'}`}
        />
        <div
          className={`blob blob-2 ${reduceMotion ? '' : 'animate-blob-2'}`}
        />
        <div
          className={`blob blob-3 ${reduceMotion ? '' : 'animate-blob-3'}`}
        />
        <div
          className={`blob blob-4 ${reduceMotion ? '' : 'animate-blob-4'}`}
        />

        <div className="dot-grid absolute inset-0 opacity-40" />

        <div
          className={`orbit-shape shape-star ${reduceMotion ? '' : 'animate-orbit-a'}`}
        />
        <div
          className={`orbit-shape shape-ring ${reduceMotion ? '' : 'animate-orbit-b'}`}
        />
        <div
          className={`orbit-shape shape-diamond ${reduceMotion ? '' : 'animate-orbit-c'}`}
        />

        <div
          className={`conic-spin absolute left-1/2 top-[15%] h-[70vmin] w-[70vmin] -translate-x-1/2 rounded-full opacity-30 ${reduceMotion ? '' : 'animate-conic-spin'}`}
        />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_50%_0%,rgba(255,255,255,0.9),transparent_70%)]" />
      </div>

      {children}
    </div>
  )
}
