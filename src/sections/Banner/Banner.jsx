import { FaMapMarkerAlt, FaYoutube, FaFacebookF, FaRegClock, FaChevronDown } from 'react-icons/fa'
import { sitio } from '../../data/sitio.js'
import fotoCulto from '../../assets/culto.webp'
import logoBlanco from '../../assets/logo-blanco.webp'
import './Banner.css'

export default function Banner() {
  return (
    <section className="banner" id="inicio">
      {/* Foto de fondo. Está en un div aparte para poder animarla sin mover el texto. */}
      <div className="banner__foto" style={{ backgroundImage: `url(${fotoCulto})` }} aria-hidden="true" />
      <div className="banner__capa" aria-hidden="true" />

      <div className="banner__contenido contenedor">
        <img className="banner__logo" src={logoBlanco} alt={sitio.nombre} />

        <p className="banner__bienvenida">{sitio.bienvenida}</p>

        <div className="banner__botones">
          <a className="boton boton--dorado" href={sitio.mapa} target="_blank" rel="noopener noreferrer">
            <FaMapMarkerAlt /> Cómo llegar
          </a>
          <a className="boton banner__boton-red" href={sitio.redes.youtube} target="_blank" rel="noopener noreferrer">
            <FaYoutube /> En vivo
          </a>
          <a className="boton banner__boton-red" href={sitio.redes.facebook} target="_blank" rel="noopener noreferrer">
            <FaFacebookF /> Facebook
          </a>
        </div>
      </div>

      {/* Franja de horarios pegada abajo del banner */}
      <div className="banner__horarios">
        <div className="contenedor banner__horarios-contenido">
          <p className="banner__horarios-titulo">
            <FaRegClock aria-hidden="true" /> Horarios de culto
          </p>
          <ul className="banner__horarios-lista">
            {sitio.horarios.map((h) => (
              <li key={h.dia}>
                <span className="banner__dia">{h.dia}</span>
                <span className="banner__hora">{h.hora}</span>
                <span className="banner__desc">{h.descripcion}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <button
        type="button"
        className="banner__bajar"
        aria-label="Bajar a Novedades"
        onClick={() => document.getElementById('novedades')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <FaChevronDown />
      </button>
    </section>
  )
}
