import { motion } from 'framer-motion'
import { fadeUp } from './AnimatedSection'
import { cn } from '../../lib/cn'

type Props = {
  eyebrow?: string
  title: React.ReactNode
  subtitle?: string
  center?: boolean
  dark?: boolean
  className?: string
}

/** Script sub-title (gold) + large uppercase Teko heading + optional subtitle. */
export function SectionHeader({ eyebrow, title, subtitle, center = true, dark = false, className }: Props) {
  return (
    <div className={cn(center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl', className)}>
      {eyebrow && (
        <motion.p variants={fadeUp} className="sub-title">
          {eyebrow}
        </motion.p>
      )}
      <motion.h2
        variants={fadeUp}
        className={cn('heading-xl', dark && '!text-white')}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          variants={fadeUp}
          className={cn('mt-4 text-base leading-relaxed sm:text-lg', dark ? 'text-white/70' : 'text-body')}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  )
}
