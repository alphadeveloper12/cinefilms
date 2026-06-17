import { motion } from 'framer-motion'
import { AnimatedSection, fadeUp } from './ui/AnimatedSection'
import { SectionHeader } from './ui/SectionHeader'
import { ProcessCanvas } from './ProcessCanvas'
import { PROCESS } from '../data/site'

export function Process() {
  return (
    <AnimatedSection id="process" className="section scroll-mt-24 py-24 sm:py-32">
      <SectionHeader
        eyebrow="Process"
        title={
          <>
            Our Editing Process Is Built For <span className="text-gradient">Momentum</span>
          </>
        }
        subtitle="Scroll through the pipeline — hover any step to preview its footage."
      />

      {/* Scroll-driven canvas timeline */}
      <ProcessCanvas />

      {/* Readable step text */}
      <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
        {PROCESS.map((step, i) => (
          <motion.div key={step.title} variants={fadeUp}>
            <div className="mb-2 flex items-center gap-2">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-gradient-to-br from-pur-violet to-pur-neon text-[11px] font-bold text-white">
                {i + 1}
              </span>
              <h3 className="font-display text-base font-semibold">{step.title}</h3>
            </div>
            <p className="text-sm leading-relaxed text-muted">{step.desc}</p>
          </motion.div>
        ))}
      </div>
    </AnimatedSection>
  )
}
