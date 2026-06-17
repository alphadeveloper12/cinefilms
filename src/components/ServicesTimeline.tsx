import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Play } from 'lucide-react'
import { SERVICES } from '../data/site'
import { asset } from '../lib/asset'

// short clip labels + per-service hue for the preview/clip gradients
const CLIPS = [
  { label: 'Short-Form', dur: '0:15', hue: 285, img: '/services/shortform.webp' },
  { label: 'YouTube', dur: '8:40', hue: 265, img: '/services/youtube.webp' },
  { label: 'White-Label', dur: '∞', hue: 300, img: '/services/whitelabel.webp' },
  { label: 'Commercial', dur: '0:30', hue: 250, img: '/services/commercial.webp' },
  { label: 'Events', dur: '3:00', hue: 315, img: '/services/events.webp' },
  { label: 'Motion GFX', dur: '0:10', hue: 275, img: '/services/motion.webp' },
]

const grad = (hue: number) => `linear-gradient(135deg, hsl(${hue} 75% 30%), hsl(${hue + 20} 60% 10%))`

/**
 * Services presented as a video-editor timeline: a preview "monitor" plays the
 * active service, and an NLE-style track below holds each service as a clip
 * with a moving playhead. Click/hover a clip to scrub; auto-plays when idle.
 */
export function ServicesTimeline() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduced = useReducedMotion()
  const n = SERVICES.length

  useEffect(() => {
    if (paused || reduced) return
    const id = setInterval(() => setActive((a) => (a + 1) % n), 3400)
    return () => clearInterval(id)
  }, [paused, reduced, n])

  const svc = SERVICES[active]
  const Icon = svc.icon
  const clip = CLIPS[active]

  return (
    <div
      className="mx-auto mt-12 max-w-4xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* PREVIEW MONITOR */}
      <div className="glass-strong rounded-2xl p-2.5 shadow-glow">
        {/* window bar */}
        <div className="flex items-center gap-2 px-2 py-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
          <span className="ml-2 text-[11px] font-medium text-muted">CineFilms · Preview</span>
          <span className="ml-auto text-[11px] tabular-nums text-muted">
            00:0{active + 1} / 00:0{n}
          </span>
        </div>

        <div className="relative aspect-[16/7] overflow-hidden rounded-xl border border-pur/20">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
              style={{ background: grad(clip.hue) }}
            >
              <img src={asset(clip.img)} alt={svc.title} className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900/90 via-ink-900/25 to-ink-900/30" />

              {/* category tag */}
              <span className="absolute left-4 top-4 rounded-full border border-pur/30 bg-black/40 px-3 py-1 text-xs font-medium text-pur-lav backdrop-blur">
                {clip.label}
              </span>

              {/* play */}
              <span className="absolute left-1/2 top-[42%] grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/30 backdrop-blur-md">
                <Play className="h-6 w-6 translate-x-0.5" fill="currentColor" />
                {!reduced && <span className="absolute inset-0 rounded-full ring-1 ring-pur-neon/60 animate-ping" />}
              </span>

              {/* lower-third title + desc */}
              <div className="absolute inset-x-0 bottom-0 flex items-end gap-3 p-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-pur/20 text-pur-lav ring-1 ring-pur/30 backdrop-blur">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold leading-tight">{svc.title}</h3>
                  <p className="mt-1 max-w-xl text-sm text-fg/75">{svc.desc}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* TIMELINE TRACK */}
      <div className="glass mt-4 rounded-2xl p-3">
        {/* ruler */}
        <div className="mb-2 flex items-center justify-between px-1 text-[10px] tabular-nums text-muted/60">
          {['00:00', '00:05', '00:10', '00:15', '00:20', '00:25'].map((tcode) => (
            <span key={tcode}>{tcode}</span>
          ))}
        </div>

        <div className="relative flex gap-1.5">
          {SERVICES.map((s, i) => {
            const c = CLIPS[i]
            const on = i === active
            return (
              <button
                key={s.title}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                aria-label={`${s.title} — ${s.desc}`}
                aria-current={on}
                className={`group relative h-16 flex-1 overflow-hidden rounded-md border text-left transition-all duration-300 cursor-pointer ${
                  on ? 'scale-[1.03] border-pur-neon shadow-glow-sm' : 'border-pur/15 opacity-70 hover:opacity-100'
                }`}
                style={{ background: grad(c.hue) }}
              >
                {/* faux waveform */}
                <span className="absolute inset-x-1.5 bottom-1.5 flex items-end gap-[2px]">
                  {Array.from({ length: 14 }).map((_, k) => (
                    <span
                      key={k}
                      className="flex-1 rounded-sm bg-white/30"
                      style={{ height: `${6 + ((i * 7 + k * 5) % 18)}px` }}
                    />
                  ))}
                </span>
                <span className="absolute left-1.5 top-1.5 text-[10px] font-semibold text-white/90">{c.label}</span>
                <span className="absolute right-1.5 top-1.5 text-[9px] tabular-nums text-white/60">{c.dur}</span>
              </button>
            )
          })}

          {/* playhead */}
          <motion.div
            className="pointer-events-none absolute -top-3 bottom-0 z-10 w-[2px] bg-pur-neon shadow-[0_0_10px_rgba(168,85,247,0.9)]"
            animate={{ left: `calc(${((active + 0.5) / n) * 100}% )` }}
            transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 200, damping: 26 }}
          >
            <span className="absolute -left-[5px] -top-1 h-3 w-3 rotate-45 bg-pur-neon shadow-[0_0_8px_rgba(168,85,247,0.9)]" />
          </motion.div>
        </div>
      </div>
    </div>
  )
}
