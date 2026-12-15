// =========================================================
// TEXTOS DE LA PÁGINA "PASTORADO"
// Cambia aquí los nombres, textos y fotos. No hace falta tocar el diseño.
//
// FOTOS: guárdalas en src/assets/pastorado/ e impórtalas arriba, por ejemplo:
//   import fotoPastores from '../assets/pastorado/pastores.jpg'
// y luego:  foto: fotoPastores,
// Si no hay foto (foto: null), se muestra un recuadro "pendiente".
// =========================================================
import fotopastores from '../assets/pastorMauricio-PastoraLissette.jpeg'
import FotoElias from '../assets/Diaconos/Elias.jpg'
import FotoAbraham from '../assets/Diaconos/Abraham.jpg'
//import FotoBenjamin from '../assets/Diaconos/Benjamin.jpg'

export const pastorado = {
  // Foto de la cabecera. null = usa la foto del culto.
  cabecera: null,

  bajada: 'Quienes nos guían y sirven a la congregación.',

  // Pastores principales y su mensaje
  principales: {
    nombres: 'Mauricio Barrera / Lissette Moreno',
    cargo: 'Pastores principales',
    foto: fotopastores,
    mensaje: {
      antetitulo: 'Un mensaje de nuestros pastores',
      titulo: '[Título del mensaje pastoral]',
      // Cada texto de la lista es un párrafo
      parrafos: [
        '[Saludo y mensaje de los pastores a quien visita la página: quiénes son, su llamado y la visión que tienen para la iglesia.]',
        '[Segundo párrafo.]',
      ],
      firma: '[Firma de los pastores]',
    },
  },

  // Otros matrimonios pastorales (hoy: uno). Para agregar otro, copia el bloque { ... }.
  // Si la lista queda vacía, la sección no aparece.
  matrimonios: [
    {
      nombres: '[Nombre] y [Nombre]',
      cargo: 'Pastores',
      texto: '[Una o dos líneas sobre ellos: su servicio en la iglesia, áreas a cargo, etc.]',
      foto: null,
    },
  ],

  // Diáconos. Si la lista queda vacía, la sección no aparece.
  diaconos: [
    { nombre: 'Abraham Barrera', cargo: 'Diácono', foto: FotoAbraham },
    { nombre: 'Elías Barrera', cargo: 'Diácono', foto: FotoElias },
    { nombre: 'Benjamín Barrera', cargo: 'Diácono', foto: null },
  ],
}
