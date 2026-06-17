/** Smooth-scroll to a section id (e.g. "#works"). */
export function scrollToId(href: string) {
  const el = document.querySelector(href)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
