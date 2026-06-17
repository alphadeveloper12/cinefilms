import { AnimatedSection } from './ui/AnimatedSection'
import { SectionHeader } from './ui/SectionHeader'
import { GlowCard } from './ui/GlowCard'
import { BENEFITS } from '../data/site'

export function WhyChoose() {
  return (
    <AnimatedSection className="section py-24 sm:py-32">
      <SectionHeader
        eyebrow="Why CineFilms"
        title={
          <>
            Why Agencies &amp; Brands <span className="text-gradient">Choose CineFilms</span>
          </>
        }
      />

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {BENEFITS.map((b) => {
          const Icon = b.icon
          return (
            <GlowCard key={b.title}>
              <div className="mb-5 inline-grid h-12 w-12 place-items-center rounded-2xl bg-pur/12 text-pur-neon ring-1 ring-pur/25">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg font-semibold">{b.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{b.desc}</p>
            </GlowCard>
          )
        })}
      </div>
    </AnimatedSection>
  )
}
