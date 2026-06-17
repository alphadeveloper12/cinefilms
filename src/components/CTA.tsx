import { motion } from 'framer-motion'
import { ArrowUpRight, Layers } from 'lucide-react'
import { Button } from './ui/Button'
import { scrollToId } from '../lib/scroll'
import { asset } from '../lib/asset'

export function CTA() {
  return (
    <section className="section py-20">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="glow-border relative overflow-hidden rounded-[2.5rem] px-6 py-16 text-center sm:rounded-[3rem] sm:px-12"
      >
        {/* cinematic image backdrop + glow */}
        <img src={asset('/sections/cta.webp')} alt="" aria-hidden className="absolute inset-0 -z-10 h-full w-full object-cover opacity-60" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(120%_140%_at_50%_-20%,rgba(124,58,237,0.7)_0%,rgba(42,17,80,0.85)_45%,rgba(11,6,23,0.95)_100%)]" />
        <div className="absolute inset-0 -z-10 bg-grid opacity-20" />

        <h2 className="mx-auto max-w-3xl font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
          Ready To Turn Raw Footage Into <span className="text-gradient">Scroll-Stopping Content?</span>
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base text-pur-lav/85 sm:text-lg">
          Send us your footage, brief, or campaign idea. We’ll help you shape it into cinematic content
          that performs.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Button onClick={() => scrollToId('#contact')}>
            Book a Free Call <ArrowUpRight className="h-4 w-4" />
          </Button>
          <Button variant="secondary" onClick={() => scrollToId('#services')}>
            <Layers className="h-4 w-4" /> View Services
          </Button>
        </div>
      </motion.div>
    </section>
  )
}
