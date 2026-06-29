import { motion } from 'framer-motion'
import { Play } from 'lucide-react'
import { AnimatedSection, fadeUp } from './ui/AnimatedSection'
import { SHOWCASE } from '../data/site'
import { asset } from '../lib/asset'
import { scrollToId } from '../lib/scroll'

export function Showcase() {
  return (
    <AnimatedSection id="portfolio" className="relative overflow-hidden bg-ink py-24 sm:py-28">
      <div className="absolute inset-0">
        <img src={asset(SHOWCASE.poster)} alt="" className="h-full w-full object-cover opacity-20" />
        <div className="absolute inset-0 bg-ink/80" />
      </div>

      <div className="section relative text-center">
        <motion.p variants={fadeUp} className="font-script text-2xl text-gold sm:text-3xl">
          {SHOWCASE.eyebrow}
        </motion.p>
        <motion.h2
          variants={fadeUp}
          className="heading-xl !text-white"
        >
          {SHOWCASE.heading}
        </motion.h2>
        <motion.p variants={fadeUp} className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-white/70">
          {SHOWCASE.desc}
        </motion.p>

        <motion.div variants={fadeUp} className="mt-12 flex justify-center">
          <button
            onClick={() => scrollToId('#contact')}
            aria-label="Play reel"
            className="group grid h-24 w-24 place-items-center rounded-full bg-gold text-ink shadow-gold transition-transform duration-300 hover:scale-110"
          >
            <span className="absolute h-24 w-24 animate-ping rounded-full bg-gold/40" />
            <Play className="relative h-9 w-9 translate-x-0.5" fill="currentColor" />
          </button>
        </motion.div>

        <motion.button
          variants={fadeUp}
          onClick={() => scrollToId('#contact')}
          className="mt-10 text-sm font-semibold uppercase tracking-wide text-gold transition-colors hover:text-gold-soft"
        >
          {SHOWCASE.cta}
        </motion.button>
      </div>
    </AnimatedSection>
  )
}
