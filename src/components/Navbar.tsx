import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Clapperboard } from 'lucide-react'
import { NAV_LINKS, BRAND } from '../data/site'
import { Button } from './ui/Button'
import { scrollToId } from '../lib/scroll'
import { cn } from '../lib/cn'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Scrollspy: highlight the section currently in view.
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.querySelector(l.href)).filter(Boolean) as Element[]
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive('#' + e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => obs.observe(s))
    return () => obs.disconnect()
  }, [])

  const go = (href: string) => {
    setOpen(false)
    scrollToId(href)
  }

  const solid = scrolled || open

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-300',
        solid ? 'bg-white shadow-[0_6px_24px_-12px_rgba(28,30,34,0.25)]' : 'bg-transparent',
      )}
    >
      <nav className="section flex h-20 items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault()
            go('#home')
          }}
          className="flex items-center gap-2.5"
        >
          <span className="grid h-10 w-10 place-items-center rounded-md bg-gold text-ink">
            <Clapperboard className="h-5 w-5" />
          </span>
          <span
            className={cn(
              'font-display text-2xl font-semibold uppercase tracking-wide transition-colors',
              solid ? 'text-ink' : 'text-white',
            )}
          >
            {BRAND.name}
          </span>
        </a>

        {/* Centered menu */}
        <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-9 lg:flex">
          {NAV_LINKS.map((l) => {
            const isActive = active === l.href
            return (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={(e) => {
                    e.preventDefault()
                    go(l.href)
                  }}
                  className={cn(
                    'relative text-sm font-semibold uppercase tracking-wide transition-colors',
                    solid ? 'text-ink hover:text-gold' : 'text-white/90 hover:text-gold',
                    isActive && 'text-gold',
                  )}
                >
                  {l.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-2 left-0 h-0.5 w-full bg-gold"
                    />
                  )}
                </a>
              </li>
            )
          })}
        </ul>

        {/* Right CTA */}
        <div className="hidden lg:block">
          <Button onClick={() => go('#contact')}>Get a Quote</Button>
        </div>

        {/* Mobile toggle */}
        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className={cn(
            'grid h-11 w-11 place-items-center rounded-md border lg:hidden',
            solid ? 'border-line text-ink' : 'border-white/30 text-white',
          )}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-line bg-white lg:hidden"
          >
            <ul className="section flex flex-col gap-1 py-4">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={(e) => {
                      e.preventDefault()
                      go(l.href)
                    }}
                    className="block rounded-md px-3 py-2.5 text-sm font-semibold uppercase tracking-wide text-ink hover:bg-soft hover:text-gold"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="px-1 pt-2">
                <Button full onClick={() => go('#contact')}>
                  Get a Quote
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
