import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // relative paths: the build works at a domain root and in a subfolder
  base: './',
  // a page for each tree in each language
  build: {
    rolldownOptions: {
      input: {
        nezdemkovski: 'index.html',
        'nezdemkovski-en': 'en/index.html',
        shipko: 'shipko/index.html',
        'shipko-en': 'en/shipko/index.html',
      },
    },
  },
  plugins: [react(), tailwindcss()],
})
