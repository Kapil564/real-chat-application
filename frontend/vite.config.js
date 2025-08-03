import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import daisyui from "daisyui"

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), daisyui],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          // Vendor chunk for third-party libraries
          vendor: ['react', 'react-dom', 'react-router-dom'],
          // UI libraries chunk
          ui: ['react-hot-toast', 'daisyui'],
          // State management chunk
          state: ['zustand'],
          // HTTP client chunk
          http: ['axios']
        }
      }
    },
    // Enable source maps for debugging
    sourcemap: true,
    // Optimize chunk size
    chunkSizeWarningLimit: 1000
  },
  // Optimize dependencies
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom', 'zustand', 'axios']
  }
})
