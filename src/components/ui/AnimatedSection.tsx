import { motion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
}

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

/** Scroll-reveal wrapper. Children using `fadeUp` (or `variants={fadeUp}`) stagger in. */
export function AnimatedSection({
  children,
  className,
  id,
  stagger = true,
}: {
  children: ReactNode
  className?: string
  id?: string
  stagger?: boolean
}) {
  return (
    <motion.section
      id={id}
      className={cn('relative', className)}
      variants={stagger ? container : fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-90px' }}
    >
      {children}
    </motion.section>
  )
}

/** Single fade-up item (for use inside AnimatedSection). */
export function FadeItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div variants={fadeUp} className={className}>
      {children}
    </motion.div>
  )
}
