import { useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

type AuroraBackgroundProps = {
  children: ReactNode
}

export function AuroraBackground({ children }: AuroraBackgroundProps) {
  const reduceMotion = useReducedMotion()

  return (
    <div className="relative min-h-[100svh] overflow-x-hidden bg-slate-950 text-slate-50">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(15,23,42,0.35),_rgba(2,6,23,1)_55%)]" />

        <div
          className={`absolute -left-1/4 top-[-10%] h-[55vh] w-[80vw] rounded-full bg-gradient-to-br from-violet-500/35 via-fuchsia-500/20 to-transparent blur-3xl ${
            reduceMotion ? '' : 'animate-aurora-a'
          }`}
        />
        <div
          className={`absolute -right-1/4 top-[15%] h-[50vh] w-[75vw] rounded-full bg-gradient-to-bl from-cyan-400/30 via-blue-500/20 to-transparent blur-3xl ${
            reduceMotion ? '' : 'animate-aurora-b'
          }`}
        />
        <div
          className={`absolute bottom-[-5%] left-[10%] h-[45vh] w-[70vw] rounded-full bg-gradient-to-tr from-emerald-400/20 via-indigo-500/25 to-transparent blur-3xl ${
            reduceMotion ? '' : 'animate-aurora-c'
          }`}
        />

        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(2,6,23,0.55)_65%)]" />
      </div>

      {children}
    </div>
  )
}
