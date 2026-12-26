// PÁGINA ACTIVIDADES (eventos realizados)
// Los eventos están en src/data/actividades.js
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaExternalLinkAlt, FaCalendarAlt, FaFacebookF, FaInstagram } from 'react-icons/fa'
import PaginaBase from '../components/PaginaBase/PaginaBase.jsx'
import { actividades } from '../data/actividades.js'
import { sitio } from '../data/sitio.js'
import './Actividades.css'

// '2026-11-20' → "20 de noviembre de 2026"
function formatearFecha(texto) {
  const [anio, mes, dia] = texto.split('-').map(Number)
  return new Date(anio, mes - 1, dia).toLocaleDateString('es-CL', { day: 'numeric', month: 'long', year: 'numeric' })
}

// Eventos ordenados del más reciente al más antiguo
const eventos = [...actividades.eventos].sort((a, b) => b.fecha.localeCompare(a.fecha))

// Filtros que se arman solos a partir de los eventos
const categorias = ['Todas', ...new Set(eventos.map((e) => e.categoria))]
const anios = ['Todos', ...new Set(eventos.map((e) => e.fecha.slice(0, 4)))]

// Tarjeta de un evento. Si tiene álbum, toda la tarjeta es un enlace.
function Evento({ evento, destacado = false }) {
  const contenido = (
    <>
      <div className="evento__portada">
        {evento.portada ? (
          <img src={evento.portada} alt="" loading="lazy" />
        ) : (
          <div className="pendiente">Foto de portada</div>
        )}
        {evento.album && (
          <span className="evento__album">
            Ver álbum <FaExternalLinkAlt aria-hidden="true" />
          </span>
        )}
      </div>
      <div className="evento__info">
        <p className="evento__meta">
          {destacado && 'Último evento · '}
          {evento.categoria} · {formatearFecha(evento.fecha)}
        </p>
        <h3 className="evento__titulo">{evento.titulo}</h3>
        {destacado && <p className="evento__descripcion">{evento.descripcion}</p>}
      </div>
    </>
  )

  const clase = `evento ${destacado ? 'evento--destacado' : ''}`

  return evento.album ? (
    <a className={clase} href={evento.album} target="_blank" rel="noopener noreferrer">
      {contenido}
    </a>
  ) : (
    <article className={clase}>{contenido}</article>
  )
}

export default function Actividades() {
  const [categoria, setCategoria] = useState('Todas')
  const [anio, setAnio] = useState('Todos')

  const filtrados = eventos.filter(
    (e) => (categoria === 'Todas' || e.categoria === categoria) && (anio === 'Todos' || e.fecha.startsWith(anio)),
  )
  const [primero, ...resto] = filtrados

  return (
    <PaginaBase
      etiqueta="Eventos realizados"
      titulo="Actividades"
      descripcion="Momentos que hemos vivido como familia: actividades y eventos de nuestra iglesia."
      bajada={actividades.bajada}
      imagen={actividades.cabecera}
      envolver={false}
    >
      <section className="seccion actividades">
        <div className="contenedor">
          {eventos.length === 0 ? (
            <SinActividades />
          ) : (
          <>
          {/* Filtros */}
          <div className="filtros">
            <div className="filtros__categorias" role="group" aria-label="Filtrar por categoría">
              {categorias.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`filtro ${categoria === c ? 'filtro--activo' : ''}`}
                  aria-pressed={categoria === c}
                  onClick={() => setCategoria(c)}
                >
                  {c}
                </button>
              ))}
            </div>

            <label className="filtros__anio">
              Año
              <select value={anio} onChange={(e) => setAnio(e.target.value)}>
                {anios.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {/* Resultados */}
          {filtrados.length === 0 ? (
            <p className="actividades__vacio">No hay eventos para este filtro.</p>
          ) : (
            <>
              <Evento evento={primero} destacado />
              {resto.length > 0 && (
                <div className="actividades__grid">
                  {resto.map((e) => (
                    <Evento key={e.fecha + e.titulo} evento={e} />
                  ))}
                </div>
              )}
            </>
          )}
          </>
          )}
        </div>
      </section>
    </PaginaBase>
  )
}

// Mensaje cuando todavía no hay actividades cargadas
function SinActividades() {
  return (
    <div className="actividades__pronto">
      <span className="actividades__pronto-icono" aria-hidden="true">
        <FaCalendarAlt />
      </span>
      <h2>Muy pronto compartiremos nuestras actividades</h2>
      <p>
        Estamos preparando este espacio con las fotos y los momentos que vivimos como iglesia.
        Mientras tanto, revisa lo que viene y síguenos en nuestras redes.
      </p>
      <div className="actividades__pronto-acciones">
        <Link to="/?seccion=novedades" className="boton boton--azul">
          Ver próximos eventos
        </Link>
        {sitio.redes?.facebook && (
          <a className="actividades__red" href={sitio.redes.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            <FaFacebookF />
          </a>
        )}
        {sitio.redes?.instagram && (
          <a className="actividades__red" href={sitio.redes.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <FaInstagram />
          </a>
        )}
      </div>
    </div>
  )
}
