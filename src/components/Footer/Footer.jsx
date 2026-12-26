// FOOTER: Visión + Misión, Enlaces, Logo y Dirección.
import { Link } from 'react-router-dom'
import { sitio } from '../../data/sitio.js'
import RedesSociales from '../RedesSociales/RedesSociales.jsx'
import './Footer.css'
import logoBlanco from '../../assets/logo-blanco.webp'

const enlaces = [
  { label: 'Inicio', to: '/' },
  { label: 'Nuestra Historia', to: '/historia' },
  { label: 'Departamentos', to: '/departamentos' },
  { label: 'Actividades', to: '/actividades' },
  { label: 'Canal', to: '/canal' },
  { label: 'Contacto', to: '/?seccion=contacto' },
]

export default function Footer() {
  const anio = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer__grid contenedor">
        <div className="footer__col">
          <img className="footer__logo" src={logoBlanco} alt={sitio.nombre} />
          <p className="footer__direccion">{sitio.direccion}</p>
          <RedesSociales />
        </div>

        <div className="footer__col">
          <h3 className="footer__titulo">Visión</h3>
          <p>{sitio.vision}</p>
          <h3 className="footer__titulo">Misión</h3>
          <p>{sitio.mision}</p>
        </div>

        <div className="footer__col">
          <h3 className="footer__titulo">Enlaces</h3>
          <ul className="footer__enlaces">
            {enlaces.map((e) => (
              <li key={e.label}>
                <Link to={e.to}>{e.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="footer__copy">
        © {anio} {sitio.nombre}
      </p>
    </footer>
  )
}
