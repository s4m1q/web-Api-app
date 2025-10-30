import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'index.html'),
        currency: resolve(__dirname, 'currency.html'),
        anime: resolve(__dirname, 'anime.html'),
        waifu: resolve(__dirname, 'waifu.html')
      },
    },
  },
  base: '/web-Api-app/',
});