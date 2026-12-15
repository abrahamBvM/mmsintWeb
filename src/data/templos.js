// =========================================================
// TEXTOS DE LA PÁGINA "NUESTROS TEMPLOS"
// El templo principal usa los datos de src/data/sitio.js
// (dirección, mapa, WhatsApp y horarios), así no se repiten.
//
// FOTOS: guárdalas en src/assets/templos/ e impórtalas arriba, por ejemplo:
//   import fotoAuditorio from '../assets/templos/auditorio.jpg'
// y luego:  foto: fotoAuditorio,
// =========================================================
import { sitio } from './sitio.js'

export const templos = {
  // Foto de la cabecera. null = usa la foto del culto.
  cabecera: null,

  bajada: 'Te esperamos con las puertas abiertas.',

  principal: {
    nombre: 'Auditorio Principal',
    etiqueta: 'Templo principal',
    foto: null,
    direccion: sitio.direccion,
    mapa: sitio.mapa,
    whatsapp: sitio.whatsappOracion,
    horarios: sitio.horarios,
  },

  // Muestra un mapa de Google con la dirección del templo principal
  mostrarMapa: true,

  // Otras sedes. Si no hay, deja la lista vacía y la sección no aparece.
  // Ejemplo de una sede:
  // {
  //   nombre: 'Sede Puente Alto',
  //   direccion: 'Calle 123, Puente Alto',
  //   horarios: 'Domingos 11:00 hrs',
  //   mapa: 'https://maps.app.goo.gl/...',
  //   foto: null,
  // },
  sedes: [
    {
      nombre: '[Nombre de la sede 2]',
      direccion: '[Dirección, comuna]',
      horarios: '[Días y horarios, ej: Domingos 11:00 hrs]',
      mapa: '#', // enlace de Google Maps (Compartir → Copiar enlace)
      foto: null,
    },
    {
      nombre: '[Nombre de la sede 3]',
      direccion: '[Dirección, comuna]',
      horarios: '[Días y horarios]',
      mapa: '#',
      foto: null,
    },
  ],
}
