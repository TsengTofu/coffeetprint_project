import { defineConfig } from 'vite';
import { fileURLToPath, URL } from 'node:url';
import vue from '@vitejs/plugin-vue';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [
    vue(),
    tailwindcss(),
  ],
  base: './',
  server: {
    host: 'localhost',
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/swiper')) return 'vendor-swiper';
          if (id.includes('node_modules/@ckeditor')) return 'vendor-ckeditor';
          if (id.includes('node_modules/gsap')) return 'vendor-gsap';
          if (
            id.includes('node_modules/vue') ||
            id.includes('node_modules/vue-router') ||
            id.includes('node_modules/axios') ||
            id.includes('node_modules/vue-axios')
          ) return 'vendor-core';
          if (id.includes('/src/views/Admin') || id.includes('/src/components/Admin')) {
            return 'chunk-admin';
          }
          if (id.includes('/src/views/Front') || id.includes('/src/components/Front')) {
            return 'chunk-front';
          }
        },
      },
    },
  },
});
