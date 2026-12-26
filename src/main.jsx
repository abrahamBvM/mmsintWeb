// Punto de entrada: aquí React "se monta" dentro del <div id="root"> de index.html.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, HashRouter } from 'react-router-dom'
import App from './App.jsx'
import './styles/variables.css'
import './styles/global.css'

// Tipo de rutas según dónde se publique (ver vite.config.js):
// - www.mmsint.cl → BrowserRouter: rutas normales (/historia). El archivo
//   public/.htaccess hace que el hosting cargue la página en cualquier ruta.
// - GitHub Pages → HashRouter: rutas con # (/#/historia), porque GitHub Pages
//   no sabe manejar /historia y mostraría un error 404 al recargar.
const Router = import.meta.env.VITE_GITHUB_PAGES ? HashRouter : BrowserRouter

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <App />
    </Router>
  </StrictMode>,
)

const pantallaCarga = document.getElementById('carga')
if (pantallaCarga) {
  requestAnimationFrame(() => pantallaCarga.classList.add('carga--fuera'))
  setTimeout(() => pantallaCarga.remove(), 600)
}