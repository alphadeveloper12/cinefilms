import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Mail, Phone, MapPin, Globe, Check, Loader2 } from 'lucide-react'
import { AnimatedSection, fadeUp } from './ui/AnimatedSection'
import { SectionHeader } from './ui/SectionHeader'
import { Button } from './ui/Button'
import { PROJECT_TYPES, BUDGETS, CONTACT } from '../data/site'

type Status = 'idle' | 'loading' | 'success'

const initial = { name: '', email: '', company: '', type: '', budget: '', details: '' }

export function Contact() {
  const [form, setForm] = useState(initial)
  const [status, setStatus] = useState<Status>('idle')

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('loading')
    // frontend-only: simulate send
    console.info('[CineFilms] project brief:', form)
    await new Promise((r) => setTimeout(r, 1200))
    setStatus('success')
    setForm(initial)
    setTimeout(() => setStatus('idle'), 4000)
  }

  return (
    <AnimatedSection id="contact" className="section scroll-mt-24 py-24 sm:py-32">
      <SectionHeader
        eyebrow="Contact"
        title={<>Start Your Project</>}
        subtitle="Tell us what you need edited. We’ll get back with the best workflow, timeline, and pricing."
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        {/* Form */}
        <motion.form
          variants={fadeUp}
          onSubmit={onSubmit}
          className="glass-strong rounded-3xl p-6 sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Input id="name" label="Full Name" value={form.name} onChange={set('name')} required />
            <Input id="email" label="Email Address" type="email" value={form.email} onChange={set('email')} required />
            <Input id="company" label="Company / Brand" value={form.company} onChange={set('company')} />
            <Select id="type" label="Project Type" value={form.type} onChange={set('type')} options={PROJECT_TYPES} required />
          </div>
          <div className="mt-5">
            <Select id="budget" label="Budget Range" value={form.budget} onChange={set('budget')} options={BUDGETS} required />
          </div>
          <div className="mt-5">
            <label htmlFor="details" className="mb-1.5 block text-sm font-medium text-fg/80">Project Details</label>
            <textarea
              id="details"
              rows={4}
              value={form.details}
              onChange={set('details')}
              required
              placeholder="Tell us about your footage, goals, platforms, and timeline…"
              className="w-full rounded-xl border border-pur/20 bg-ink-800/60 px-4 py-3 text-fg placeholder-muted/50 outline-none transition focus:border-pur-neon focus:shadow-glow-sm"
            />
          </div>

          <div className="mt-7">
            <Button type="submit" full className="!py-4">
              <AnimatePresence mode="wait" initial={false}>
                {status === 'loading' ? (
                  <motion.span key="l" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin" /> Sending…
                  </motion.span>
                ) : status === 'success' ? (
                  <motion.span key="s" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="flex items-center gap-2">
                    <Check className="h-4 w-4" /> Brief Sent
                  </motion.span>
                ) : (
                  <motion.span key="i" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    Send Project Brief
                  </motion.span>
                )}
              </AnimatePresence>
            </Button>
          </div>
        </motion.form>

        {/* Info card */}
        <motion.div variants={fadeUp} className="glass rounded-3xl p-8">
          <h3 className="font-display text-xl font-semibold">Let’s build something cinematic.</h3>
          <p className="mt-2 text-sm text-muted">Reach out directly — we reply within one business day.</p>
          <ul className="mt-7 space-y-5">
            <InfoRow icon={<Mail className="h-5 w-5" />} label="Email" value={CONTACT.email} href={`mailto:${CONTACT.email}`} />
            <InfoRow icon={<Phone className="h-5 w-5" />} label="Phone" value={CONTACT.phone} href={`tel:${CONTACT.phone.replace(/[^\d+]/g, '')}`} />
            <InfoRow icon={<MapPin className="h-5 w-5" />} label="Location" value={CONTACT.location} />
            <InfoRow icon={<Globe className="h-5 w-5" />} label="Availability" value={CONTACT.availability} />
          </ul>
        </motion.div>
      </div>
    </AnimatedSection>
  )
}

function Input({
  id,
  label,
  value,
  onChange,
  type = 'text',
  required,
}: {
  id: string
  label: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  type?: string
  required?: boolean
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-fg/80">{label}</label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full rounded-xl border border-pur/20 bg-ink-800/60 px-4 py-3 text-fg placeholder-muted/50 outline-none transition focus:border-pur-neon focus:shadow-glow-sm"
      />
    </div>
  )
}

function Select({
  id,
  label,
  value,
  onChange,
  options,
  required,
}: {
  id: string
  label: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void
  options: string[]
  required?: boolean
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-fg/80">{label}</label>
      <select
        id={id}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full appearance-none rounded-xl border border-pur/20 bg-ink-800/60 px-4 py-3 text-fg outline-none transition focus:border-pur-neon focus:shadow-glow-sm cursor-pointer"
      >
        <option value="" disabled>Select…</option>
        {options.map((o) => (
          <option key={o} value={o} className="bg-ink-800">{o}</option>
        ))}
      </select>
    </div>
  )
}

function InfoRow({ icon, label, value, href }: { icon: React.ReactNode; label: string; value: string; href?: string }) {
  const content = (
    <div className="flex items-start gap-3">
      <span className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-xl bg-pur/12 text-pur-neon ring-1 ring-pur/25">{icon}</span>
      <div>
        <div className="text-xs uppercase tracking-wide text-muted">{label}</div>
        <div className="text-sm font-medium text-fg">{value}</div>
      </div>
    </div>
  )
  return <li>{href ? <a href={href} className="block transition hover:text-pur-lav">{content}</a> : content}</li>
}
