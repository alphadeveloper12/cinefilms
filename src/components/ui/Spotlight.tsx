import { useEffect } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

/**
 * Fixed radial glow that follows the cursor across the whole page — adds a
 * living, interactive light source over the dark UI. Pointer-events none.
 */
export function Spotlight() {
  const x = useMotionValue(-500)
  const y = useMotionValue(-500)
  const sx = useSpring(x, { stiffness: 120, damping: 25, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 120, damping: 25, mass: 0.4 })

  useEffect(() => {
    const move = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [x, y])

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed -z-[5] hidden h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full md:block"
      style={{
        left: sx,
        top: sy,
        background: 'radial-gradient(circle, rgba(168,85,247,0.16), rgba(124,58,237,0.06) 40%, transparent 70%)',
      }}
    />
  )
}
