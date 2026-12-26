// =========================================================
// NOVEDADES (portada)
// Por ahora se editan aquí a mano. Más adelante un administrador solo
// subirá el banner y pegará el enlace de inscripción desde un panel.
//
// Cómo funciona:
//   - Si hay EVENTOS vigentes, el carrusel muestra solo los eventos.
//   - Si no hay ninguno (o ya pasaron todos), muestra los banners de CULTOS.
//
// EVENTOS: cada uno lleva
//   id:         nombre único, sin espacios (ej: 'cena-2026'). No repetir.
//   imagen:     el banner importado arriba (ideal 1600 x 900 px, horizontal 16:9)
//   alt:        qué dice el banner, en una frase (para lectores de pantalla y Google)
//   enlace:     link de inscripción (Google Forms, etc.) o null si no tiene
//   textoBoton: (opcional) por defecto dice 'Inscríbete'
//   hasta:      'AAAA-MM-DD' → el evento se oculta solo después de ese día
//
// CULTOS: banners fijos, sin inscripción ni fecha (id, imagen y alt).
//
// FOTOS: guárdalas en src/assets/ e impórtalas arriba. El nombre del archivo
// en el import tiene que ser EXACTO (mayúsculas, extensión .webp/.jpg).
// =========================================================
import bannerCultoRomantico from '../assets/Banners/bannerCultoRomantico.webp'
import bannerCultoMilagros from '../assets/Banners/bannerCultoMilagros.webp'
import bannerCultoFamiliar from '../assets/Banners/bannerCultoFamiliar.webp'

export const novedades = {
  mostrarProximoCulto: true,

  // Banners por defecto: se ven cuando no hay eventos vigentes
  cultos: [
    {
      id: 'culto-romantico',
      imagen: bannerCultoRomantico,
      alt: 'Culto Romántico, miércoles a las 20:00 hrs',
    },
    {
      id: 'culto-milagros',
      imagen: bannerCultoMilagros,
      alt: 'Culto de Milagros, viernes a las 20:00 hrs',
    },
    {
      id: 'culto-familiar',
      imagen: bannerCultoFamiliar,
      alt: 'Culto Familiar, domingo a las 18:30 hrs',
    },
  ],

  /*
  eventos: [
    {
      id: 'cena-fin-de-ano-2026',
      imagen: bannerCultoMilagros,
      alt: 'Cena de fin de año, 31 de diciembre a las 20:00 hrs',
      enlace: 'https://forms.gle/...',
      textoBoton: 'Inscríbete',
      hasta: '2026-12-31',
    },
  ],*/
}