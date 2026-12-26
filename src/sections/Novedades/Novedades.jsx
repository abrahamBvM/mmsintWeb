// =========================================================
// SECCIÓN NOVEDADES (portada)
// Escritorio: a la izquierda título, texto, enlace a Actividades y el
// botón Inscríbete con las flechas; a la derecha la pila de banners
// con la etiqueta del próximo culto colgando de la esquina.
// Celular: todo en una columna.
// =========================================================
import { Link } from 'react-router-dom'
import { FaArrowRight } from 'react-icons/fa'
import NovedadesCarrusel from './NovedadesCarrusel.jsx'
import './Novedades.css'

export default function Novedades() {
  return (
    <section className="seccion novedades-seccion" id="novedades">
      <div className="contenedor novedades">
        <div className="novedades__intro">
          <span className="novedades__antetitulo">Agenda Monte Sinaí</span>
          <h2 className="seccion__titulo">Novedades</h2>
          <p className="seccion__subtitulo">
            Siempre está pasando algo en nuestra iglesia. Revisa los próximos cultos y actividades, invita a alguien y vive con nosotros cada encuentro.
          </p>
        </div>

        <Link className="novedades__enlace" to="/actividades">
          Ver todas las actividades <FaArrowRight aria-hidden="true" />
        </Link>

        {/* El carrusel reparte sus piezas (banners, botones y etiqueta del
            culto) en la grilla de esta sección: ver Novedades.css */}
        <NovedadesCarrusel />
      </div>
    </section>
  )
}