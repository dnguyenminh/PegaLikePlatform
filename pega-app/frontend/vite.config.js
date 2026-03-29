import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  test: {
    environment: 'node',
    include: ['src/**/*.test.{js,ts}'],
  },
  plugins: [react()],
  define: {
    __BUILD_HASH__: JSON.stringify(Date.now().toString(36)),
  },
  build: {
    outDir: '../src/main/resources/static/ui',
    emptyOutDir: true,
  },
  server: {
    port: 5173,
    proxy: {
      '/api': { target: 'http://localhost:8080', changeOrigin: true },
      '/ui/modules': { target: 'http://localhost:8080', changeOrigin: true },
    },
  },
})
