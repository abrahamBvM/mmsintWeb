import fotoPastoresPrincipales from '../assets/PastorMauricio-PastoraLissette.jpeg'
import FotoElias from '../assets/Diaconos/Elias.jpg'
import FotoAbraham from '../assets/Diaconos/Abraham.jpg'
//import FotoBenjamin from '../assets/Diaconos/Benjamin.jpg'
import fotoEquipoPastoral from '../assets/pastorJonathan_pastoraCarla.jpg'

export const pastorado = {
  cabecera: null,

  bajada: 'Quienes nos guían y sirven a la congregación.',

  principales: {
    nombres: 'Mauricio Barrera y Lissette Moreno',
    cargo: 'Pastores principales',
    foto: fotoPastoresPrincipales,
    mensaje: {
      antetitulo: 'Un mensaje de nuestros pastores',
      titulo: '[Título del mensaje pastoral]',
      parrafos: [
        '[Saludo y mensaje de los pastores a quien visita la página: quiénes son, su llamado y la visión que tienen para la iglesia.]',
        '[Segundo párrafo.]',
      ],
      firma: '[Firma de los pastores]',
    },
  },

  matrimonios: [
    {
      nombres: 'Jonathan Barrera y Carla Fuentes',
      cargo: 'Pastores',
      texto: '[Una o dos líneas sobre ellos: su servicio en la iglesia, áreas a cargo, etc.]',
      foto: fotoEquipoPastoral,
    },
  ],

  diaconos: [
    { nombre: 'Abraham Barrera', cargo: 'Diácono', foto: FotoAbraham },
    { nombre: 'Elías Barrera', cargo: 'Diácono', foto: FotoElias },
    { nombre: 'Benjamín Barrera', cargo: 'Diácono', foto: null },
  ],
}
