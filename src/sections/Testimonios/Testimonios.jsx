// SEPARADOR DE TESTIMONIOS
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Separador from '../../components/Separador/Separador.jsx'
import {
  limitarTextoTestimonio,
  testimonios,
} from '../../data/testimonios.js'
import './Testimonios.css'

export default function Testimonios() {
  const [indiceActivo, setIndiceActivo] = useState(0)
  const [pausado, setPausado] = useState(false)
  const inicioDeslizamientoX = useRef(null)
  const escenarioRef = useRef(null)
  const cantidadTestimonios = testimonios.length
  const indiceActual = cantidadTestimonios ? indiceActivo % cantidadTestimonios : 0
  const indicesPuntos = cantidadTestimonios > 2
    ? [
      (indiceActual - 1 + cantidadTestimonios) % cantidadTestimonios,
      indiceActual,
      (indiceActual + 1) % cantidadTestimonios,
    ]
    : testimonios.map((_, indice) => indice)

  useEffect(() => {
    if (
      pausado
      || cantidadTestimonios < 2
      || window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) return

    const intervalo = window.setInterval(() => {
      setIndiceActivo((indiceActual) => (indiceActual + 1) % testimonios.length)
    }, 6500)

    return () => window.clearInterval(intervalo)
  }, [pausado, cantidadTestimonios])

  useLayoutEffect(() => {
    const escenario = escenarioRef.current
    const tarjetaActiva = escenario?.querySelector('.testimonios__tarjeta--activo')
    if (!escenario || !tarjetaActiva) return

    const vistaMovil = window.matchMedia('(max-width: 1150px)')
    const ajustarAltura = () => {
      escenario.style.height = vistaMovil.matches
        ? `${tarjetaActiva.getBoundingClientRect().height}px`
        : ''
    }
    const observador = new ResizeObserver(ajustarAltura)

    ajustarAltura()
    observador.observe(tarjetaActiva)
    vistaMovil.addEventListener('change', ajustarAltura)

    return () => {
      observador.disconnect()
      vistaMovil.removeEventListener('change', ajustarAltura)
    }
  }, [indiceActual])

  function posicionDe(indice) {
    const distancia = (indice - indiceActual + cantidadTestimonios) % cantidadTestimonios
    if (distancia === 0) return 'activo'
    if (distancia === 1) return 'siguiente'
    return 'anterior'
  }

  function iniciarDeslizamiento(evento) {
    inicioDeslizamientoX.current = evento.changedTouches[0]?.clientX ?? null
    setPausado(true)
  }

  function finalizarDeslizamiento(evento) {
    const inicioX = inicioDeslizamientoX.current
    const finX = evento.changedTouches[0]?.clientX
    inicioDeslizamientoX.current = null

    if (inicioX !== null && finX !== undefined && cantidadTestimonios > 1) {
      const desplazamientoX = finX - inicioX
      if (Math.abs(desplazamientoX) >= 40) {
        setIndiceActivo((indice) => (
          indice + (desplazamientoX < 0 ? 1 : -1) + cantidadTestimonios
        ) % cantidadTestimonios)
      }
    }

    setPausado(false)
  }

  function cancelarDeslizamiento() {
    inicioDeslizamientoX.current = null
    setPausado(false)
  }

  const testimoniosVisibles = cantidadTestimonios > 2
    ? indicesPuntos.map((indice) => ({
      testimonio: testimonios[indice],
      indice,
      posicion: posicionDe(indice),
    }))
    : testimonios.map((testimonio, indice) => ({
      testimonio,
      indice,
      posicion: posicionDe(indice),
    }))

  return (
    <Separador titulo="Testimonios" id="testimonios">
      <div
        className="testimonios__carrusel"
        onFocusCapture={(evento) => {
          if (evento.target.matches(':focus-visible')) setPausado(true)
        }}
        onBlurCapture={(evento) => {
          if (!evento.currentTarget.contains(evento.relatedTarget)) setPausado(false)
        }}
        aria-label="Carrusel de testimonios"
      >
        <div
          className="testimonios__escenario"
          ref={escenarioRef}
          onTouchStart={iniciarDeslizamiento}
          onTouchEnd={finalizarDeslizamiento}
          onTouchCancel={cancelarDeslizamiento}
        >
          {testimoniosVisibles.map(({ testimonio, posicion }) => (
            <article
              className={`testimonios__tarjeta testimonios__tarjeta--${posicion}`}
              key={testimonio.id}
              aria-hidden={posicion !== 'activo'}
              aria-current={posicion === 'activo' ? 'true' : undefined}
            >
              <span className="testimonios__comillas" aria-hidden="true">“</span>
              <blockquote className="testimonios__cita">
                {limitarTextoTestimonio(testimonio.texto)}
              </blockquote>
              <footer className="testimonios__autor">
                <strong>{testimonio.nombre}</strong>
                <span>{testimonio.fecha}</span>
              </footer>
            </article>
          ))}
        </div>

        {indicesPuntos.length > 0 && (
          <div className="testimonios__controles">
            <div className="testimonios__puntos" aria-label="Elegir testimonio">
              {indicesPuntos.map((indice) => (
                <button
                  className={`testimonios__punto${indice === indiceActual ? ' testimonios__punto--activo' : ''}`}
                  type="button"
                  key={testimonios[indice].id}
                  onClick={() => setIndiceActivo(indice)}
                  aria-label={`Ver testimonio ${indice + 1}: ${testimonios[indice].nombre}`}
                  aria-current={indice === indiceActual ? 'true' : undefined}
                />
              ))}
            </div>
          </div>
        )}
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
