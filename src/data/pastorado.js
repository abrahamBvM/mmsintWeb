import fotoPastoresPrincipales from '../assets/PastorMauricio-PastoraLissette.webp'
import FotoElias from '../assets/Diaconos/Elias.webp'
import FotoAbraham from '../assets/Diaconos/Abraham.webp'
import FotoBenjamin from '../assets/Diaconos/Benjamin.webp'
import fotoEquipoPastoral from '../assets/pastorJonathan_pastoraCarla.webp'

export const pastorado = {
  cabecera: null,

  bajada: 'Quienes nos guían y sirven a la congregación.',

  principales: {
    nombres: 'Mauricio Barrera y Lissette Moreno',
    cargo: 'Pastores principales',
    foto: fotoPastoresPrincipales,
    mensaje: {
      antetitulo: 'Un mensaje de nuestros pastores',
      titulo: 'Una iglesia para crecer y servir',
      parrafos: [
        '¡Bienvenido a Monte Sinaí! Somos Mauricio Barrera y Lissette Moreno. Nos alegra que estés aquí.\
        Jesús nos llamó a alimentar, cuidar y proteger a las personas que nos ha confiado.\
        Por eso enseñamos la Palabra y te acompañamos para que crezcas en tu relación con Dios y te prepares para servir, compartiendo con otros lo que has recibido.',
        'Somos parte del cuerpo de Cristo. Junto a otras iglesias, queremos extender el Reino de Dios y ayudar a más personas a seguir a Jesús.\
        Si un día nos visitas, nos encantará conocerte.',
      ],
      firma: 'Con cariño, Pastores Mauricio y Lissette',
    },
  },

  matrimonios: [
    {
      nombres: 'Jonathan Barrera y Carla Fuentes',
      cargo: 'Pastores',
      texto: 'Jonathan Barrera y Carla Fuentes son fundadores, directores y pastores de Ministerios Monte Sinaí Internacional,\
      con una trayectoria de servicio que ha guiado a muchos a la fe en Jesucristo.\
      Son pastores visionarios que trabajan junto a las nuevas generaciones, y como iglesia los honramos por su fidelidad desde los inicios y el legado que han dejado.',
      foto: fotoEquipoPastoral,
    },
  ],

  diaconos: [
    { nombre: 'Abraham Barrera', cargo: 'Diácono', foto: FotoAbraham },
    { nombre: 'Elías Barrera', cargo: 'Diácono', foto: FotoElias },
    { nombre: 'Benjamín Barrera', cargo: 'Diácono', foto: FotoBenjamin },
  ],
}
