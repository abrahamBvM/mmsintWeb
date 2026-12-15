// Tarjeta con la última transmisión en vivo de YouTube.
// Lee public/ultimo-en-vivo.json (lo genera scripts/ultimo-en-vivo.mjs).
// Al hacer clic abre el video en YouTube (así no le afectan los bloqueos por música).
// Si el archivo no existe, muestra una tarjeta de respaldo que lleva al canal.
import { useEffect, useState } from 'react'
import { FaPlay, FaYoutube } from 'react-icons/fa'
import { sitio } from '../../data/sitio.js'
import './UltimoEnVivo.css'

// Pestaña "En vivo" del canal (usa el enlace de YouTube de src/data/sitio.js)
const urlTransmisiones = `${sitio.redes.youtube.replace(/\/$/, '')}/streams`

// "2026-12-13T21:30:00Z" → "domingo, 13 de diciembre de 2026"
function formatearFecha(iso) {
  return new Date(iso).toLocaleDateString('es-CL', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export default function UltimoEnVivo() {
  const [video, setVideo] = useState(null)
  const [estado, setEstado] = useState('cargando') // 'cargando' | 'listo' | 'error'

  // Se ejecuta una vez, al mostrar el componente
  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}ultimo-en-vivo.json`, { cache: 'no-cache' })
      .then((respuesta) => {
        if (!respuesta.ok) throw new Error('No existe el archivo')
        return respuesta.json()
      })
      .then((datos) => {
        setVideo(datos)
        setEstado('listo')
      })
      .catch(() => setEstado('error'))
  }, [])

  if (estado === 'cargando') {
    return <div className="en-vivo en-vivo--cargando" aria-hidden="true" />
  }

  if (estado === 'error') {
    return (
      <a className="en-vivo en-vivo--respaldo" href={urlTransmisiones} target="_blank" rel="noopener noreferrer">
        <FaYoutube className="en-vivo__icono-yt" aria-hidden="true" />
        <span>Ver nuestras transmisiones en YouTube</span>
      </a>
    )
  }

  return (
    <a
      className="en-vivo"
      href={video.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Ver en YouTube: ${video.titulo}`}
    >
      <div className="en-vivo__imagen">
        <img src={video.miniatura} alt="" loading="lazy" />
        <span className={`en-vivo__etiqueta ${video.enVivo ? 'en-vivo__etiqueta--ahora' : ''}`}>
          {video.enVivo ? '● En vivo ahora' : 'Última transmisión'}
        </span>
        <span className="en-vivo__play" aria-hidden="true">
          <FaPlay />
        </span>
      </div>

      <div className="en-vivo__info">
        <p className="en-vivo__titulo">{video.titulo}</p>
        <p className="en-vivo__fecha">{formatearFecha(video.fecha)}</p>
      </div>
    </a>
  )
}
