import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// GitHub Pages project site: https://gamalelllithy.github.io/wirtshaus-lehner/
export default defineConfig({
  base: '/wirtshaus-lehner/',
  plugins: [react()],
  build: {
    outDir: 'docs',
    emptyOutDir: true,
  },
})
