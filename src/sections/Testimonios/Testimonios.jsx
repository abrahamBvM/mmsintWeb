// SEPARADOR DE TESTIMONIOS
import { useEffect, useState } from 'react'
import Separador from '../../components/Separador/Separador.jsx'
import './Testimonios.css'

const testimonios = [
  {
    id: 'muestra-1',
    nombre: 'Persona de ejemplo',
    fecha: 'Contenido de demostración',
    texto: 'Este espacio mostrará una historia real compartida por alguien de nuestra comunidad.',
  },
  {
    id: 'muestra-2',
    nombre: 'Persona de ejemplo',
    fecha: 'Contenido de demostración',
    texto: 'Cada testimonio aprobado podrá inspirar a otras personas y acercarlas a nuestra comunidad.',
  },
  {
    id: 'muestra-3',
    nombre: 'Persona de ejemplo',
    fecha: 'Contenido de demostración',
    texto: 'Aquí se leerá una experiencia personal, publicada con autorización de quien la comparte.',
  },
]

export default function Testimonios() {
  const [indiceActivo, setIndiceActivo] = useState(0)
  const [pausado, setPausado] = useState(false)

  useEffect(() => {
    if (pausado || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const intervalo = window.setInterval(() => {
      setIndiceActivo((indiceActual) => (indiceActual + 1) % testimonios.length)
    }, 6500)

    return () => window.clearInterval(intervalo)
  }, [pausado])

  function mostrarAnterior() {
    setIndiceActivo((indiceActual) => (
      indiceActual - 1 + testimonios.length
    ) % testimonios.length)
  }

  function mostrarSiguiente() {
    setIndiceActivo((indiceActual) => (indiceActual + 1) % testimonios.length)
  }

  function posicionDe(indice) {
    const distancia = (indice - indiceActivo + testimonios.length) % testimonios.length
    if (distancia === 0) return 'activo'
    if (distancia === 1) return 'siguiente'
    return 'anterior'
  }

  return (
    <Separador titulo="Testimonios" id="testimonios">
      <div
        className="testimonios__carrusel"
        onMouseEnter={() => setPausado(true)}
        onMouseLeave={() => setPausado(false)}
        onFocusCapture={() => setPausado(true)}
        onBlurCapture={(evento) => {
          if (!evento.currentTarget.contains(evento.relatedTarget)) setPausado(false)
        }}
        aria-label="Carrusel de testimonios de ejemplo"
      >
        <div className="testimonios__escenario">
          {testimonios.map((testimonio, indice) => {
            const posicion = posicionDe(indice)
            return (
              <article
                className={`testimonios__tarjeta testimonios__tarjeta--${posicion}`}
                key={testimonio.id}
                aria-hidden={posicion !== 'activo'}
                aria-current={posicion === 'activo' ? 'true' : undefined}
              >
                <span className="testimonios__etiqueta">Ejemplo</span>
                <span className="testimonios__comillas" aria-hidden="true">“</span>
                <blockquote className="testimonios__cita">{testimonio.texto}</blockquote>
                <footer className="testimonios__autor">
                  <strong>{testimonio.nombre}</strong>
                  <span>{testimonio.fecha}</span>
                </footer>
              </article>
            )
          })}
        </div>

        <div className="testimonios__controles">
          <button
            className="testimonios__flecha"
            type="button"
            onClick={mostrarAnterior}
            aria-label="Ver testimonio anterior"
          >
            <span aria-hidden="true">‹</span>
          </button>
          <div className="testimonios__puntos" aria-label="Elegir testimonio">
            {testimonios.map((testimonio, indice) => (
              <button
                className={`testimonios__punto${indice === indiceActivo ? ' testimonios__punto--activo' : ''}`}
                type="button"
                key={testimonio.id}
                onClick={() => setIndiceActivo(indice)}
                aria-label={`Ver testimonio ${indice + 1}`}
                aria-current={indice === indiceActivo ? 'true' : undefined}
              />
            ))}
          </div>
          <button
            className="testimonios__flecha"
            type="button"
            onClick={mostrarSiguiente}
            aria-label="Ver testimonio siguiente"
          >
            <span aria-hidden="true">›</span>
          </button>
        </div>
      </div>

      <div className="testimonios__accion">
        <button className="boton boton--dorado" type="button" disabled>
          Cuenta tu testimonio
        </button>
        <p>Próximamente podrás compartir tu historia.</p>
      </div>
    </Separador>
  )
}
