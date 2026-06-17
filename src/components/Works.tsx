import { motion } from 'framer-motion'
import { Play } from 'lucide-react'
import { AnimatedSection } from './ui/AnimatedSection'
import { SectionHeader } from './ui/SectionHeader'
import { Parallax } from './ui/Parallax'
import { WORKS, type Work } from '../data/site'
import { asset } from '../lib/asset'

export function Works() {
  return (
    <AnimatedSection id="works" className="section scroll-mt-24 py-24 sm:py-32">
      <SectionHeader
        eyebrow="Works"
        title={
          <>
            Selected Work That <span className="text-gradient">Looks Expensive</span>
          </>
        }
        subtitle="Cinematic edits for brands, creators, events, and digital campaigns."
      />

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {WORKS.map((w, i) => (
          <Parallax key={w.title} amount={i % 3 === 1 ? 55 : i % 3 === 2 ? 25 : -15}>
            <WorkCard work={w} />
          </Parallax>
        ))}
      </div>
    </AnimatedSection>
  )
}

function WorkCard({ work }: { work: Work }) {
  const poster = `linear-gradient(140deg, hsl(${work.hue[0]} 70% 26%), hsl(${work.hue[1]} 60% 9%))`
  return (
    <motion.button
      initial={{ opacity: 0, y: 44 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="group relative block overflow-hidden rounded-3xl border border-pur/15 text-left transition-all duration-300 hover:border-pur-neon/50 hover:shadow-glow cursor-pointer"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        {/* gradient fallback (always present, sits under the image) */}
        <div className="absolute inset-0" style={{ background: poster }} />
        {work.image && (
          <img
            src={asset(work.image)}
            alt={`${work.title} — ${work.category}`}
            loading="lazy"
            className="absolute inset-0 h-full w-full scale-100 object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
        )}
        {!work.image && <div className="absolute inset-0 bg-grid opacity-20" />}
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/20 to-transparent" />

        {/* category badge */}
        <span className="absolute left-4 top-4 rounded-full border border-pur/30 bg-black/40 px-3 py-1 text-xs font-medium text-pur-lav backdrop-blur">
          {work.category}
        </span>

        {/* play overlay */}
        <span className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white opacity-0 ring-1 ring-white/30 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
          <Play className="h-6 w-6 translate-x-0.5" fill="currentColor" />
        </span>
      </div>

      <div className="p-5">
        <h3 className="font-display text-lg font-semibold">{work.title}</h3>
        <p className="mt-1.5 text-sm text-muted">{work.desc}</p>
      </div>
    </motion.button>
  )
}
