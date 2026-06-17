import { useRef, type ReactNode } from 'react'
import { motion, useMotionValue, useSpring, useMotionTemplate, useReducedMotion } from 'framer-motion'
import { fadeUp } from './AnimatedSection'
import { cn } from '../../lib/cn'

/**
 * Glassmorphism card with: scroll-in (fadeUp), cursor-tracked 3D tilt, and a
 * radial glow that follows the pointer. Degrades to a static card under
 * reduced-motion.
 */
export function GlowCard({
  children,
  className,
  hoverGlow = true,
}: {
  children: ReactNode
  className?: string
  hoverGlow?: boolean
}) {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)

  const rx = useSpring(useMotionValue(0), { stiffness: 200, damping: 18 })
  const ry = useSpring(useMotionValue(0), { stiffness: 200, damping: 18 })
  const gx = useMotionValue(50)
  const gy = useMotionValue(0)
  const glow = useMotionTemplate`radial-gradient(220px circle at ${gx}% ${gy}%, rgba(168,85,247,0.22), transparent 70%)`

  const onMove = (e: React.MouseEvent) => {
    if (reduced || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    ry.set((px - 0.5) * 12)
    rx.set(-(py - 0.5) * 12)
    gx.set(px * 100)
    gy.set(py * 100)
  }
  const reset = () => {
    rx.set(0)
    ry.set(0)
  }

  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className={cn(
        'group relative overflow-hidden rounded-3xl border border-pur/15 bg-white/[0.04] p-7 backdrop-blur-md transition-colors duration-300',
        hoverGlow && 'hover:border-pur-neon/50 hover:shadow-glow',
        className,
      )}
    >
      {hoverGlow && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: glow }}
        />
      )}
      <div className="relative" style={{ transform: 'translateZ(40px)' }}>
        {children}
      </div>
    </motion.div>
  )
}
