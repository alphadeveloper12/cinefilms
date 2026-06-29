import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

type Props = {
  children: ReactNode
  onClick?: () => void
  variant?: 'primary' | 'outline' | 'light' | 'ghost'
  className?: string
  type?: 'button' | 'submit'
  full?: boolean
}

/**
 * Linoor-style button: gold fill (primary), dark outline (outline),
 * white outline for dark sections (light), or plain text (ghost).
 */
export function Button({
  children,
  onClick,
  variant = 'primary',
  className,
  type = 'button',
  full,
}: Props) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-md px-7 py-3.5 text-sm font-semibold uppercase tracking-wide transition-colors duration-200 cursor-pointer'
  const skins = {
    primary: 'bg-gold text-ink hover:bg-ink hover:text-white shadow-gold',
    outline: 'border-2 border-ink/15 text-ink hover:border-gold hover:text-gold',
    light: 'border-2 border-white/30 text-white hover:bg-gold hover:border-gold hover:text-ink',
    ghost: 'text-body hover:text-gold',
  }
  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      className={cn(base, skins[variant], full && 'w-full', className)}
    >
      {children}
    </motion.button>
  )
}
