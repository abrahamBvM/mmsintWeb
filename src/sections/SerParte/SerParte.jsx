// SEPARADOR "¿QUIERES SER PARTE DE NUESTRA IGLESIA?"
import Separador from '../../components/Separador/Separador.jsx'
import { sitio } from '../../data/sitio.js'
import './SerParte.css'
import UltimoEnVivo from '../../components/UltimoEnVivo/UltimoEnVivo.jsx'

export default function SerParte() {
  return (
    <Separador titulo="¿Quieres ser parte de nuestra iglesia?" id="ser-parte">
      <div className="ser-parte__grid">
        <article className="ser-parte__opcion">
          <h3>Presencial</h3>
          <p>¿Dónde debo llegar? {sitio.direccion}</p>
          {/* TODO: video de cómo llegar (YouTube embebido con <iframe>) */}
          <div className="pendiente">Video: cómo llegar (pendiente)</div>
        </article>

        <article className="ser-parte__opcion">
          <h3>Online</h3>
          <p>Puedes ver, escuchar y leer nuestros mensajes.</p>
          <UltimoEnVivo />
        </article>
      </div>
    </Separador>
  )
}
