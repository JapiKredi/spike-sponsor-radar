/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Base path: defaults to "/" (correct for the Node server and most hosts).
// The GitHub Pages workflow sets VITE_BASE=/spike-sponsor-radar/ at build time.
// In dev, the /api calls are proxied to the Express backend on port 8787.
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'http://localhost:8787',
    },
  },
  test: {
    environment: 'node',
  },
})
