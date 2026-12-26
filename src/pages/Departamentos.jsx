// Lista de todos los departamentos. Las tarjetas se generan solas desde src/data/departamentos.js
import PaginaBase from '../components/PaginaBase/PaginaBase.jsx'
import Tarjeta from '../components/Tarjeta/Tarjeta.jsx'
import { departamentos } from '../data/departamentos.js'

export default function Departamentos() {
  return (
    <PaginaBase
      etiqueta="Conócenos · ¿Qué hacemos?"
      titulo="Departamentos"
      descripcion="Jóvenes, Mujeres, Niños, Danza, Protocolo y más: conoce los ministerios de nuestra iglesia."
      bajada="Conoce los ministerios de nuestra iglesia."
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1.5rem',
        }}
      >
        {departamentos.map((d) => (
          <Tarjeta
            key={d.slug}
            titulo={d.nombre}
            texto={d.resumen}
            imagen={d.foto}
            to={`/departamentos/${d.slug}`}
            textoBoton="Conocer más"
          />
        ))}
      </div>
    </PaginaBase>
  )
}
