import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// "base" debe ser el nombre del repositorio para que funcione en GitHub Pages
// (la página queda en https://USUARIO.github.io/mmsintWeb/).
// Si algún día usan un dominio propio (ej: www.mmsi.cl), cámbienlo a '/'.
export default defineConfig({
  plugins: [react()],
  base: '/mmsintWeb/',
})
