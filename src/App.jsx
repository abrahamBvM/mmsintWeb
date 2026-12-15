// Aquí se define qué página se muestra según la dirección (ruta).
// Para agregar una página nueva: créala en src/pages/, impórtala aquí y agrega su <Route>.
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout/Layout.jsx'

import Inicio from './pages/Inicio.jsx'
import Historia from './pages/Historia.jsx'
import Credo from './pages/Credo.jsx'
import Templos from './pages/Templos.jsx'
import Pastorado from './pages/Pastorado.jsx'
import Departamentos from './pages/Departamentos.jsx'
import Departamento from './pages/Departamento.jsx'
import Cems from './pages/Cems.jsx'
import Canal from './pages/Canal.jsx'
import Actividades from './pages/Actividades.jsx'
import NoEncontrada from './pages/NoEncontrada.jsx'

export default function App() {
  return (
    <Routes>
      {/* Layout pone el Header y el Footer alrededor de todas las páginas */}
      <Route element={<Layout />}>
        <Route path="/" element={<Inicio />} />

        {/* Conócenos → ¿Quiénes somos? */}
        <Route path="historia" element={<Historia />} />
        <Route path="credo" element={<Credo />} />
        <Route path="templos" element={<Templos />} />
        <Route path="pastorado" element={<Pastorado />} />

        {/* Conócenos → ¿Qué hacemos? */}
        <Route path="departamentos" element={<Departamentos />} />
        <Route path="departamentos/:slug" element={<Departamento />} />
        <Route path="cems" element={<Cems />} />
        <Route path="canal" element={<Canal />} />

        <Route path="actividades" element={<Actividades />} />

        {/* Cualquier otra dirección */}
        <Route path="*" element={<NoEncontrada />} />
      </Route>
    </Routes>
  )
}
