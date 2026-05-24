import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,        // 🔥 important (expose to network)
    port: 5176,
    strictPort: true
  }
})