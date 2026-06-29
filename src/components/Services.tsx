import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { AnimatedSection, fadeUp } from './ui/AnimatedSection'
import { SectionHeader } from './ui/SectionHeader'
import { SERVICES } from '../data/site'
import { asset } from '../lib/asset'
import { scrollToId } from '../lib/scroll'

export function Services() {
  return (
    <AnimatedSection id="services" className="bg-soft py-24 sm:py-28">
      <div className="section">
        <SectionHeader
          eyebrow="What we do"
          title="Our Services"
          subtitle="From the first cut to final delivery, every craft you need under one roof."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {SERVICES.map((s) => {
            const Icon = s.icon
            return (
              <motion.button
                key={s.title}
                variants={fadeUp}
                onClick={() => scrollToId('#contact')}
                className="card group flex flex-col overflow-hidden text-left hover:-translate-y-1.5 hover:shadow-card-hover"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={asset(s.image)}
                    alt={s.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute -bottom-6 left-5 grid h-12 w-12 place-items-center rounded-md bg-gold text-ink shadow-gold transition-colors group-hover:bg-ink group-hover:text-gold">
                    <Icon className="h-6 w-6" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6 pt-9">
                  <h3 className="font-display text-xl font-semibold uppercase tracking-wide text-ink">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-body">{s.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-gold opacity-0 transition-opacity group-hover:opacity-100">
                    Read more <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </motion.button>
            )
          })}
        </div>
      </div>
    </AnimatedSection>
  )
}
