import { AnimatedSection } from './ui/AnimatedSection'
import { SectionHeader } from './ui/SectionHeader'
import { ServicesTimeline } from './ServicesTimeline'

export function Services() {
  return (
    <AnimatedSection id="services" className="section scroll-mt-24 py-24 sm:py-32">
      <SectionHeader
        eyebrow="Services"
        title={
          <>
            Editing Services Built For <span className="text-gradient">Speed, Quality &amp; Scale</span>
          </>
        }
        subtitle="From short-form reels to cinematic brand films — scrub the timeline to explore each service."
      />

      <ServicesTimeline />
    </AnimatedSection>
  )
}
