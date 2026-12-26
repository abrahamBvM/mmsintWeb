// PÁGINA NUESTROS TEMPLOS
// Los textos están en src/data/templos.js
import { FaMapMarkerAlt, FaWhatsapp, FaDirections, FaUser } from 'react-icons/fa'
import PaginaBase from '../components/PaginaBase/PaginaBase.jsx'
import { templos } from '../data/templos.js'
import './Templos.css'

export default function Templos() {
  const t = templos.principal
  // Mapa de Google insertado con la dirección (no necesita clave)
  const urlMapa = `https://maps.google.com/maps?q=${encodeURIComponent(t.direccion)}&z=16&output=embed`

  return (
    <PaginaBase
      etiqueta="Conócenos · ¿Quiénes somos?"
      titulo="Nuestros Templos"
      descripcion="Dirección, horarios y pastores de cada sede del Ministerio Monte Sinaí. Te esperamos con las puertas abiertas."
      bajada={templos.bajada}
      imagen={templos.cabecera}
      envolver={false}
    >
      <section className="seccion">
        <div className="contenedor templos">
          
          <article className="templo-principal">
            <div className="templo-principal__foto">
              {t.foto ? (
                <img src={t.foto} alt={t.nombre} />
              ) : (
                <div className="pendiente">Foto del templo (fachada o interior)</div>
              )}
              {t.etiqueta && <span className="templo-principal__etiqueta">{t.etiqueta}</span>}
            </div>

            <div className="templo-principal__info">
              <h2 className="templo-principal__nombre">{t.nombre}</h2>
              <p className="templo-principal__direccion">
                <FaMapMarkerAlt aria-hidden="true" /> {t.direccion}
              </p>

              <ul className="templo-principal__horarios">
                {t.horarios.map((h) => (
                  <li key={h.dia}>
                    <span className="templo__dia">{h.dia}</span>
                    <span className="templo__hora">{h.hora}</span>
                    <span className="templo__culto">{h.descripcion}</span>
                  </li>
                ))}
              </ul>

              <div className="templo-principal__botones">
                <a className="boton boton--primario" href={t.mapa} target="_blank" rel="noopener noreferrer">
                  <FaDirections /> Cómo llegar
                </a>
                <a className="boton boton--borde" href={`https://wa.me/${t.whatsapp}`} target="_blank" rel="noopener noreferrer">
                  <FaWhatsapp /> Escríbenos
                </a>
              </div>
            </div>
          </article>

          {/* 2. Mapa */}
          {templos.mostrarMapa && (
            <div className="templos__mapa">
              <iframe
                src={urlMapa}
                title={`Mapa: ${t.nombre}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          )}

          {/* 3. Otras sedes (solo si hay) */}
          {templos.sedes.length > 0 && (
            <>
              <h2 className="seccion__titulo templos__subtitulo">Iglesias bajo cobertura</h2>
              <div className="templos__sedes">
                {templos.sedes.map((s) => (
                  <article key={s.nombre} className="sede">
                    {s.foto ? (
                      <img className="sede__foto" src={s.foto} alt={s.nombre} loading="lazy" />
                    ) : (
                      <div className="sede__foto pendiente">Foto del templo</div>
                    )}
                    <div className="sede__info">
                      <h3>{s.nombre}</h3>
                      <p className="sede__direccion">{s.direccion}</p>
                      <p className="sede__horarios">{s.horarios}</p>
                      {s.pastores?.length > 0 && (
                        <ul className="sede__pastores">
                          {s.pastores.map((p) => (
                            <li key={p.nombre} className="sede__pastor">
                              {p.foto ? (
                                <img
                                  className="sede__pastor-foto"
                                  src={p.foto}
                                  alt={p.nombre}
                                  loading="lazy"
                                  style={p.posicionFoto ? { objectPosition: p.posicionFoto } : undefined}
                                />
                              ) : (
                                <span className="sede__pastor-foto sede__pastor-foto--vacia">
                                  <FaUser aria-hidden="true" />
                                </span>
                              )}
                              <span className="sede__pastor-nombre">{p.nombre}</span>
                              {p.cargo && <span className="sede__pastor-cargo">{p.cargo}</span>}
                            </li>
                          ))}
                        </ul>
                      )}
                      
                      {s.mapa && (
                        <a className="sede__enlace" href={s.mapa} target="_blank" rel="noopener noreferrer">
                          Cómo llegar →
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
          
          {/* 4. Pastores evangelistas */}
          {templos.evangelistas?.personas.length > 0 && (
            <>
              <div className="templos__encabezado">
                <h2 className="seccion__titulo templos__subtitulo">{templos.evangelistas.titulo}</h2>
                {templos.evangelistas.bajada && (
                  <p className="templos__bajada">{templos.evangelistas.bajada}</p>
                )}
              </div>
              <div className="evangelistas">
                {templos.evangelistas.personas.map((p) => (
                  <article key={p.nombre} className="evangelista">
                    {p.foto ? (
                      <img
                        className="evangelista__foto"
                        src={p.foto}
                        alt={p.nombre}
                        loading="lazy"
                        style={p.posicionFoto ? { objectPosition: p.posicionFoto } : undefined}
                      />
                    ) : (
                      <span className="evangelista__foto evangelista__foto--vacia">
                        <FaUser aria-hidden="true" />
                      </span>
                    )}
                    <h3 className="evangelista__nombre">{p.nombre}</h3>
                    <p className="evangelista__cargo">{p.cargo}</p>
                  </article>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
      
    </PaginaBase>
  )
}
