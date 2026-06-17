import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

type Props = {
  children: ReactNode
  onClick?: () => void
  variant?: 'primary' | 'secondary' | 'ghost'
  className?: string
  type?: 'button' | 'submit'
  full?: boolean
}

/** Reusable button with purple glow (primary) / glass outline (secondary). */
export function Button({
  children,
  onClick,
  variant = 'primary',
  className,
  type = 'button',
  full,
}: Props) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition-colors duration-200 cursor-pointer'
  const skins = {
    primary:
      'bg-gradient-to-r from-pur-violet to-pur-neon text-white shadow-glow-sm hover:shadow-glow-lg',
    secondary: 'glass text-fg hover:border-pur-neon/60 hover:text-pur-lav',
    ghost: 'text-muted hover:text-fg',
  }
  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ scale: 1.04, y: -1 }}
      whileTap={{ scale: 0.97 }}
      className={cn(base, skins[variant], full && 'w-full', className)}
    >
      {children}
    </motion.button>
  )
}
