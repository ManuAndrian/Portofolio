import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: "/Portofolio/",   // exactement le nom de ton repo
  plugins: [react()],
})