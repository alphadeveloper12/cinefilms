import { motion } from 'framer-motion'
import { AnimatedSection, fadeUp } from './ui/AnimatedSection'
import { SectionHeader } from './ui/SectionHeader'
import { SocialIcons } from './ui/SocialIcons'
import { TEAM } from '../data/site'
import { asset } from '../lib/asset'

export function Team() {
  return (
    <AnimatedSection id="team" className="bg-white py-24 sm:py-28">
      <div className="section">
        <SectionHeader
          eyebrow="Team makes the dream work"
          title="Meet the expert team"
          subtitle="A small, senior crew of editors, shooters, and designers who care about the craft."
        />

        <div className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
          {TEAM.map((m, i) => (
            <motion.div
              key={`${m.name}-${i}`}
              variants={fadeUp}
              className="group text-center"
            >
              <div className="relative overflow-hidden rounded-lg">
                <img
                  src={asset(m.avatar)}
                  alt={m.name}
                  className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-center gap-3 bg-ink/85 py-3 transition-transform duration-300 group-hover:translate-y-0">
                  <SocialIcons tone="light" />
                </div>
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold uppercase tracking-wide text-ink">
                {m.name}
              </h3>
              <p className="text-sm text-gold">{m.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  )
}
