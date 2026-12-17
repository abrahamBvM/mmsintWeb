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
import FotoAuditorioPrincipal from '../assets/auditorio_principal.jpg'

export const templos = {
  cabecera: null,

  bajada: 'Te esperamos con las puertas abiertas.',

  principal: {
    nombre: 'Auditorio Principal',
    etiqueta: 'Templo principal',
    foto: FotoAuditorioPrincipal,
    direccion: sitio.direccion,
    mapa: sitio.mapa,
    whatsapp: sitio.whatsappOracion,
    horarios: sitio.horarios,
  },

  mostrarMapa: true,

  sedes: [
    {
      nombre: '[Nombre de la sede 2]',
      direccion: '[Dirección, comuna]',
      horarios: '[Días y horarios, ej: Domingos 11:00 hrs]',
      mapa: '#', 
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
