import { Sparkles } from 'lucide-react'

const ITEMS = [
  'Cinematic Edits',
  'Viral Short-Form',
  'High-Retention',
  'YouTube Editing',
  'Motion Graphics',
  'Brand Films',
  'Event Highlights',
  '24–72h Delivery',
]

/** Infinite scrolling tag strip — adds constant motion between sections. */
export function Marquee() {
  return (
    <div className="relative my-6 flex overflow-hidden border-y border-pur/15 bg-white/[0.02] py-5">
      <div className="flex shrink-0 animate-[marquee_28s_linear_infinite] items-center gap-8 pr-8">
        {[...ITEMS, ...ITEMS].map((t, i) => (
          <span key={i} className="flex items-center gap-8 whitespace-nowrap">
            <span className="font-display text-xl font-semibold text-fg/80 sm:text-2xl">{t}</span>
            <Sparkles className="h-4 w-4 text-pur-neon" />
          </span>
        ))}
      </div>
      {/* edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink-900 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink-900 to-transparent" />
    </div>
  )
}
