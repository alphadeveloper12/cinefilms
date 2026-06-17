import { motion } from 'framer-motion'
import { fadeUp } from './AnimatedSection'
import { cn } from '../../lib/cn'

type Props = {
  eyebrow?: string
  title: React.ReactNode
  subtitle?: string
  center?: boolean
  className?: string
}

/** Eyebrow + large heading + subtitle, animated as fade-up items. */
export function SectionHeader({ eyebrow, title, subtitle, center = true, className }: Props) {
  return (
    <div className={cn(center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl', className)}>
      {eyebrow && (
        <motion.p
          variants={fadeUp}
          className={cn(
            'mb-4 inline-flex items-center gap-2 rounded-full border border-pur/25 bg-pur/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-pur-lav',
          )}
        >
          {eyebrow}
        </motion.p>
      )}
      <motion.h2
        variants={fadeUp}
        className="font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p variants={fadeUp} className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
          {subtitle}
        </motion.p>
      )}
    </div>
  )
}
