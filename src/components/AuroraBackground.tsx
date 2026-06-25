import { useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { useScrollDepth } from '../motion/gsap'

type AuroraBackgroundProps = {
  children: ReactNode
}

export function AuroraBackground({ children }: AuroraBackgroundProps) {
  const reduceMotion = useReducedMotion()
  useScrollDepth()

  return (
    <div className="relative min-h-[100svh] overflow-x-hidden bg-[#030712] text-slate-50">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_120%_80%_at_50%_-20%,rgba(88,28,135,0.35),transparent_50%),radial-gradient(ellipse_80%_60%_at_100%_50%,rgba(8,145,178,0.2),transparent_45%),radial-gradient(ellipse_70%_50%_at_0%_80%,rgba(190,24,93,0.18),transparent_40%),#030712]" />

        <div
          className={`absolute -left-[20%] top-[-15%] h-[60vh] w-[90vw] rounded-full bg-gradient-to-br from-violet-600/40 via-fuchsia-500/25 to-transparent blur-[100px] ${reduceMotion ? '' : 'animate-aurora-a'}`}
        />
        <div
          className={`absolute -right-[15%] top-[10%] h-[55vh] w-[80vw] rounded-full bg-gradient-to-bl from-cyan-400/35 via-indigo-500/20 to-transparent blur-[90px] ${reduceMotion ? '' : 'animate-aurora-b'}`}
        />
        <div
          className={`absolute bottom-[-10%] left-[5%] h-[50vh] w-[75vw] rounded-full bg-gradient-to-tr from-amber-500/20 via-rose-500/15 to-transparent blur-[80px] ${reduceMotion ? '' : 'animate-aurora-c'}`}
        />

        <div className="grain absolute inset-0" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,rgba(3,7,18,0.4)_40%,rgba(3,7,18,0.92)_100%)]" />
      </div>

      {children}
    </div>
  )
}
