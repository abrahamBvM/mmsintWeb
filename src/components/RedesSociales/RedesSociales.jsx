// Íconos de redes sociales. Se usa en el Header y en el Footer.
// Los enlaces se cambian en src/data/sitio.js
import { FaYoutube, FaFacebookF, FaTiktok, FaInstagram } from 'react-icons/fa'
import { sitio } from '../../data/sitio.js'
import './RedesSociales.css'

const redes = [
  { nombre: 'YouTube', url: sitio.redes.youtube, Icono: FaYoutube },
  { nombre: 'Facebook', url: sitio.redes.facebook, Icono: FaFacebookF },
  { nombre: 'TikTok', url: sitio.redes.tiktok, Icono: FaTiktok },
  { nombre: 'Instagram', url: sitio.redes.instagram, Icono: FaInstagram },
]

export default function RedesSociales({ className = '' }) {
  return (
    <ul className={`redes ${className}`}>
      {redes.map(({ nombre, url, Icono }) => (
        <li key={nombre}>
          <a href={url} target="_blank" rel="noopener noreferrer" aria-label={nombre} title={nombre}>
            <Icono />
          </a>
        </li>
      ))}
    </ul>
  )
}
