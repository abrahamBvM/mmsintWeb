// =========================================================
// NOVEDADES (portada)
// Por ahora se editan aquí a mano. Más adelante un administrador solo
// subirá el banner y pegará el enlace de inscripción desde un panel.
//
// BANNERS: cada uno lleva
//   id:         nombre único, sin espacios (ej: 'cena-2026')
//   imagen:     el banner importado arriba (ideal 1600 x 900 px, horizontal 16:9)
//   alt:        qué dice el banner, en una frase (para lectores de pantalla y Google)
//   enlace:     link de inscripción (Google Forms, etc.) o null si no tiene
//   textoBoton: (opcional) por defecto dice 'Inscríbete'
//   hasta:      (opcional) 'AAAA-MM-DD' → el banner se oculta solo después de ese día
//
// FOTOS: guárdalas en src/assets/novedades/ e impórtalas arriba, por ejemplo:
//   import bannerCena from '../assets/novedades/cena-fin-de-ano.jpg'
// y luego:  imagen: bannerCena,
// =========================================================
export const novedades = {
  mostrarProximoCulto: true,

  banners: [
    {
      id: 'cena-fin-de-ano-2026',
      imagen: null, // ← cambia por el banner importado
      alt: 'Cena de fin de año, 31 de diciembre a las 20:00 hrs en el Auditorio Principal',
      enlace: 'https://forms.gle/CAMBIAR', // ← pega aquí el link de inscripción
      textoBoton: 'Inscríbete',
      hasta: '2026-12-31',
    },
    {
      id: 'cena-fin-de-ano-2026',
      imagen: null, // ← cambia por el banner importado
      alt: 'Cena de fin de año, 31 de diciembre a las 20:00 hrs en el Auditorio Principal',
      enlace: 'https://forms.gle/CAMBIAR', // ← pega aquí el link de inscripción
      textoBoton: 'Inscríbete',
      hasta: '2026-12-31',
    },
        {
      id: 'cena-fin-de-ano-2026',
      imagen: null, // ← cambia por el banner importado
      alt: 'Cena de fin de año, 31 de diciembre a las 20:00 hrs en el Auditorio Principal',
      enlace: 'https://forms.gle/CAMBIAR', // ← pega aquí el link de inscripción
      textoBoton: 'Inscríbete',
      hasta: '2026-12-31',
    },
  ],
}
