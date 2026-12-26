// SEPARADOR DE TESTIMONIOS
// Carrusel: la tarjeta del centro es la activa y a los lados asoman la anterior y la siguiente.
// Todas las tarjetas están siempre en la página y solo se mueven (transform) y se
// aclaran u oscurecen (opacity): así la animación es suave en cualquier equipo.
import { useEffect, useRef, useState } from 'react'
import Separador from '../../components/Separador/Separador.jsx'
import {
  limitarTextoTestimonio,
  testimonios,
} from '../../data/testimonios.js'
import './Testimonios.css'

const SEGUNDOS_POR_TESTIMONIO = 6.5

// Distancia de la tarjeta "indice" a la activa: 0 = centro, -1 = izquierda, 1 = derecha...
// Se usa el camino más corto, así el carrusel da la vuelta sin recorrer todo.
function distanciaDesde(activo, indice, cantidad) {
  const distancia = (indice - activo + cantidad) % cantidad
  return distancia > cantidad / 2 ? distancia - cantidad : distancia
}

export default function Testimonios() {
  // "previo" sirve para saber si una tarjeta saltó de un lado al otro (y no animarla cruzando)
  const [{ activo, previo }, setPosiciones] = useState({ activo: 0, previo: 0 })
  const [pausado, setPausado] = useState(false)
  const inicioDeslizamientoX = useRef(null)
  const cantidadTestimonios = testimonios.length

  const indicesPuntos = cantidadTestimonios > 2
    ? [
      (activo - 1 + cantidadTestimonios) % cantidadTestimonios,
      activo,
      (activo + 1) % cantidadTestimonios,
    ]
    : testimonios.map((_, indice) => indice)

  function irA(indice) {
    setPosiciones((actual) => ({
      previo: actual.activo,
      activo: (indice + cantidadTestimonios) % cantidadTestimonios,
    }))
  }

  function avanzar(pasos) {
    setPosiciones((actual) => ({
      previo: actual.activo,
      activo: (actual.activo + pasos + cantidadTestimonios) % cantidadTestimonios,
    }))
  }

  useEffect(() => {
    if (
      pausado
      || cantidadTestimonios < 2
      || window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) return

    const intervalo = window.setInterval(() => {
      setPosiciones((actual) => ({
        previo: actual.activo,
        activo: (actual.activo + 1) % cantidadTestimonios,
      }))
    }, SEGUNDOS_POR_TESTIMONIO * 1000)

    return () => window.clearInterval(intervalo)
  }, [pausado, cantidadTestimonios])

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
      if (Math.abs(desplazamientoX) >= 40) avanzar(desplazamientoX < 0 ? 1 : -1)
    }

    setPausado(false)
  }

  function cancelarDeslizamiento() {
    inicioDeslizamientoX.current = null
    setPausado(false)
  }

  if (cantidadTestimonios === 0) return null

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
          onTouchStart={iniciarDeslizamiento}
          onTouchEnd={finalizarDeslizamiento}
          onTouchCancel={cancelarDeslizamiento}
        >
          {testimonios.map((testimonio, indice) => {
            const distancia = distanciaDesde(activo, indice, cantidadTestimonios)
            const distanciaAntes = distanciaDesde(previo, indice, cantidadTestimonios)
            const lugar = distancia === 0 ? 'activo' : Math.abs(distancia) === 1 ? 'lado' : 'oculto'
            // Si pasó de un lado al otro, aparece en su nuevo lugar en vez de cruzar por detrás
            const salto = Math.abs(distancia - distanciaAntes) > 1

            return (
              <article
                className={`testimonios__tarjeta testimonios__tarjeta--${lugar}${salto ? ' testimonios__tarjeta--salto' : ''}`}
                style={{ '--distancia': distancia }}
                key={testimonio.id}
                aria-hidden={lugar !== 'activo'}
                aria-current={lugar === 'activo' ? 'true' : undefined}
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
            )
          })}
        </div>

        {cantidadTestimonios > 1 && (
          <div className="testimonios__controles">
            <div className="testimonios__puntos" aria-label="Elegir testimonio">
              {indicesPuntos.map((indice) => (
                <button
                  className={`testimonios__punto${indice === activo ? ' testimonios__punto--activo' : ''}`}
                  type="button"
                  key={testimonios[indice].id}
                  onClick={() => irA(indice)}
                  aria-label={`Ver testimonio ${indice + 1}: ${testimonios[indice].nombre}`}
                  aria-current={indice === activo ? 'true' : undefined}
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
