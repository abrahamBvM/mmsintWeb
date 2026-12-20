import { useEffect, useRef, useState } from 'react'
import { FaTiktok } from 'react-icons/fa'
import './TikTokPerfil.css'

export default function TikTokPerfil({ enlace }) {
  // Del enlace se saca el nombre de usuario (lo que va después de @)
  const usuario = enlace?.match(/@([^/?#]+)/)?.[1]

  if (!usuario) {
    return <div className="tiktok-perfil tiktok-perfil--vacio">Falta el enlace de TikTok</div>
  }

  return <PerfilTikTok key={usuario} usuario={usuario} />
}

function PerfilTikTok({ usuario }) {
  const [listo, setListo] = useState(false) // true cuando la tarjeta de TikTok terminó de cargar
  const contenedor = useRef(null) // referencia al div, para buscar el iframe que inserta TikTok

  useEffect(() => {
    // 1. TikTok necesita su propio script (embed.js) para convertir el bloque en la tarjeta
    const script = document.createElement('script')
    script.src = 'https://www.tiktok.com/embed.js'
    script.async = true
    document.body.appendChild(script)

    // 2. Esperamos a que TikTok inserte su iframe y a que termine de cargar.
    //    Se deja un pequeño margen extra porque TikTok dibuja el contenido un poco después.
    let espera
    const marcarListo = () => {
      clearTimeout(espera)
      espera = setTimeout(() => setListo(true), 700)
    }
    // (TikTok puede reemplazar su recuadro, así que vigilamos cada iframe nuevo que aparezca)
    const vigilados = new WeakSet()
    const observador = new MutationObserver(() => {
      contenedor.current?.querySelectorAll('iframe').forEach((iframe) => {
        if (vigilados.has(iframe)) return
        vigilados.add(iframe)
        iframe.addEventListener('load', marcarListo, { once: true })
      })
    })
    observador.observe(contenedor.current, { childList: true, subtree: true })

    // 3. Por si algo falla, a los 10 segundos se muestra igual lo que haya
    const respaldo = setTimeout(() => setListo(true), 10000)

    // Al salir de la página: limpiar todo
    return () => {
      script.remove()
      observador.disconnect()
      clearTimeout(espera)
      clearTimeout(respaldo)
    }
  }, [usuario])

  return (
    <div ref={contenedor} className={`tiktok-perfil ${listo ? 'tiktok-perfil--listo' : ''}`}>
      <blockquote
        className="tiktok-embed"
        cite={`https://www.tiktok.com/@${usuario}`}
        data-unique-id={usuario}
        data-embed-type="creator"
        style={{ width: '100%', maxWidth: '720px', minWidth: '288px', margin: 0 }}
      >
        <section>
          <a target="_blank" rel="noopener noreferrer" href={`https://www.tiktok.com/@${usuario}?refer=creator_embed`}>
            @{usuario}
          </a>
        </section>
      </blockquote>

      {/* Pantalla de carga propia: imita la forma de la tarjeta mientras TikTok carga */}
      {!listo && (
        <div className="tiktok-carga" role="status">
          <div className="tiktok-carga__perfil">
            <span className="tiktok-carga__bloque tiktok-carga__avatar" />
            <div className="tiktok-carga__lineas">
              <span className="tiktok-carga__bloque" style={{ width: '40%' }} />
              <span className="tiktok-carga__bloque" style={{ width: '65%' }} />
            </div>
          </div>
          <span className="tiktok-carga__bloque" style={{ width: '80%' }} />
          <div className="tiktok-carga__videos">
            <span className="tiktok-carga__bloque" />
            <span className="tiktok-carga__bloque" />
            <span className="tiktok-carga__bloque" />
            <span className="tiktok-carga__bloque" />
          </div>
          <p className="tiktok-carga__texto">
            <FaTiktok aria-hidden="true" /> Cargando videos de @{usuario}…
          </p>
        </div>
      )}
    </div>
  )
}
