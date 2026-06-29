import { motion } from 'framer-motion'
import { AnimatedSection, fadeUp } from './ui/AnimatedSection'
import { ABOUT } from '../data/site'

export function About() {
  return (
    <AnimatedSection id="about" className="bg-white py-24 sm:py-28">
      <div className="section max-w-4xl text-center">
        <motion.p variants={fadeUp} className="sub-title justify-center">
          About Us
        </motion.p>
        <motion.h2 variants={fadeUp} className="heading-xl">
          {ABOUT.heading}
        </motion.h2>
        <motion.p variants={fadeUp} className="mt-7 text-lg leading-relaxed text-body">
          {ABOUT.lead}
        </motion.p>
        <motion.p variants={fadeUp} className="mt-5 leading-relaxed text-body">
          {ABOUT.body}
        </motion.p>
        <motion.p variants={fadeUp} className="mt-8 font-script text-3xl text-gold sm:text-4xl">
          {ABOUT.signature}
        </motion.p>
      </div>
    </AnimatedSection>
  )
}
