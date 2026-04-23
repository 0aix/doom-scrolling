import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  server: {
    host: '0.0.0.0', // Listen on all addresses
    port: 5173       // Default Vite port
  },
  plugins: [react()],
  // Set base to your repository name: '/<REPO>/'
  base: '/doom-scrolling/', 
})
