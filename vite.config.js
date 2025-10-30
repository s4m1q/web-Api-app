import { defineConfig } from 'vite'
import { resolve } from 'path'

const root = resolve(__dirname, './src')
const outDir = resolve(__dirname, 'dist')


export default defineConfig({
     base: '/web-Api-app/',
     root: root,
     build: {
            outDir: outDir,
            rollupOptions: {
                input: {
                    main: resolve(root, 'index.html'),
                    currency: resolve(root, 'currency.html'),
                    waifu: resolve(root, 'waifu.html'),
                    anime: resolve(root, 'anime.html'),
                }
            }
        }
    
})