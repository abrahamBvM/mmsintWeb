// SECCIÓN CONTACTO: WhatsApp de petición de oración, mail y formulario.
// El formulario envía los datos a public/contacto.php (en el hosting), que manda el correo.
// ⚠️ En "npm run dev" y en GitHub Pages no hay PHP: ahí el envío muestra un error (es normal).
import { useState } from 'react'
import { FaWhatsapp, FaEnvelope } from 'react-icons/fa'
import { sitio } from '../../data/sitio.js'
import './Contacto.css'

export default function Contacto() {
  // estado: 'listo' | 'enviando' | 'enviado' | 'error'
  const [estado, setEstado] = useState('listo')
  const [aviso, setAviso] = useState('')

  const enviar = async (evento) => {
    evento.preventDefault()
    const formulario = evento.currentTarget
    setEstado('enviando')
    setAviso('')

    try {
      const respuesta = await fetch(`${import.meta.env.BASE_URL}contacto.php`, {
        method: 'POST',
        body: new FormData(formulario),
      })
      const datos = await respuesta.json()

      if (datos.ok) {
        setEstado('enviado')
        setAviso(datos.mensaje)
        formulario.reset()
      } else {
        setEstado('error')
        setAviso(datos.mensaje)
      }
    } catch {
      setEstado('error')
      setAviso('No pudimos enviar tu mensaje. Intenta de nuevo o escríbenos por WhatsApp.')
    }
  }

  return (
    <section className="seccion contacto" id="contacto">
      <div className="contenedor contacto__grid">
        <div className="contacto__info">
          <h2 className="seccion__titulo">Contáctanos</h2>
          <p className="seccion__subtitulo">
            ¿Tienes una pregunta, una petición de oración o quieres visitarnos? Escríbenos y te
            responderemos a la brevedad.
          </p>

          <a
            className="contacto__dato"
            href={`https://wa.me/${sitio.whatsappOracion}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaWhatsapp />
            <span>
              <strong>Petición de oración</strong>
              Escríbenos por WhatsApp
            </span>
          </a>

          <a className="contacto__dato" href={`mailto:${sitio.email}`}>
            <FaEnvelope />
            <span>
              <strong>Correo</strong>
              {sitio.email}
            </span>
          </a>
        </div>

        <form className="contacto__form" onSubmit={enviar}>
          <label>
            Nombre
            <input type="text" name="nombre" required minLength={2} maxLength={100} autoComplete="name" />
          </label>
          <label>
            <span>
              Teléfono <span className="contacto__opcional">(opcional)</span>
            </span>
            <input type="tel" name="telefono" maxLength={30} autoComplete="tel" />
          </label>
          <label>
            Email
            <input type="email" name="email" required maxLength={150} autoComplete="email" />
          </label>
          <label>
            Mensaje
            <textarea name="mensaje" rows="5" required minLength={5} maxLength={5000} />
          </label>

          {/* Trampa anti-robots: las personas no la ven; si viene llena, es un robot */}
          <div className="contacto__trampa" aria-hidden="true">
            <label>
              No llenar este campo
              <input type="text" name="sitio_web" tabIndex={-1} autoComplete="off" />
            </label>
          </div>

          <button type="submit" className="boton boton--azul" disabled={estado === 'enviando'}>
            {estado === 'enviando' ? 'Enviando…' : 'Enviar mensaje'}
          </button>

          <p className={`contacto__aviso contacto__aviso--${estado}`} role="status" aria-live="polite">
            {aviso}
          </p>
        </form>
      </div>
    </section>
  )
}
