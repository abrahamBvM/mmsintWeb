// SECCIÓN CONTACTO: WhatsApp de petición de oración, mail y formulario.
// El formulario envía los datos a public/contacto.php (en el hosting), que manda el correo.
// ⚠️ En "npm run dev" y en GitHub Pages no hay PHP: ahí el envío muestra un error (es normal).
//
// Validaciones (las mismas se revisan otra vez en contacto.php, por seguridad):
// - Nombre: solo letras (con tildes y ñ), espacios, apóstrofo, punto y guion. 2 a 100 caracteres.
// - Teléfono (opcional): solo números, espacios, +, ( ) y guion. Entre 8 y 15 dígitos.
// - Email: formato válido, con dominio (ej: nombre@gmail.com).
// - Mensaje: 10 a 2000 caracteres.
import { useState } from 'react'
import { FaWhatsapp, FaEnvelope } from 'react-icons/fa'
import { sitio } from '../../data/sitio.js'
import './Contacto.css'

const VACIO = { nombre: '', telefono: '', email: '', mensaje: '' }

const SOLO_NOMBRE = /^[\p{L}][\p{L}\s'.-]*$/u
const SOLO_TELEFONO = /^[\d\s+()-]*$/
const FORMATO_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

// Revisa un campo y devuelve el mensaje de error ('' si está bien)
function validarCampo(campo, valor) {
  const texto = valor.trim()

  if (campo === 'nombre') {
    if (texto.length < 2) return 'Escribe tu nombre.'
    if (texto.length > 100) return 'El nombre es demasiado largo.'
    if (!SOLO_NOMBRE.test(texto)) return 'El nombre solo puede tener letras.'
  }
  if (campo === 'telefono' && texto !== '') {
    const digitos = texto.replace(/\D/g, '').length
    if (!SOLO_TELEFONO.test(texto)) return 'El teléfono solo puede tener números.'
    if (digitos < 8 || digitos > 15) return 'Revisa el teléfono (ej: +56 9 1234 5678).'
  }
  if (campo === 'email') {
    if (texto === '') return 'Escribe tu correo.'
    if (texto.length > 150 || !FORMATO_EMAIL.test(texto)) return 'Revisa tu correo (ej: nombre@gmail.com).'
  }
  if (campo === 'mensaje') {
    if (texto.length < 10) return 'Cuéntanos un poco más (mínimo 10 caracteres).'
    if (texto.length > 2000) return 'El mensaje es demasiado largo (máximo 2000 caracteres).'
  }
  return ''
}

// Mientras se escribe: el teléfono no acepta letras y el nombre no acepta números
function limpiarAlEscribir(campo, valor) {
  if (campo === 'telefono') return valor.replace(/[^\d\s+()-]/g, '')
  if (campo === 'nombre') return valor.replace(/[^\p{L}\s'.-]/gu, '').replace(/\s{2,}/g, ' ')
  return valor
}

export default function Contacto() {
  const [valores, setValores] = useState(VACIO)
  const [errores, setErrores] = useState({})
  // estado: 'listo' | 'enviando' | 'enviado' | 'error'
  const [estado, setEstado] = useState('listo')
  const [aviso, setAviso] = useState('')

  const cambiar = (evento) => {
    const { name, value } = evento.target
    const limpio = limpiarAlEscribir(name, value)
    setValores((actual) => ({ ...actual, [name]: limpio }))
    // Si el campo tenía error, se revisa de nuevo mientras escribe (así el error se va al corregirlo)
    if (errores[name]) setErrores((actual) => ({ ...actual, [name]: validarCampo(name, limpio) }))
  }

  const revisar = (evento) => {
    const { name, value } = evento.target
    setErrores((actual) => ({ ...actual, [name]: validarCampo(name, value) }))
  }

  const enviar = async (evento) => {
    evento.preventDefault()
    const formulario = evento.currentTarget

    // Revisar todo antes de enviar
    const nuevosErrores = {}
    for (const campo of Object.keys(VACIO)) {
      const error = validarCampo(campo, valores[campo])
      if (error) nuevosErrores[campo] = error
    }
    setErrores(nuevosErrores)
    const primerError = Object.keys(nuevosErrores)[0]
    if (primerError) {
      formulario.elements[primerError].focus()
      setEstado('listo')
      setAviso('')
      return
    }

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
        setValores(VACIO)
        setErrores({})
      } else {
        setEstado('error')
        setAviso(datos.mensaje)
      }
    } catch {
      setEstado('error')
      setAviso('No pudimos enviar tu mensaje. Intenta de nuevo o escríbenos por WhatsApp.')
    }
  }

  // Propiedades comunes de cada campo (valor, eventos y avisos de error)
  const propsCampo = (campo) => ({
    name: campo,
    id: `contacto-${campo}`,
    value: valores[campo],
    onChange: cambiar,
    onBlur: revisar,
    'aria-invalid': errores[campo] ? 'true' : undefined,
    'aria-describedby': errores[campo] ? `contacto-${campo}-error` : undefined,
  })

  const mensajeError = (campo) => errores[campo] && (
    <span className="contacto__error" id={`contacto-${campo}-error`}>{errores[campo]}</span>
  )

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

        <form className="contacto__form" onSubmit={enviar} noValidate>
          <label htmlFor="contacto-nombre">
            Nombre
            <input type="text" maxLength={100} autoComplete="name" {...propsCampo('nombre')} />
            {mensajeError('nombre')}
          </label>
          <label htmlFor="contacto-telefono">
            <span>
              Teléfono <span className="contacto__opcional">(opcional)</span>
            </span>
            <input
              type="tel"
              inputMode="tel"
              maxLength={20}
              placeholder="+56 9 1234 5678"
              autoComplete="tel"
              {...propsCampo('telefono')}
            />
            {mensajeError('telefono')}
          </label>
          <label htmlFor="contacto-email">
            Email
            <input type="email" maxLength={150} placeholder="nombre@gmail.com" autoComplete="email" {...propsCampo('email')} />
            {mensajeError('email')}
          </label>
          <label htmlFor="contacto-mensaje">
            Mensaje
            <textarea rows="5" maxLength={2000} {...propsCampo('mensaje')} />
            <span className="contacto__contador">{valores.mensaje.length} / 2000</span>
            {mensajeError('mensaje')}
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
