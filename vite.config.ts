import { defineConfig } from 'vite'

export default defineConfig({
  base: process.env.GITHUB_PAGES === 'true' ? '/presentaciondiapo/' : '/',
  server: {
    port: 5174,
    strictPort: false,
    proxy: {
      '/api': 'http://127.0.0.1:5080',
    },
  },
  preview: {
    port: 4174,
  },
})
