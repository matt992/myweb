import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base 必須為專案子路徑，GitHub Pages 網址為 https://matt992.github.io/myweb/
export default defineConfig({
  base: '/myweb/',
  plugins: [react(), tailwindcss()],
})
