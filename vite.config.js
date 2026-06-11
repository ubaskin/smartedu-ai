import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' => works on GitHub Pages project sites (ubaskin.github.io/smartedu-ai/)
export default defineConfig({
  plugins: [react()],
  base: './',
})
