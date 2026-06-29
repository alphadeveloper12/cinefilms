import {
  Clapperboard,
  MonitorPlay,
  Layers,
  Megaphone,
  Wand2,
  Film,
  Camera,
  Palette,
  Heart,
  Globe2,
  ShieldCheck,
  Lightbulb,
  type LucideIcon,
} from 'lucide-react'

export const BRAND = {
  name: 'CineFilms',
  tagline: 'Your Creative Video Partners',
  hours: 'Mon – Fri, 9am – 7pm',
}

export const HERO = {
  pretitle: 'welcome to CineFilms',
  title: 'Your Creative Video Partners',
  lead: 'A creative video studio crafting films, motion graphics, and brand stories that hold attention and move people to act.',
}

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Team', href: '#team' },
  { label: 'Contact', href: '#contact' },
]

export type Social = { label: string; href: string; icon: string }
export const SOCIALS: Social[] = [
  { label: 'Twitter', href: '#', icon: 'twitter' },
  { label: 'Facebook', href: '#', icon: 'facebook' },
  { label: 'YouTube', href: '#', icon: 'youtube' },
  { label: 'Vimeo', href: '#', icon: 'vimeo' },
  { label: 'LinkedIn', href: '#', icon: 'linkedin' },
]

export const ABOUT = {
  heading: 'Idea development, the craft of the edit, and the joy of storytelling',
  lead: "We are a team of editors, cinematographers, and designers who believe every brand carries a story worth telling well. From the first frame to the final export, we obsess over pacing, rhythm, and emotion.",
  body: "CineFilms began as a small editing room and grew into a full creative studio serving creators, agencies, and brands around the world. We bring diverse perspectives to every project — and a shared belief that great video moves people to act.",
  signature: "Let's tell your story together",
}

export type Service = { title: string; desc: string; icon: LucideIcon; image: string }
export const SERVICES: Service[] = [
  {
    title: 'Video Production',
    desc: 'End-to-end production and editing — commercials, brand films, and campaign-ready creative.',
    icon: Film,
    image: '/services/commercial.webp',
  },
  {
    title: 'Animation & Motion',
    desc: 'Animated titles, lower thirds, transitions, and branded motion-graphic systems.',
    icon: Wand2,
    image: '/services/motion.webp',
  },
  {
    title: 'Photography',
    desc: 'On-set stills, product shoots, and editorial imagery to support your visual story.',
    icon: Camera,
    image: '/services/youtube.webp',
  },
  {
    title: 'Design & Print',
    desc: 'Thumbnails, key art, decks, and print collateral that match your on-screen brand.',
    icon: Palette,
    image: '/services/whitelabel.webp',
  },
  {
    title: 'Event Coverage',
    desc: 'Cinematic highlight films for conferences, launches, weddings, and live events.',
    icon: Clapperboard,
    image: '/services/events.webp',
  },
]

export const SHOWCASE = {
  eyebrow: 'Experience CineFilms',
  heading: 'Exploring stories worth watching',
  desc: 'A reel of recent edits across short-form, long-form, and brand campaigns — built to hold attention from the first frame.',
  poster: '/hero.webp',
  cta: 'Discover more',
}

export const STORY = {
  eyebrow: 'Our Philosophy',
  heading: 'The smartest route to your story',
  body: [
    'Humans have told stories around fires, on stages, and across screens for thousands of years. The medium changes; the craft of holding an audience does not.',
    'We map the shortest, sharpest path from your raw footage to a finished piece that lands — choosing the right cut, the right sound, and the right moment to let the story breathe.',
  ],
  points: ['Story-first editing', 'Cinematic color & sound', 'Delivered on schedule'],
  image: '/works/documentary.webp',
}

export const STATS = [
  { value: 500, suffix: '+', label: 'Videos Edited' },
  { value: 120, suffix: '+', label: 'Design & Print' },
  { value: 80, suffix: '+', label: 'Photo Shoots' },
  { value: 60, suffix: '+', label: 'Motion Projects' },
]

export type Value = { title: string; desc: string; icon: LucideIcon }
export const VALUES: Value[] = [
  {
    title: 'Story With Purpose',
    desc: 'Video that informs, moves, and earns attention — never noise for its own sake.',
    icon: Lightbulb,
  },
  {
    title: 'Craft Over Shortcuts',
    desc: 'Cinematic color, clean audio, and considered pacing on every single frame.',
    icon: Heart,
  },
  {
    title: 'Creative For Everyone',
    desc: 'Inclusive storytelling that represents real people and real perspectives.',
    icon: Globe2,
  },
  {
    title: 'Reliable Partnership',
    desc: 'Clear timelines, honest communication, and work delivered when we say it will be.',
    icon: ShieldCheck,
  },
]

export type Member = { name: string; role: string; avatar: string }
export const TEAM: Member[] = [
  { name: 'Aria Khan', role: 'Creative Director', avatar: '/people/sarah.webp' },
  { name: 'Daniel Reyes', role: 'Lead Editor', avatar: '/people/mike.webp' },
  { name: 'Omar Faruk', role: 'Cinematographer', avatar: '/people/david.webp' },
  { name: 'Lena Cole', role: 'Motion Designer', avatar: '/people/sarah.webp' },
  { name: 'Marcus Hale', role: 'Colorist', avatar: '/people/mike.webp' },
  { name: 'Priya Nair', role: 'Producer', avatar: '/people/david.webp' },
]

export const CTA = {
  heading: 'Bring your ideas to life. Create what you imagine.',
  sub: "Tell us what you're building and we'll shape it into something worth watching.",
  button: "Let's hear your story",
}

export const CONTACT = {
  email: 'hello@cinefilms.studio',
  phone: '+92 (321) 5164574',
  location: 'Islamabad, Pakistan',
  availability: 'Available for international projects',
}

export const PROJECT_TYPES = [
  'Video Production',
  'Animation & Motion',
  'Photography',
  'Design & Print',
  'Event Coverage',
]

export const BUDGETS = ['Under $500', '$500 - $1,500', '$1,500 - $5,000', '$5,000+']

export const FOOTER = {
  about:
    'CineFilms is a creative video studio crafting films, motion graphics, and brand stories that move people.',
  services: ['Video Production', 'Animation & Motion', 'Photography', 'Design & Print', 'Event Coverage'],
  company: NAV_LINKS,
}

export { MonitorPlay, Layers, Megaphone }
