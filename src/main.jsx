// Punto de entrada: aquí React "se monta" dentro del <div id="root"> de index.html.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App.jsx'
import './styles/variables.css'
import './styles/global.css'

// Usamos HashRouter (las rutas quedan como /#/historia) porque GitHub Pages
// no sabe manejar rutas como /historia y mostraría un error 404 al recargar.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
)
