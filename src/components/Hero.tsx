import { motion } from 'framer-motion'
import { Play, Sparkles, ArrowUpRight } from 'lucide-react'
import { Button } from './ui/Button'
import { Parallax } from './ui/Parallax'
import { scrollToId } from '../lib/scroll'
import { asset } from '../lib/asset'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-dvh items-center overflow-hidden pt-32 pb-20 lg:pt-28">
      <div className="section grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Left: copy */}
        <div className="text-center lg:text-left">
          <motion.span
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="inline-flex items-center gap-2 rounded-full border border-pur/25 bg-pur/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-pur-lav"
          >
            <Sparkles className="h-3.5 w-3.5" /> Premium Video Editing Agency
          </motion.span>

          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-6 font-display text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            We Do <span className="text-gradient">Supercharged</span> Video Editing For Agencies
          </motion.h1>

          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-5 text-lg font-medium text-pur-lav/90"
          >
            Cinematic edits. Viral short-form content. High-retention videos. Delivered fast.
          </motion.p>

          <motion.p
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted lg:mx-0"
          >
            CineFilms helps agencies, creators, and brands turn raw footage into premium videos that
            capture attention, hold retention, and drive results across every platform.
          </motion.p>

          <motion.div
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            <Button onClick={() => scrollToId('#contact')}>
              Book a Free Call <ArrowUpRight className="h-4 w-4" />
            </Button>
            <Button variant="secondary" onClick={() => scrollToId('#works')}>
              <Play className="h-4 w-4" /> Explore Work
            </Button>
          </motion.div>
        </div>

        {/* Right: editor mockup (drifts on scroll) */}
        <Parallax amount={70}>
          <EditorMockup />
        </Parallax>
      </div>
    </section>
  )
}

function EditorMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateY: 12 }}
      animate={{ opacity: 1, y: 0, rotateY: 0 }}
      transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-xl"
      style={{ perspective: 1200 }}
    >
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="glow-border glass-strong relative rounded-3xl p-3 shadow-glow-lg"
        style={{ transform: 'rotateX(6deg) rotateY(-9deg)' }}
      >
        {/* window bar */}
        <div className="flex items-center gap-2 px-3 py-2">
          <span className="h-3 w-3 rounded-full bg-red-400/70" />
          <span className="h-3 w-3 rounded-full bg-yellow-400/70" />
          <span className="h-3 w-3 rounded-full bg-green-400/70" />
          <span className="ml-3 text-xs font-medium text-muted">CineFilms · Editor</span>
        </div>

        {/* preview */}
        <div className="relative aspect-video overflow-hidden rounded-2xl border border-pur/20">
          <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_30%_10%,#7c3aed_0%,#2a1150_45%,#0b0617_100%)]" />
          <img
            src={asset('/hero.webp')}
            alt="Cinematic frame being edited"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-900/70 via-transparent to-ink-900/20" />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <motion.span
              whileHover={{ scale: 1.08 }}
              className="grid h-16 w-16 place-items-center rounded-full bg-white/10 text-white backdrop-blur-md ring-1 ring-white/30"
            >
              <Play className="h-7 w-7 translate-x-0.5" fill="currentColor" />
              <span className="absolute inset-0 rounded-full ring-1 ring-pur-neon/60 animate-ping" />
            </motion.span>
          </div>
          <div className="absolute bottom-3 left-3 rounded-lg bg-black/40 px-2.5 py-1 text-[11px] font-medium text-pur-lav backdrop-blur">
            4K · 23.976fps
          </div>
        </div>

        {/* timeline tracks */}
        <div className="space-y-2 px-2 pb-2 pt-3">
          {[
            { w: 'w-[85%]', c: 'from-pur-violet to-pur-neon' },
            { w: 'w-[60%]', c: 'from-fuchsia-500 to-pur' },
            { w: 'w-[72%]', c: 'from-pur to-pur-lav' },
          ].map((t, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-sm bg-pur/40" />
              <div className="h-3 flex-1 overflow-hidden rounded-full bg-white/5">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 1, delay: 0.7 + i * 0.15 }}
                  className={`h-full ${t.w}`}
                >
                  <div className={`h-full w-full rounded-full bg-gradient-to-r ${t.c} opacity-80`} />
                </motion.div>
              </div>
            </div>
          ))}
          {/* scrubber */}
          <div className="relative mt-1 h-1 rounded-full bg-white/10">
            <div className="absolute left-[42%] top-1/2 h-4 w-1 -translate-y-1/2 rounded-full bg-pur-neon shadow-[0_0_12px_rgba(168,85,247,0.9)]" />
          </div>
        </div>
      </motion.div>

      {/* floating stat chips */}
      <FloatChip className="-left-6 top-10 sm:-left-10" delay={0.9} label="+42% Retention" />
      <FloatChip className="-right-4 top-24 sm:-right-8" delay={1.1} label="24h Turnaround" />
      <FloatChip className="bottom-6 left-1/4" delay={1.3} label="4K Delivery" />
    </motion.div>
  )
}

function FloatChip({ className, label, delay }: { className: string; label: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.5, ease: 'backOut' }}
      className={`absolute z-10 ${className}`}
    >
      <div className="glass-strong animate-float rounded-2xl px-4 py-2.5 text-sm font-semibold text-fg shadow-glow">
        <span className="text-gradient">{label}</span>
      </div>
    </motion.div>
  )
}
