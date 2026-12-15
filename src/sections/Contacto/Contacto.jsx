// SECCIÓN CONTACTO: WhatsApp de petición de oración, mail y formulario.
import { FaWhatsapp, FaEnvelope } from 'react-icons/fa'
import { sitio } from '../../data/sitio.js'
import './Contacto.css'

export default function Contacto() {
  // TODO: GitHub Pages no puede enviar correos. Conectar el formulario a un servicio
  // como Formspree (formspree.io) o EmailJS. Por ahora solo evita recargar la página.
  const enviar = (evento) => {
    evento.preventDefault()
    alert('El formulario aún no está conectado.')
  }

  return (
    <section className="seccion contacto" id="contacto">
      <div className="contenedor contacto__grid">
        <div className="contacto__info">
          <h2 className="seccion__titulo">Contáctanos</h2>
          <p className="seccion__subtitulo">Texto POR DEFINIR.</p>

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
            <input type="text" name="nombre" required />
          </label>
          <label>
            Teléfono
            <input type="tel" name="telefono" />
          </label>
          <label>
            Email
            <input type="email" name="email" required />
          </label>
          <label>
            Mensaje
            <textarea name="mensaje" rows="5" required />
          </label>
          <button type="submit" className="boton boton--azul">
            Enviar mensaje
          </button>
        </form>
      </div>
    </section>
  )
}
