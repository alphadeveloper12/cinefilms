import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Clapperboard, Menu, X } from 'lucide-react'
import { NAV_LINKS } from '../data/site'
import { scrollToId } from '../lib/scroll'
import { Button } from './ui/Button'
import { cn } from '../lib/cn'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('#home')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: '-45% 0px -45% 0px' },
    )
    NAV_LINKS.forEach((l) => {
      const el = document.querySelector(l.href)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])

  const go = (href: string) => {
    setOpen(false)
    scrollToId(href)
  }

  const Logo = (
    <button onClick={() => go('#home')} className="flex items-center gap-2.5 cursor-pointer">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-pur-violet to-pur-neon shadow-glow-sm">
        <Clapperboard className="h-5 w-5 text-white" />
      </span>
      <span className="font-display text-lg font-bold tracking-tight">
        Cine<span className="text-gradient">Films</span>
      </span>
    </button>
  )

  return (
    <motion.header
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div
        className={cn(
          'mx-auto mt-3 flex max-w-7xl items-center justify-between rounded-2xl px-4 py-3 transition-all duration-300 sm:px-6',
          'sm:mt-4 sm:w-[calc(100%-2rem)]',
          scrolled ? 'glass-strong shadow-glow' : 'border border-transparent',
        )}
      >
        {Logo}

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <button
              key={link.href}
              onClick={() => go(link.href)}
              className={cn(
                'group relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors',
                active === link.href ? 'text-fg' : 'text-muted hover:text-fg',
              )}
            >
              {link.label}
              <span
                className={cn(
                  'absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-pur-line shadow-[0_0_10px_rgba(168,85,247,0.8)] transition-all duration-300',
                  active === link.href ? 'opacity-100' : 'opacity-0 group-hover:opacity-100',
                )}
              />
            </button>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button onClick={() => go('#contact')} className="px-5 py-2.5">
            Book a Call
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          className="grid h-10 w-10 place-items-center rounded-lg text-fg md:hidden cursor-pointer"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile slide-down menu */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3 }}
            className="glass-strong mx-4 mt-2 flex flex-col gap-1 rounded-2xl p-3 md:hidden"
          >
            {NAV_LINKS.map((link, i) => (
              <motion.button
                key={link.href}
                onClick={() => go(link.href)}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 + i * 0.05 }}
                className={cn(
                  'rounded-xl px-4 py-3 text-left text-base font-medium transition-colors',
                  active === link.href ? 'bg-pur/15 text-pur-lav' : 'text-muted hover:bg-white/5 hover:text-fg',
                )}
              >
                {link.label}
              </motion.button>
            ))}
            <Button onClick={() => go('#contact')} full className="mt-1">
              Book a Free Call
            </Button>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
