import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base './' + HashRouter = the same build works on GitHub Pages (/bishwas/) and Vercel (/).
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
