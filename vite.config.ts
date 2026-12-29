import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // relative paths: the build works at a domain root and in a subfolder
  base: './',
  plugins: [react(), tailwindcss()],
})
