import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// Dev serves at root ('/'); the production build uses the GitHub Pages
// project subpath so assets resolve under /cinefilms/.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? process.env.BASE_PATH || '/cinefilms/' : '/',
  plugins: [react()],
}))
