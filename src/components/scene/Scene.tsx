import { forwardRef, type CSSProperties, type ReactNode } from 'react'

export const DepthLayer = forwardRef<
  HTMLDivElement,
  {
    depth: 0 | 1 | 2 | 3 | 4 | 5
    children: ReactNode
    className?: string
    ariaHidden?: boolean
  }
>(function DepthLayer({ depth, children, className = '', ariaHidden }, ref) {
  return (
    <div
      ref={ref}
      data-depth={depth}
      className={`layer depth-${depth} ${className}`}
      aria-hidden={ariaHidden}
    >
      {children}
    </div>
  )
})

export const Scene = forwardRef<
  HTMLElement,
  {
    children: ReactNode
    className?: string
    id?: string
    style?: CSSProperties
  }
>(function Scene({ children, className = '', id, style }, ref) {
  return (
    <section ref={ref} className={`scene ${className}`} id={id} style={style}>
      {children}
    </section>
  )
})
