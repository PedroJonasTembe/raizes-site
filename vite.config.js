import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' faz o build funcionar em qualquer pasta (raiz do domínio ou subpasta no cPanel)
import { resolve } from 'path'

// Duas páginas: o site principal (/) e o cartão digital (/cartao/)
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        cartao: resolve(__dirname, 'cartao/index.html'),
      },
    },
  },
})
