// Props:
//   titulo:         nombre de la página → queda "Titulo | Monte Sinaí"
//   tituloCompleto: (opcional) título exacto, sin agregar "| Monte Sinaí" (para el Inicio)
//   descripcion:    texto que muestra Google bajo el título (ideal: menos de 155 caracteres)
//   indexar:        false para que Google no guarde la página (ej: "Página no encontrada")
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const DOMINIO = 'https://www.mmsint.cl'
const NOMBRE = 'Monte Sinaí Internacional'

function ponerMeta(atributo, clave, valor) {
    let etiqueta = document.head.querySelector(`meta[${atributo}="${clave}"]`)
    if (!etiqueta) {
        etiqueta = document.createElement('meta')
        etiqueta.setAttribute(atributo, clave)
        document.head.appendChild(etiqueta)
    }
    etiqueta.setAttribute('content', valor)
    }

    function ponerCanonical(url) {
    let enlace = document.head.querySelector('link[rel="canonical"]')
    if (!enlace) {
        enlace = document.createElement('link')
        enlace.setAttribute('rel', 'canonical')
        document.head.appendChild(enlace)
    }
    enlace.setAttribute('href', url)
    }

    export default function Seo({ titulo, tituloCompleto, descripcion, indexar = true }) {
    const { pathname } = useLocation()

    useEffect(() => {
        const tituloFinal = tituloCompleto || `${titulo} | ${NOMBRE}`
        const url = DOMINIO + pathname

        document.title = tituloFinal
        if (descripcion) {
        ponerMeta('name', 'description', descripcion)
        ponerMeta('property', 'og:description', descripcion)
        }
        ponerMeta('property', 'og:title', tituloFinal)
        ponerMeta('property', 'og:url', url)
        ponerMeta('name', 'robots', indexar ? 'index, follow' : 'noindex, follow')
        ponerCanonical(url)
    }, [titulo, tituloCompleto, descripcion, indexar, pathname])

    return null
    }