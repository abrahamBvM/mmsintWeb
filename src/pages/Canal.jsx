// PÁGINA CANAL (evangelización digital y presencial)
// Los textos están en src/data/canal.js
import { Link } from 'react-router-dom'
import { FaTiktok, FaWhatsapp, FaPlay, FaMapMarkerAlt } from 'react-icons/fa'
import { canal } from '../data/canal.js'
import Seo from '../components/Seo/Seo.jsx'
import TikTokPerfil from '../components/TikTokPerfil/TikTokPerfil.jsx'
import fotoPorDefecto from '../assets/culto.webp'
import logoCanal from '../assets/canal-logo.webp'
import '../components/PaginaBase/PaginaBase.css'
import './Canal.css'

export default function Canal() {
  const foto = canal.cabecera || fotoPorDefecto
  const videos = canal.videos.length > 0 ? canal.videos : [null, null, null]
  const fotosCalle = canal.fotosCalle.length > 0 ? canal.fotosCalle : [null, null, null, null]

  const mensajeSumate = encodeURIComponent('Hola, quiero sumarme a Canal')

  return (
    <>
      <Seo
        titulo="Canal"
        descripcion="Llevando a Jesús a cada hogar: evangelización en TikTok y en las calles. Súmate a Canal."
      />
      <section className="pagina__cabecera canal__portada" style={{ '--foto-cabecera': `url(${foto})` }}>
        <div className="contenedor canal__portada-contenido">
          <div className="canal__portada-texto">
            <p className="pagina__etiqueta">{canal.antetitulo}</p>
            <h1>{canal.titulo}</h1>
            <p className="pagina__bajada">{canal.bajada}</p>
            <div className="canal__botones">
              <a className="boton boton--primario" href={canal.tiktok} target="_blank" rel="noopener noreferrer">
                <FaTiktok /> Síguenos en TikTok
              </a>
              <Link className="boton boton--secundario" to="/?seccion=contacto">
                Súmate a Canal
              </Link>
            </div>
          </div>
          <img className="canal__logo" src={logoCanal} alt="Canal MMSI" />
        </div>
      </section>

      {/* 2. ¿Qué es Canal? */}
      <section className="seccion">
        <div className="contenedor canal__que-es">
          <div>
            <p className="canal__antetitulo">¿Qué es Canal?</p>
            <h2 className="canal__titulo">{canal.queEs.titulo}</h2>
            <p className="canal__texto">{canal.queEs.texto}</p>
          </div>
          <blockquote className="canal__versiculo">
            <p>“{canal.queEs.versiculo}”</p>
            <cite>{canal.queEs.cita}</cite>
          </blockquote>
        </div>
      </section>

      {/* 3. Dos caminos, una misión */}
      <section className="canal__caminos-seccion">
        <div className="contenedor">
          <h2 className="seccion__titulo canal__centrado">Dos caminos, una misión</h2>
          <p className="canal__bajada-centrada">Evangelizamos en lo digital y en lo presencial</p>
          <div className="canal__caminos">
            {canal.caminos.map((c) => (
              <article key={c.etiqueta} className="camino">
                {c.foto ? (
                  <img className="camino__foto" src={c.foto} alt="" loading="lazy" />
                ) : (
                  <div className="camino__foto pendiente">Foto: {c.titulo.toLowerCase()}</div>
                )}
                <div className="camino__info">
                  <p className="canal__antetitulo">{c.etiqueta}</p>
                  <h3>{c.titulo}</h3>
                  <ul>
                    {c.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Pan de vida en TikTok */}
      <section className="canal__tiktok">
        <div className="contenedor canal__tiktok-contenido">
          <div className="canal__tiktok-texto">
            <p className="canal__antetitulo canal__antetitulo--claro">Pan de vida en TikTok</p>
            <h2 className="canal__titulo">Conéctate a nuestros lives</h2>
            <ul className="canal__lives">
              {canal.lives.map((l, i) => (
                <li key={i}>
                  <span>{l.dia}</span>
                  <strong>{l.hora}</strong>
                </li>
              ))}
            </ul>
            <a className="boton canal__boton-blanco" href={canal.tiktok} target="_blank" rel="noopener noreferrer">
              <FaTiktok /> Ir a nuestro TikTok
            </a>
          </div>

          {canal.modoTiktok === 'perfil' ? (
            <TikTokPerfil enlace={canal.tiktok} />
          ) : (
            <div className="canal__videos">
              {videos.map((id, i) =>
                id ? (
                  <div key={id} className="canal__video">
                    <iframe
                      src={`https://www.tiktok.com/player/v1/${id}`}
                      title={`Video de TikTok ${i + 1}`}
                      loading="lazy"
                      allow="fullscreen; encrypted-media; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <div key={i} className="canal__video canal__video--vacio">
                    Video reciente
                  </div>
                ),
              )}
            </div>
          )}
        </div>
      </section>

      {/* 5. En las calles */}
      <section className="seccion">
        <div className="contenedor">
          <div className="canal__calles-cabecera">
            <div>
              <p className="canal__antetitulo">En las calles</p>
              <h2 className="canal__titulo">Salimos a compartir</h2>
            </div>
            {canal.proxima && (
              <div className="canal__proxima">
                <p>Próxima salida</p>
                <strong>
                  <FaMapMarkerAlt aria-hidden="true" /> {canal.proxima.lugar} · {canal.proxima.fecha}
                </strong>
              </div>
            )}
          </div>

          <div className="canal__fotos">
            {fotosCalle.map((f, i) =>
              f ? (
                <img key={i} src={f} alt={`Salida de evangelización ${i + 1}`} loading="lazy" />
              ) : (
                <div key={i} className="pendiente">
                  Foto de una salida
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      {/* 6. Llamados finales */}
      <section className="canal__llamados-seccion" id="sumate">
        <div className="contenedor canal__llamados">
          <div className="llamado llamado--azul">
            <h2>¿Necesitas oración?</h2>
            <p>Escríbenos. Oraremos por ti y tu familia.</p>
            <a className="boton boton--primario" href={`https://wa.me/${canal.whatsappOracion}`} target="_blank" rel="noopener noreferrer">
              <FaWhatsapp /> Pedir oración por WhatsApp
            </a>
          </div>

          <div className="llamado">
            <h2>Súmate a Canal</h2>
            <p>¿Quieres evangelizar con nosotros, en las redes o en la calle? Te estamos esperando.</p>
            {canal.whatsappSumate ? (
              <a className="boton boton--azul" href={`https://wa.me/${canal.whatsappSumate}?text=${mensajeSumate}`} target="_blank" rel="noopener noreferrer">
                <FaWhatsapp /> Quiero participar
              </a>
            ) : (
              <Link className="boton boton--azul" to="/?seccion=contacto">
                Quiero participar
              </Link>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
