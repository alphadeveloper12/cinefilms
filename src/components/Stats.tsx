import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { STATS } from '../data/site'
import { AnimatedSection, fadeUp } from './ui/AnimatedSection'

export function Stats() {
  return (
    <AnimatedSection className="section -mt-6 pb-8">
      <div className="glass-strong grid grid-cols-2 gap-6 rounded-3xl px-6 py-8 sm:px-10 lg:grid-cols-4">
        {STATS.map((s) => (
          <motion.div key={s.label} variants={fadeUp} className="text-center">
            <div className="font-display text-3xl font-bold text-gradient sm:text-4xl">
              {s.display ? s.display : <Counter to={s.value} suffix={s.suffix} />}
            </div>
            <p className="mt-1.5 text-sm text-muted">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </AnimatedSection>
  )
}

function Counter({ to, suffix }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const reduced = useReducedMotion()
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (reduced) return setN(to)
    let raf = 0
    let start = 0
    const dur = 1500
    const tick = (t: number) => {
      if (!start) start = t
      const p = Math.min((t - start) / dur, 1)
      setN(Math.round((1 - Math.pow(1 - p, 3)) * to))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, reduced, to])

  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  )
}
