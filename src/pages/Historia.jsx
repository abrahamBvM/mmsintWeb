// PÁGINA NUESTRA HISTORIA
// Los textos y fotos están en src/data/historia.js
import PaginaBase from '../components/PaginaBase/PaginaBase.jsx'
import { historia } from '../data/historia.js'
import './Historia.css'

export default function Historia() {
  return (
    <PaginaBase
      etiqueta="Conócenos · ¿Quiénes somos?"
      titulo="Nuestra Historia"
      descripcion="Conoce cómo nació y ha crecido el Ministerio Monte Sinaí Internacional a lo largo de los años."
      bajada={historia.bajada}
      imagen={historia.cabecera}
      envolver={false}
    >
      {/* 1. Introducción + versículo */}
      <section className="seccion">
        <div className="contenedor historia__intro">
          <div>
            <h2 className="seccion__titulo">{historia.intro.titulo}</h2>
            <p className="historia__texto">{historia.intro.texto}</p>
          </div>
          <blockquote className="historia__versiculo">
            <p>“{historia.versiculo.texto}”</p>
            <cite>{historia.versiculo.cita}</cite>
          </blockquote>
        </div>
      </section>

      {/* 2. Línea de tiempo: los hitos se alternan izquierda / derecha */}
      <section className="historia__tiempo">
        <ol className="contenedor linea">
          {historia.hitos.map((hito, i) => (
            <li key={i} className={`hito ${i % 2 === 1 ? 'hito--invertido' : ''}`}>
              <div className="hito__caja">
                <p className="hito__anio">{hito.anio}</p>
                <h3 className="hito__titulo">{hito.titulo}</h3>
                <p className="hito__texto">{hito.texto}</p>
              </div>

              <span className={`hito__punto ${hito.actual ? 'hito__punto--actual' : ''}`} aria-hidden="true" />

              <div className="hito__foto">
                {hito.imagen ? (
                  <img
                    src={hito.imagen}
                    alt={hito.titulo}
                    loading="lazy"
                    className={hito.antigua ? 'hito__img--antigua' : ''}
                  />
                ) : (
                  <div className="pendiente">Foto: {hito.titulo}</div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* 3. Cifras */}
      <section className="historia__cifras">
        <div className="contenedor historia__cifras-grid">
          {historia.cifras.map((cifra) => (
            <div key={cifra.texto}>
              <p className="historia__numero">{cifra.numero}</p>
              <p className="historia__cifra-texto">{cifra.texto}</p>
            </div>
          ))}
        </div>
      </section>
    </PaginaBase>
  )
}
