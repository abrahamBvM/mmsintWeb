import { useState } from 'react'
import { FaPlay, FaMapMarkerAlt } from 'react-icons/fa'
import { sitio } from '../../data/sitio.js'
import './ComoLlegar.css'

// Saca el ID del video de cualquier link de YouTube:
// youtu.be/ID · youtube.com/watch?v=ID · youtube.com/shorts/ID
function idDeYoutube(link) {
    const coincidencia = link.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/)
    return coincidencia ? coincidencia[1] : null
    }

    export default function ComoLlegar() {
    const [reproduciendo, setReproduciendo] = useState(false)
    const id = idDeYoutube(sitio.videoComoLlegar || '')
    const vertical = sitio.videoComoLlegarVertical

    if (!id) {
        return (
        <div className="como-llegar">
            <iframe
            className="como-llegar__mapa"
            title={`Mapa: ${sitio.direccion}`}
            src={`https://www.google.com/maps?q=${encodeURIComponent(sitio.direccion)}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            />
            <a className="como-llegar__boton" href={sitio.mapa} target="_blank" rel="noopener noreferrer">
            <FaMapMarkerAlt aria-hidden="true" /> Abrir en Google Maps
            </a>
        </div>
        )
    }

    const clases = `como-llegar__video ${vertical ? 'como-llegar__video--vertical' : ''}`

    return (
        <div className="como-llegar">
        {reproduciendo ? (
            <div className={clases}>
            <iframe
                src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
                title="Video: cómo llegar a Monte Sinaí"
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
            />
            </div>
        ) : (
            <button type="button" className={clases} onClick={() => setReproduciendo(true)} aria-label="Ver el video: cómo llegar">
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" />
            <span className="como-llegar__etiqueta">Cómo llegar</span>
            <span className="como-llegar__play" aria-hidden="true"><FaPlay /></span>
            </button>
        )}
        <a className="como-llegar__boton" href={sitio.mapa} target="_blank" rel="noopener noreferrer">
            <FaMapMarkerAlt aria-hidden="true" /> Abrir en Google Maps
        </a>
        </div>
    )
    }