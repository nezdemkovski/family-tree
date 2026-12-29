import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // relative paths: the build works at a domain root and in a subfolder
  base: './',
  // one page per language
  build: { rolldownOptions: { input: { ru: 'index.html', en: 'en/index.html' } } },
  plugins: [react(), tailwindcss()],
})
