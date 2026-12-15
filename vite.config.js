import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

export default defineConfig({
  base: '/philosophia/',
  plugins: [react()],
  build: { rollupOptions: { input: { main: fileURLToPath(new URL('./index.html',import.meta.url)), brujula: fileURLToPath(new URL('./brujula.html',import.meta.url)), question: fileURLToPath(new URL('./p.html',import.meta.url)) } } },
})
