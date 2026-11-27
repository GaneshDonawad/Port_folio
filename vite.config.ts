import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  optimizeDeps: {
    include: ['react', 'react-dom/client', 'react-router', 'gsap', 'gsap/ScrollTrigger', 'lucide-react', 'three', '@react-three/fiber', '@react-three/drei'],
  },
})
