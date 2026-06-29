import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Button } from './ui/Button'
import { AnimatedSection, fadeUp } from './ui/AnimatedSection'
import { CTA as CTA_DATA } from '../data/site'
import { scrollToId } from '../lib/scroll'

export function CTA() {
  return (
    <AnimatedSection className="bg-gold">
      <div className="section flex flex-col items-center gap-6 py-16 text-center sm:flex-row sm:justify-between sm:text-left">
        <motion.div variants={fadeUp}>
          <p className="font-script text-2xl text-ink/80 sm:text-3xl">{CTA_DATA.sub}</p>
          <h2 className="mt-1 max-w-2xl font-display text-3xl font-semibold uppercase leading-tight tracking-tight text-ink sm:text-5xl">
            {CTA_DATA.heading}
          </h2>
        </motion.div>
        <motion.div variants={fadeUp} className="flex-shrink-0">
          <Button variant="outline" className="!border-ink !text-ink hover:!bg-ink hover:!text-gold" onClick={() => scrollToId('#contact')}>
            {CTA_DATA.button} <ArrowRight className="h-4 w-4" />
          </Button>
        </motion.div>
      </div>
    </AnimatedSection>
  )
}
