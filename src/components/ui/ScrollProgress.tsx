import { motion, useScroll, useSpring } from 'framer-motion'

/** Neon scroll-progress bar pinned to the very top of the page. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-pur-violet via-pur-neon to-fuchsia-500 shadow-[0_0_12px_rgba(168,85,247,0.9)]"
    />
  )
}
