// =========================================================
// CARRUSEL DE BANNERS (estilo "pila")
// En escritorio los banners que vienen se asoman detrás del actual,
// apilados como cartas. En celular se ve solo el actual.
// Tiene flechas, contador, cambio automático y deslizamiento con el dedo.
//
// Props:
//   banners:  [{ id, imagen, alt, enlace, textoBoton }]
//   insignia: (opcional) algo que se muestra aparte del banner
//             (ej: próximo culto). En escritorio los botones cuelgan de la
//             esquina del banner; en celular van debajo.
// =========================================================
import { useEffect, useRef, useState } from 'react'
import { FaArrowLeft, FaArrowRight, FaExternalLinkAlt } from 'react-icons/fa'
import './Carrusel.css'

const SEGUNDOS_POR_BANNER = 4
const dosDigitos = (n) => String(n).padStart(2, '0')

export default function Carrusel({ banners = [], insignia = null }) {
  const [actual, setActual] = useState(0)
  const [pausado, setPausado] = useState(false)
  const inicioToque = useRef(null)
  const total = banners.length

  const ir = (i) => setActual((i + total) % total)
  const siguiente = () => ir(actual + 1)
  const anterior = () => ir(actual - 1)

  // Cambio automático (se pausa con el mouse encima o si la persona
  // tiene desactivadas las animaciones)
  useEffect(() => {
    const sinAnimacion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (total < 2 || pausado || sinAnimacion) return
    const timer = setTimeout(() => setActual((a) => (a + 1) % total), SEGUNDOS_POR_BANNER * 1000)
    return () => clearTimeout(timer)
  }, [actual, pausado, total])

  // Deslizar con el dedo
  const alTocar = (e) => { inicioToque.current = e.touches[0].clientX }
  const alSoltar = (e) => {
    if (inicioToque.current === null) return
    const distancia = e.changedTouches[0].clientX - inicioToque.current
    if (distancia > 50) anterior()
    if (distancia < -50) siguiente()
    inicioToque.current = null
  }

  if (total === 0) return insignia
  const banner = banners[actual]

  // Lugar de cada banner en la pila: 0 = adelante, 1 y 2 = detrás,
  // 'salida' = el que se acaba de ir, 'oculto' = el resto
  const lugar = (i) => {
    const p = (i - actual + total) % total
    if (p <= 2 && !(total > 3 && p === total - 1)) return String(p)
    return p === total - 1 ? 'salida' : 'oculto'
  }

  return (
    <div
      className={`carrusel ${total > 1 ? 'carrusel--varios' : ''} ${insignia ? 'carrusel--con-insignia' : ''}`}
      role="region"
      aria-roledescription="carrusel"
      aria-label="Eventos y actividades"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
      onFocus={() => setPausado(true)}
      onBlur={() => setPausado(false)}
    >
      {/* Escena: banners + botones (en escritorio los botones cuelgan de la esquina) */}
      <div className="carrusel__escena">
        <div className="carrusel__pila" onTouchStart={alTocar} onTouchEnd={alSoltar}>
          {banners.map((b, i) => {
            const adelante = i === actual
            // El fondo es la misma imagen difuminada: así un banner de cualquier
            // tamaño (cuadrado, vertical, panorámico) rellena el marco sin bordes vacíos
            const imagen = b.imagen ? (
              <>
                <img className="carrusel__fondo" src={b.imagen} alt="" aria-hidden="true" loading="lazy" />
                <img className="carrusel__imagen" src={b.imagen} alt={adelante ? b.alt : ''} loading={i === 0 ? 'eager' : 'lazy'} />
              </>
            ) : (
              <span className="carrusel__pendiente">Banner pendiente</span>
            )
            return (
              <div
                key={b.id}
                className="carrusel__banner"
                data-lugar={lugar(i)}
                aria-hidden={!adelante}
                onClick={!adelante ? () => ir(i) : undefined}
              >
                {b.enlace && adelante ? (
                  <a href={b.enlace} target="_blank" rel="noopener noreferrer">
                    {imagen}
                  </a>
                ) : (
                  imagen
                )}
              </div>
            )
          })}
        </div>

        <div className="carrusel__barra">
          {banner.enlace && (
            <a className="carrusel__inscribirse" href={banner.enlace} target="_blank" rel="noopener noreferrer">
              {banner.textoBoton || 'Inscríbete'} <FaExternalLinkAlt aria-hidden="true" />
            </a>
          )}

          {total > 1 && (
            <div className="carrusel__controles">
              <span className="carrusel__contador" aria-live="polite">
                <strong>{dosDigitos(actual + 1)}</strong> / {dosDigitos(total)}
              </span>
              <button type="button" className="carrusel__flecha" onClick={anterior} aria-label="Banner anterior">
                <FaArrowLeft />
              </button>
              <button type="button" className="carrusel__flecha" onClick={siguiente} aria-label="Banner siguiente">
                <FaArrowRight />
              </button>
            </div>
          )}
        </div>
      </div>

      {insignia && <div className="carrusel__insignia">{insignia}</div>}
    </div>
  )
}