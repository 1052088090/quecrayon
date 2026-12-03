import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  base: './',
  plugins: [vue()],
  server: {
    watch: {
      ignored: ['**/singing-vc/**', '**/qingque-kitchen/**', '**/dist/**', '**/dist-docs/**']
    }
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@quecrayon': fileURLToPath(new URL('./src/lib', import.meta.url))
    }
  }
})
