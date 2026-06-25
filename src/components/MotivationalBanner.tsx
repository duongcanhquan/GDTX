import { motion, useReducedMotion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { motivationalQuotes } from '../data/gdtLanding'

/**
 * Banner động lực — KHÔNG được xóa, ghi đè hay ẩn trong bất kỳ cập nhật UI nào.
 */
export function MotivationalBanner() {
  const reduceMotion = useReducedMotion()
  const quoteLine = motivationalQuotes.join('   •   ')

  return (
    <div
      data-component="motivational-banner"
      className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/75 backdrop-blur-md"
      role="region"
      aria-label="Banner động lực"
    >
      <div className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-2.5 sm:px-6">
        <Sparkles
          className="h-4 w-4 shrink-0 text-amber-300"
          aria-hidden="true"
        />
        <div className="relative min-w-0 flex-1 overflow-hidden">
          {reduceMotion ? (
            <p className="truncate text-xs font-medium text-slate-200 sm:text-sm">
              {motivationalQuotes[0]}
            </p>
          ) : (
            <motion.div
              className="flex w-max gap-12 whitespace-nowrap text-xs font-medium text-slate-200 sm:text-sm"
              animate={{ x: ['0%', '-50%'] }}
              transition={{
                duration: 28,
                ease: 'linear',
                repeat: Infinity,
              }}
            >
              <span>{quoteLine}</span>
              <span aria-hidden="true">{quoteLine}</span>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}
