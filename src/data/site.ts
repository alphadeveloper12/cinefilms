import {
  Clapperboard,
  MonitorPlay,
  Layers,
  Megaphone,
  Sparkles,
  Wand2,
  Send,
  Compass,
  Scissors,
  MessageSquareReply,
  PackageCheck,
  Zap,
  Eye,
  Gem,
  Users,
  type LucideIcon,
} from 'lucide-react'

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Works', href: '#works' },
  { label: 'Process', href: '#process' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]

export const STATS = [
  { value: 500, suffix: '+', label: 'Videos Edited' },
  { value: 50, suffix: 'M+', label: 'Views Generated' },
  { value: 40, suffix: '+', label: 'Brands Served' },
  { value: 0, display: '24–72h', label: 'Turnaround' },
]

export type Service = { title: string; desc: string; icon: LucideIcon }
export const SERVICES: Service[] = [
  {
    title: 'Short-Form Reels',
    desc: 'TikTok, Instagram Reels, YouTube Shorts, hooks, captions, pacing, sound design, and retention-focused edits.',
    icon: Zap,
  },
  {
    title: 'YouTube Editing',
    desc: 'Long-form editing, storytelling structure, jump cuts, B-roll, motion graphics, thumbnail support, and audience retention.',
    icon: MonitorPlay,
  },
  {
    title: 'Agency White-Label Editing',
    desc: 'Reliable editing support for marketing agencies, creators, and production houses under your brand.',
    icon: Layers,
  },
  {
    title: 'Commercial Video Editing',
    desc: 'Premium brand ads, corporate films, product promos, and campaign-ready creative assets.',
    icon: Megaphone,
  },
  {
    title: 'Event Highlights',
    desc: 'Cinematic wedding films, corporate events, launch videos, conferences, and recap edits.',
    icon: Clapperboard,
  },
  {
    title: 'Motion Graphics & VFX',
    desc: 'Animated titles, clean lower thirds, transitions, visual effects, and branded graphic systems.',
    icon: Wand2,
  },
]

export type Work = { title: string; desc: string; category: string; hue: [number, number]; image?: string }
export const WORKS: Work[] = [
  { title: 'Luxury Brand Commercial', desc: 'High-end campaign edit with cinematic pacing.', category: 'Commercial', hue: [268, 290], image: '/works/commercial.webp' },
  { title: 'Viral Reel Campaign', desc: 'Short-form social content built for attention.', category: 'Short-Form', hue: [300, 260], image: '/works/reel.webp' },
  { title: 'YouTube Documentary', desc: 'Story-driven long-form edit with emotional structure.', category: 'YouTube', hue: [255, 285], image: '/works/documentary.webp' },
  { title: 'Wedding Highlight Film', desc: 'Cinematic memory film with premium color grading.', category: 'Event', hue: [315, 270], image: '/works/wedding.webp' },
  { title: 'Corporate Promo', desc: 'Professional business overview for digital campaigns.', category: 'Brand', hue: [248, 278], image: '/works/corporate.webp' },
  { title: 'Music Video Edit', desc: 'Creative rhythm-based edit with visual effects.', category: 'Music', hue: [290, 250], image: '/works/music.webp' },
]

export type Step = { title: string; desc: string; icon: LucideIcon }
export const PROCESS: Step[] = [
  { title: 'Send Footage', desc: 'Upload your raw footage, brief, references, brand guidelines, and target platform.', icon: Send },
  { title: 'Creative Direction', desc: 'We define pacing, hook, structure, style, sound, graphics, and delivery format.', icon: Compass },
  { title: 'Edit & Enhance', desc: 'Our team handles editing, color, audio, motion graphics, captions, and review versions.', icon: Scissors },
  { title: 'Review & Revise', desc: 'You review, request changes, and we refine until the video is ready.', icon: MessageSquareReply },
  { title: 'Final Delivery', desc: 'Receive polished exports optimized for YouTube, TikTok, Instagram, ads, or events.', icon: PackageCheck },
]

export type Benefit = { title: string; desc: string; icon: LucideIcon }
export const BENEFITS: Benefit[] = [
  { title: 'Fast Turnaround', desc: 'Built for teams that need consistent video output without delays.', icon: Zap },
  { title: 'Retention-First Editing', desc: 'Every cut, caption, sound, and transition is designed to keep viewers watching.', icon: Eye },
  { title: 'Premium Visual Quality', desc: 'Cinematic color, clean audio, smooth motion, and polished storytelling.', icon: Gem },
  { title: 'Scalable Creative Team', desc: 'A reliable editing partner for ongoing content production and agency workload.', icon: Users },
]

export type Testimonial = { quote: string; name: string; role: string; avatar: string }
export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'CineFilms transformed our raw footage into premium videos that looked like a national campaign. The edits were fast, clean, and highly creative.',
    name: 'Mike Johnson',
    role: 'Marketing Agency Owner',
    avatar: '/people/mike.webp',
  },
  {
    quote:
      'Our retention improved immediately after switching to CineFilms. Their pacing, captions, and hooks are exactly what short-form content needs.',
    name: 'Sarah Mitchell',
    role: 'Content Creator',
    avatar: '/people/sarah.webp',
  },
  {
    quote:
      'They understood our brand style quickly and delivered polished event highlights that impressed our entire team.',
    name: 'David Chen',
    role: 'Corporate Client',
    avatar: '/people/david.webp',
  },
]

export const PROJECT_TYPES = [
  'Short-Form Reels',
  'YouTube Editing',
  'Commercial Video',
  'Event Highlight',
  'Motion Graphics / VFX',
  'Agency White-Label Editing',
]

export const BUDGETS = ['Under $500', '$500 - $1,500', '$1,500 - $5,000', '$5,000+']

export const CONTACT = {
  email: 'hello@cinefilms.studio',
  phone: '+92 (321) 5164574',
  location: 'Islamabad, Pakistan',
  availability: 'Available for international projects',
}

export const FOOTER = {
  services: ['Short-Form Editing', 'YouTube Editing', 'Commercial Videos', 'Event Highlights', 'Motion Graphics'],
  company: [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'Works', href: '#works' },
    { label: 'Process', href: '#process' },
    { label: 'Contact', href: '#contact' },
  ],
}

export { Sparkles }
