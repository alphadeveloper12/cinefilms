import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// base is the GitHub Pages project subpath; override with BASE_PATH if needed.
export default defineConfig({
  base: process.env.BASE_PATH || '/cinefilms/',
  plugins: [react()],
})
