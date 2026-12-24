// =========================================================
// NOVEDADES (portada): pila de banners + etiqueta "Próximo culto"
// Banners: src/data/novedades.js
// Próximo culto: se calcula con los horarios de src/data/sitio.js
// =========================================================
import { FaMapMarkerAlt, FaYoutube } from 'react-icons/fa'
import Carrusel from '../../components/Carrusel/Carrusel.jsx'
import { sitio } from '../../data/sitio.js'
import { novedades } from '../../data/novedades.js'
import { proximoCulto, textoDia } from '../../utils/proximoCulto.js'
import './NovedadesCarrusel.css'

const dosDigitos = (n) => String(n).padStart(2, '0')

// '2026-12-31' → fin de ese día, en hora local
const finDelDia = (fecha) => {
  const [a, m, d] = fecha.split('-').map(Number)
  return new Date(a, m - 1, d, 23, 59, 59)
}

export default function NovedadesCarrusel() {
  const ahora = new Date()

  // Eventos vigentes (los que tienen "hasta" vencido se ocultan solos).
  // Si hay eventos se muestran solo ellos; si no, los banners de los cultos.
  const eventos = (novedades.eventos ?? []).filter((e) => !e.hasta || finDelDia(e.hasta) >= ahora)
  const banners = eventos.length > 0 ? eventos : (novedades.cultos ?? [])

  const culto = novedades.mostrarProximoCulto ? proximoCulto(sitio.horarios, ahora) : null

  let insignia = null
  if (culto) {
    const enVivo = culto.enVivo && sitio.redes?.youtube
    const enlace = enVivo ? sitio.redes.youtube : sitio.mapa
    const textoEnlace = enVivo ? 'Ver en vivo' : 'Cómo llegar'

    insignia = (
      <aside className={`proximo-culto ${culto.enVivo ? 'proximo-culto--vivo' : ''}`}>
        <div className="proximo-culto__info">
          <span className="proximo-culto__etiqueta">
            {culto.enVivo ? '● En vivo ahora' : 'Próximo culto'}
          </span>
          <p className="proximo-culto__linea">
            <strong>{textoDia(culto.fecha, ahora)}</strong> · {culto.descripcion || 'Culto'}
          </p>
        </div>

        <p className="proximo-culto__hora">
          {dosDigitos(culto.fecha.getHours())}:{dosDigitos(culto.fecha.getMinutes())}
          <small> hrs</small>
        </p>

        {enlace && (
          <a
            className="proximo-culto__boton"
            href={enlace}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={textoEnlace}
            title={textoEnlace}
          >
            {enVivo ? <FaYoutube aria-hidden="true" /> : <FaMapMarkerAlt aria-hidden="true" />}
          </a>
        )}
      </aside>
    )
  }

  return <Carrusel banners={banners} insignia={insignia} />
}