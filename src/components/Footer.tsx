import { Clapperboard } from 'lucide-react'
import { FOOTER, CONTACT } from '../data/site'
import { scrollToId } from '../lib/scroll'

export function Footer() {
  return (
    <footer className="relative mt-10 border-t border-pur/15">
      <div className="absolute inset-x-0 top-0 h-px bg-pur-line opacity-70" />
      <div className="section grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-pur-violet to-pur-neon shadow-glow-sm">
              <Clapperboard className="h-5 w-5 text-white" />
            </span>
            <span className="font-display text-lg font-bold">
              Cine<span className="text-gradient">Films</span>
            </span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            Cinematic video editing and creative production for agencies, creators, brands, and
            businesses.
          </p>
        </div>

        {/* Services */}
        <div>
          <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-pur-lav">Services</h4>
          <ul className="space-y-2.5">
            {FOOTER.services.map((s) => (
              <li key={s}>
                <button onClick={() => scrollToId('#services')} className="text-sm text-muted transition hover:text-fg cursor-pointer">
                  {s}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Company + Contact */}
        <div>
          <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-pur-lav">Company</h4>
          <ul className="space-y-2.5">
            {FOOTER.company.map((c) => (
              <li key={c.href}>
                <button onClick={() => scrollToId(c.href)} className="text-sm text-muted transition hover:text-fg cursor-pointer">
                  {c.label}
                </button>
              </li>
            ))}
          </ul>
          <ul className="mt-5 space-y-1.5 text-sm text-muted">
            <li><a href={`mailto:${CONTACT.email}`} className="transition hover:text-fg">{CONTACT.email}</a></li>
            <li><a href={`tel:${CONTACT.phone.replace(/[^\d+]/g, '')}`} className="transition hover:text-fg">{CONTACT.phone}</a></li>
            <li>{CONTACT.location}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5 py-6 text-center text-xs text-muted">
        © 2026 CineFilms. All rights reserved.
      </div>
    </footer>
  )
}
