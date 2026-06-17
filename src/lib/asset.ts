/**
 * Resolve a public asset path against Vite's base URL so images work both at
 * the domain root (dev) and under a GitHub Pages subpath (e.g. /cinefilms/).
 */
export const asset = (p: string) => import.meta.env.BASE_URL + p.replace(/^\//, '')
