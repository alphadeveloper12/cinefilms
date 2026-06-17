import { motion } from 'framer-motion'
import { Quote, Star } from 'lucide-react'
import { AnimatedSection, fadeUp } from './ui/AnimatedSection'
import { SectionHeader } from './ui/SectionHeader'
import { TESTIMONIALS } from '../data/site'
import { asset } from '../lib/asset'

export function Testimonials() {
  return (
    <AnimatedSection id="testimonials" className="section scroll-mt-24 py-24 sm:py-32">
      <SectionHeader
        eyebrow="Testimonials"
        title={<>Client Stories</>}
        subtitle="Trusted by creators, agencies, and businesses."
      />

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {TESTIMONIALS.map((t) => (
          <motion.figure
            key={t.name}
            variants={fadeUp}
            whileHover={{ y: -6 }}
            className="relative flex flex-col rounded-3xl border border-pur/15 bg-white/[0.04] p-7 backdrop-blur-md transition-all duration-300 hover:border-pur-neon/50 hover:shadow-glow"
          >
            <Quote className="h-9 w-9 text-pur-neon/70" />
            <div className="mt-4 flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-pur-neon text-pur-neon" />
              ))}
            </div>
            <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-fg/90">“{t.quote}”</blockquote>
            <figcaption className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
              <img
                src={asset(t.avatar)}
                alt={t.name}
                loading="lazy"
                className="h-11 w-11 rounded-full object-cover ring-2 ring-pur/40"
              />
              <div>
                <div className="font-semibold text-fg">{t.name}</div>
                <div className="text-sm text-muted">{t.role}</div>
              </div>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </AnimatedSection>
  )
}
