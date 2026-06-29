import { motion } from 'framer-motion'
import { Play, ArrowRight } from 'lucide-react'
import { Button } from './ui/Button'
import { VerticalSocialRail } from './ui/VerticalSocialRail'
import { HERO } from '../data/site'
import { scrollToId } from '../lib/scroll'
import { asset } from '../lib/asset'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-ink">
      {/* Background video */}
      <div className="absolute inset-0">
        <video
          className="h-full w-full object-cover opacity-35 grayscale"
          autoPlay
          muted
          loop
          playsInline
          poster={asset('/hero.webp')}
        >
          <source src={asset('/hero-bg.mp4')} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/45" />
      </div>

      {/* Gold curved corner shape (bottom-right) */}
      <svg
        className="pointer-events-none absolute bottom-0 right-0 z-10 h-[60%] w-[40%] text-gold"
        viewBox="0 0 400 400"
        preserveAspectRatio="none"
        aria-hidden
      >
        <path d="M400,400 L400,40 Q400,0 360,40 Q120,260 40,360 Q0,400 60,400 Z" fill="currentColor" />
      </svg>

      {/* Decorative swirl line (left) */}
      <svg
        className="pointer-events-none absolute left-8 top-1/4 z-10 hidden h-64 w-40 text-gold/70 xl:block"
        viewBox="0 0 160 260"
        fill="none"
        aria-hidden
      >
        <path
          d="M120,0 C80,60 10,80 40,140 C60,180 130,170 120,210 C112,242 70,250 40,260"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>

      <VerticalSocialRail />

      <div className="section relative z-10 flex min-h-[92vh] flex-col justify-center py-28 pl-12 lg:pl-20">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="text-sm font-semibold uppercase tracking-[0.3em] text-white/80"
        >
          {HERO.pretitle}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.06 }}
          className="mt-4 max-w-4xl font-display font-semibold uppercase leading-[0.9] tracking-tight text-white"
          style={{ fontSize: 'clamp(3rem, 9vw, 7rem)' }}
        >
          {HERO.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.14 }}
          className="mt-6 max-w-xl text-lg leading-relaxed text-white/70"
        >
          {HERO.lead}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.2 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Button onClick={() => scrollToId('#contact')}>
            Start a Project <ArrowRight className="h-4 w-4" />
          </Button>
          <Button variant="light" onClick={() => scrollToId('#portfolio')}>
            <Play className="h-4 w-4" /> Watch Our Reel
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
