import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    allowedHosts: ['deti-tqs-21.ua.pt', 'host.testcontainers.internal']
  },
  assetsInclude: ["**/*.png"]
})
