import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { AnimatedSection, fadeUp } from './ui/AnimatedSection'
import { STORY } from '../data/site'
import { asset } from '../lib/asset'

export function Story() {
  return (
    <AnimatedSection className="bg-white py-24 sm:py-28">
      <div className="section grid items-center gap-12 lg:grid-cols-2">
        <motion.div
          variants={fadeUp}
          className="order-1 overflow-hidden rounded-lg shadow-card"
        >
          <img src={asset(STORY.image)} alt="" className="aspect-[5/4] w-full object-cover" />
        </motion.div>

        <div className="order-2">
          <motion.p variants={fadeUp} className="sub-title">
            {STORY.eyebrow}
          </motion.p>
          <motion.h2 variants={fadeUp} className="heading-xl">
            {STORY.heading}
          </motion.h2>
          {STORY.body.map((p, i) => (
            <motion.p key={i} variants={fadeUp} className="mt-5 leading-relaxed text-body">
              {p}
            </motion.p>
          ))}
          <motion.ul variants={fadeUp} className="mt-6 space-y-3">
            {STORY.points.map((pt) => (
              <li key={pt} className="flex items-start gap-3 text-ink">
                <span className="mt-0.5 grid h-6 w-6 flex-shrink-0 place-items-center rounded-full bg-gold/20 text-gold-deep">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <span className="font-medium">{pt}</span>
              </li>
            ))}
          </motion.ul>
        </div>
      </div>
    </AnimatedSection>
  )
}
