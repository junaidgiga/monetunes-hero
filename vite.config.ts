import { fileURLToPath, URL } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  build: {
    // Small assets (society logos, the mark) are inlined; anything larger stays a hashed file.
    assetsInlineLimit: 4096,
    rollupOptions: {
      output: {
        // Keep Framer Motion in its own long-cached chunk so copy changes don't bust it.
        manualChunks: { motion: ['framer-motion'], react: ['react', 'react-dom'] },
      },
    },
  },
})
