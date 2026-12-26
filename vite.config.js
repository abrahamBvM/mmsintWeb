import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// La página se publica en dos lugares:
// - GitHub Pages (vista de prueba): se compila en GitHub Actions,
//   usa base '/mmsintWeb/' y rutas con # (/#/cems).
// - Hosting propio (www.mmsint.cl): se compila en el PC con "npm run build",
//   usa base '/' y rutas normales (/cems), que Google sí puede indexar.
const enGitHubPages = process.env.GITHUB_ACTIONS === 'true'

export default defineConfig({
  plugins: [react()],
  base: enGitHubPages ? '/mmsintWeb/' : '/',
  define: {
    // main.jsx lo usa para elegir el tipo de rutas
    'import.meta.env.VITE_GITHUB_PAGES': JSON.stringify(enGitHubPages),
  },
})