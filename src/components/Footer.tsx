import { Clapperboard, ArrowRight } from 'lucide-react'
import { FOOTER, CONTACT, BRAND } from '../data/site'
import { SocialIcons } from './ui/SocialIcons'
import { scrollToId } from '../lib/scroll'

export function Footer() {
  return (
    <footer className="bg-ink-800 text-white/70">
      <div className="section grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div className="lg:col-span-1">
          <div className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-md bg-gold text-ink">
              <Clapperboard className="h-5 w-5" />
            </span>
            <span className="font-display text-2xl font-semibold uppercase tracking-wide text-white">
              {BRAND.name}
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">{FOOTER.about}</p>
          <SocialIcons className="mt-6" tone="light" />
        </div>

        {/* Services */}
        <div>
          <h4 className="mb-5 font-display text-xl font-semibold uppercase tracking-wide text-white">Services</h4>
          <ul className="space-y-2.5">
            {FOOTER.services.map((s) => (
              <li key={s}>
                <button onClick={() => scrollToId('#services')} className="cursor-pointer text-sm transition hover:text-gold">
                  {s}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4 className="mb-5 font-display text-xl font-semibold uppercase tracking-wide text-white">Company</h4>
          <ul className="space-y-2.5">
            {FOOTER.company.map((c) => (
              <li key={c.href}>
                <button onClick={() => scrollToId(c.href)} className="cursor-pointer text-sm transition hover:text-gold">
                  {c.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="mb-5 font-display text-xl font-semibold uppercase tracking-wide text-white">Get in touch</h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <a href={`mailto:${CONTACT.email}`} className="transition hover:text-gold">
                {CONTACT.email}
              </a>
            </li>
            <li>
              <a href={`tel:${CONTACT.phone.replace(/[^\d+]/g, '')}`} className="transition hover:text-gold">
                {CONTACT.phone}
              </a>
            </li>
            <li>{CONTACT.location}</li>
          </ul>
          <button
            onClick={() => scrollToId('#contact')}
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wide text-gold transition hover:text-gold-soft"
          >
            Start a project <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-xs text-white/50">
        © 2026 {BRAND.name}. All rights reserved.
      </div>
    </footer>
  )
}
