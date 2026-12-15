// PÁGINA PASTORADO
// Los textos y fotos están en src/data/pastorado.js
import PaginaBase from '../components/PaginaBase/PaginaBase.jsx'
import { pastorado } from '../data/pastorado.js'
import './Pastorado.css'

export default function Pastorado() {
  const p = pastorado.principales

  return (
    <PaginaBase
      etiqueta="Conócenos · ¿Quiénes somos?"
      titulo="Pastorado"
      bajada={pastorado.bajada}
      imagen={pastorado.cabecera}
      envolver={false}
    >
      {/* 1. Pastores principales + mensaje */}
      <section className="seccion">
        <div className="contenedor pastores">
          <div className="pastores__foto">
            {p.foto ? (
              <img src={p.foto} alt={p.nombres} />
            ) : (
              <div className="pendiente">Foto de los pastores principales</div>
            )}
            <div className="pastores__placa">
              <p className="pastores__cargo">{p.cargo}</p>
              <p className="pastores__nombres">{p.nombres}</p>
            </div>
          </div>

          <div className="pastores__mensaje">
            <p className="pastores__antetitulo">{p.mensaje.antetitulo}</p>
            <h2 className="pastores__titulo">{p.mensaje.titulo}</h2>
            {p.mensaje.parrafos.map((texto, i) => (
              <p key={i} className="pastores__parrafo">
                {texto}
              </p>
            ))}
            <p className="pastores__firma">— {p.mensaje.firma}</p>
          </div>
        </div>
      </section>

      {pastorado.matrimonios.length > 0 && (
        <section className="seccion equipo">
          <div className="contenedor">
            <h2 className="seccion__titulo equipo__titulo">Equipo pastoral</h2>
            <p className="equipo__bajada">Sirviendo juntos</p>

            <div className="matrimonios">
              {pastorado.matrimonios.map((m, i) => (
                <article key={i} className="matrimonio">
                  <div className="matrimonio__foto">
                    {m.foto ? (
                      <img src={m.foto} alt={m.nombres} loading="lazy" />
                    ) : (
                      <div className="pendiente">Foto del matrimonio</div>
                    )}
                  </div>
                  <div className="matrimonio__info">
                    <p className="matrimonio__cargo">{m.cargo}</p>
                    <h3 className="matrimonio__nombres">{m.nombres}</h3>
                    <p className="matrimonio__texto">{m.texto}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3. Diáconos */}
      {pastorado.diaconos.length > 0 && (
        <section className="seccion">
          <div className="contenedor">
            <h2 className="seccion__titulo equipo__titulo">Diáconos</h2>
            <p className="equipo__bajada">Al servicio de la congregación</p>

            <div className="equipo__grid">
              {pastorado.diaconos.map((persona, i) => (
                <article key={i} className="equipo__persona">
                  {persona.foto ? (
                    <div className="equipo__foto equipo__marco">
                      <img src={persona.foto} alt={persona.nombre} loading="lazy" />
                    </div>
                  ) : (
                    <div className="equipo__foto pendiente">Foto</div>
                  )}
                  <h3 className="equipo__nombre">{persona.nombre}</h3>
                  <p className="equipo__cargo">{persona.cargo}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </PaginaBase>
  )
}
