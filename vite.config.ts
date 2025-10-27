// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/kickstarter-research/',   // 👈 must match your repo name exactly
  plugins: [react()],
})
