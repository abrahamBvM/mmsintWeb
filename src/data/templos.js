// =========================================================
// TEXTOS DE LA PÁGINA "NUESTROS TEMPLOS"
// El templo principal usa los datos de src/data/sitio.js
// (dirección, mapa, WhatsApp y horarios), así no se repiten.
//
// FOTOS DE TEMPLOS: guárdalas en src/assets/templos/ e impórtalas arriba:
//   import fotoAuditorio from '../assets/templos/auditorio.webp'
// y luego:  foto: fotoAuditorio,
//
// FOTOS DE PASTORES: guárdalas en src/assets/pastores/ (~400px, minúsculas,
// sin tildes ni ñ) e impórtalas arriba:
//   import fotoPastorRios from '../assets/pastores/rios-pastor.webp'
// y luego dentro de pastores:  foto: fotoPastorRios,
// Si la cara queda cortada, agrega:  posicionFoto: 'center 20%',
// =========================================================
import { sitio } from './sitio.js'
import FotoAuditorioPrincipal from '../assets/auditorio_principal.webp'
import FotoPastor1 from '../assets/OtrosPastores/pastorJuanMatamala.webp'
import FotoPastora1 from '../assets/OtrosPastores/pastoraKarinGho.webp'
import FotoPastor2 from '../assets/OtrosPastores/pastorMichaelCaceres.webp'
import FotoPastora2 from '../assets/OtrosPastores/pastoraGisselleVega.webp'
import FotoIglesia1 from '../assets/ministerioRiosdeAguaViva.webp'
import FotoIglesia2 from '../assets/ministeriokairos.webp'

import FotoPastor3 from '../assets/OtrosPastores/pastorRosamel.webp'
import FotoPastora3 from '../assets/OtrosPastores/pastoraDoris.webp'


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
      nombre: 'Ministerio Evangelístico Ríos de Agua Viva',
      direccion: "Bernardo O'Higgins 497, Río Claro",
      horarios: 'Miércoles - Viernes / 19:00 hrs (Verano) 18:00 hrs (Invierno)',
      mapa: 'https://maps.app.goo.gl/eP7PD9nWNHqFhqr46',
      foto: FotoIglesia1,
      pastores: [
        { nombre: 'Juan Matamala', cargo: 'Pastor', foto: FotoPastor1 },
        { nombre: 'Karin Gho', cargo: 'Pastora', foto: FotoPastora1 },
      ],
    },
    {
      nombre: 'Ministerio Evangelístico Kairós',
      direccion: 'Calle Quezada con esquina Chorrillos 125, Yumbel',
      horarios: 'Miércoles - Sábados / 19:00 hrs',
      mapa: 'https://maps.app.goo.gl/8GJ5QTY5jfZyfbNcA',
      foto: FotoIglesia2,
      pastores: [
        { nombre: 'Michael Cáceres', cargo: 'Pastor', foto: FotoPastor2 },
        { nombre: 'Gisella Vega', cargo: 'Pastora', foto: FotoPastora2 },
      ],
    },
  ],

  evangelistas: {
    titulo: 'Pastores evangelistas',
    bajada: 'Llevan el mensaje de Jesús a nuevas ciudades y comunidades.',
    personas: [
      { nombre: 'Rosamel Jofre', cargo: 'Pastor evangelista', foto: FotoPastor3 },
      { nombre: 'Doris González', cargo: 'Pastora evangelista', foto: FotoPastora3 },
    ],
  },
}