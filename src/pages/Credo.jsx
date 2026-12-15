// PÁGINA NUESTRO CREDO
// Los textos están en src/data/credo.js
import { FaBible, FaMountain, FaCross, FaFire, FaHeart, FaUsers, FaPrayingHands, FaDove, FaBookOpen } from 'react-icons/fa'
import PaginaBase from '../components/PaginaBase/PaginaBase.jsx'
import { credo } from '../data/credo.js'
import './Credo.css'

// Nombre del ícono (el que se escribe en credo.js) → ícono real
const iconos = {
  biblia: FaBible,
  dios: FaMountain,
  cruz: FaCross,
  espiritu: FaFire,
  corazon: FaHeart,
  iglesia: FaUsers,
  oracion: FaPrayingHands,
  paloma: FaDove,
  libro: FaBookOpen,
}

export default function Credo() {
  return (
    <PaginaBase
      etiqueta="Conócenos · Nuestra fe"
      titulo="Nuestro Credo"
      bajada={credo.bajada}
      imagen={credo.cabecera}
      envolver={false}
    >
      {/* 1. Tarjetas de creencias */}
      <section className="seccion">
        <div className="contenedor">
          <h2 className="seccion__titulo credo__titulo">Lo que creemos</h2>

          <div className="credo__grid">
            {credo.creencias.map((c) => {
              const Icono = iconos[c.icono] || FaBookOpen
              return (
                <article key={c.titulo} className="credo__tarjeta">
                  <span className="credo__icono" aria-hidden="true">
                    <Icono />
                  </span>
                  <h3 className="credo__nombre">{c.titulo}</h3>
                  <p className="credo__texto">{c.texto}</p>
                  <p className="credo__cita">{c.cita}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* 2. Más detalle: cada punto se despliega al hacer clic.
          <details> y <summary> son etiquetas de HTML que ya traen el "abrir/cerrar". */}
      {credo.detalle.length > 0 && (
        <section className="seccion credo__detalle-seccion">
          <div className="contenedor credo__detalle">
            <h2 className="seccion__titulo credo__titulo">Más detalle</h2>
            <p className="credo__ayuda">Haz clic en cada punto para leerlo completo</p>

            <div className="credo__acordeon">
              {credo.detalle.map((punto, i) => (
                <details key={i} className="credo__punto" open={i === 0}>
                  <summary>
                    <span>
                      {i + 1}. {punto.titulo}
                    </span>
                    <span className="credo__signo" aria-hidden="true" />
                  </summary>
                  <p className="credo__punto-texto">{punto.texto}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}
    </PaginaBase>
  )
}
