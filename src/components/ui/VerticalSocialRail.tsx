import { SOCIALS, BRAND } from '../../data/site'

/**
 * Left-edge vertical rail: business hours at top, social names running
 * bottom-to-top below. Mirrors the Linoor hero side rail.
 */
export function VerticalSocialRail() {
  return (
    <div className="pointer-events-none absolute inset-y-0 left-0 z-20 hidden w-12 flex-col items-center justify-between py-10 lg:flex">
      {/* Hours */}
      <div className="flex flex-col items-center gap-6 text-[11px] font-medium uppercase tracking-[0.25em] text-white/70 [writing-mode:vertical-rl] [transform:rotate(180deg)]">
        <span>{BRAND.hours.split(',')[1]?.trim() || '9am – 7pm'}</span>
        <span>{BRAND.hours.split(',')[0]?.trim() || 'Mon – Fri'}</span>
      </div>

      {/* Social names */}
      <div className="pointer-events-auto flex flex-col items-center gap-5 text-[11px] font-medium uppercase tracking-[0.25em] [writing-mode:vertical-rl] [transform:rotate(180deg)]">
        {SOCIALS.map((s) => (
          <a key={s.label} href={s.href} className="text-white/55 transition-colors hover:text-gold">
            {s.label}
          </a>
        ))}
      </div>
    </div>
  )
}
