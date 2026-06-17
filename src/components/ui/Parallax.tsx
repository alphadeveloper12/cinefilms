import { useRef, type ReactNode } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'

type Props = {
  children: ReactNode
  /** vertical drift in px across the scroll range (negative = moves up faster) */
  amount?: number
  className?: string
}

/** Scroll-linked vertical parallax. Different `amount`s create depth between layers. */
export function Parallax({ children, amount = 80, className }: Props) {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [amount, -amount])
  return (
    <motion.div ref={ref} style={{ y: reduced ? 0 : y }} className={className}>
      {children}
    </motion.div>
  )
}
