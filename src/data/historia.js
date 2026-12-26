// =========================================================
// TEXTOS DE LA PÁGINA "NUESTRA HISTORIA"
// Cambia aquí los textos, años y fotos. No hace falta tocar el diseño.
//
// FOTOS: guárdalas en src/assets/historia/ e impórtalas arriba, por ejemplo:
//   import fotoPrimerTemplo from '../assets/historia/primer-templo.webp'
// y luego en el hito:  imagen: fotoPrimerTemplo,
// Si un hito no tiene foto (imagen: null), se muestra un recuadro "pendiente".
// =========================================================
import fotoComienzos from '../assets/comienzos.webp'
import temploAdquirido from '../assets/temploAdquirido.webp'
import temploConstruccion from '../assets/temploConstruccion.webp'
import cambioPjuridica from '../assets/cambioPjuridica.webp'
import iglesiasBajoCobertura from '../assets/iglesiasBajoC.webp'
import culto from '../assets/culto.webp'
export const historia = {
  // Foto de la cabecera de esta página. null = usa la foto del culto.
  // Para usar otra: impórtala arriba y pon su nombre aquí, ej: cabecera: fotoCabecera,
  cabecera: null,
  bajada: ' ',

  intro: {
    titulo: 'Cómo empezó todo',
    texto: 'El 31 de mayo de 2008 abrimos las puertas de una pequeña iglesia en Av. Lo Martínez 942, comuna de El Bosque. El local medía apenas 4 × 8 metros. Desde el primer día oramos para que Dios nos guiara al escoger su nombre. Después de esa oración, recibimos Éxodo 24:16, el pasaje que habla de la gloria de Dios sobre el monte Sinaí. El pastor Juan Moya daba cobertura al templo Olam de las Asambleas de Dios, dirigido por la pastora María Elena Araya. Juntos ordenaron a los pastores Mauricio Barrera y Lissette Moreno. Así comenzamos la tarea de levantar esta iglesia y mantener sus puertas abiertas para cada persona que necesita de Jesús.',
  },

  versiculo: {
    texto: '«Y la gloria de Jehová reposó sobre el monte Sinaí…»',
    cita: 'Éxodo 24:16, Reina-Valera 1960',
  },

  // Línea de tiempo, de lo más antiguo a lo más reciente.
  // antigua: true → la foto se ve en blanco y negro
  // actual: true  → el punto de la línea se marca en celeste (para el último, "Hoy")
  hitos: [
    {
      anio: '2008',
      titulo: 'Los primeros pasos',
      texto: 'El 31 de mayo de 2008 abrimos las puertas de una pequeña iglesia en Av. Lo Martínez 942, comuna de El Bosque.',
      imagen: fotoComienzos,
      antigua: true,
    },
     {
      anio: '2014',
      titulo: 'Templo propio',
      texto: 'En 2014, Monte Sinaí vivió un momento decisivo para su historia. Ese año se concretó la compra del terreno ubicado en Avenida Lo Martínez 942. Fue un paso de fe que abrió una nueva etapa para el ministerio y marcó su crecimiento hasta hoy.',
      imagen: temploAdquirido,
      antigua: true,
    },
    {
      anio: '2015',
      titulo: 'Crecimiento',
      texto: 'En 2015 dimos el siguiente paso: comenzamos a construir el templo que hoy es nuestra casa. Hasta entonces, nos reuníamos en un espacio de apenas cuatro metros por ocho. La construcción abrió una nueva etapa para Monte Sinaí y marcó el comienzo de la ampliación de nuestra casa central.',
      imagen: temploConstruccion,
      antigua: true,
    },
    {
      anio: '2019',
      titulo: 'Una nueva etapa',
      texto: 'En 2019 solicitamos a nuestra cobertura, de manera ordenada, salir con su bendición de las Asambleas de Dios. Después de 11 años juntos, dimos el paso hacia la formación de Ministerios Monte Sinaí Chile.',
      imagen: cambioPjuridica,
      antigua: true,
    },
    {
      anio: '2019',
      titulo: 'Expansión',
      texto: 'Meses más tarde asumimos la cobertura de dos iglesias del sur de Chile: una en Yumbel y otra en Río Claro, a unos 20 kilómetros de distancia entre ellas. También nombramos pastores evangelistas en Concepción. Seguimos trabajando para llevar el evangelio a más personas.',
      imagen: iglesiasBajoCobertura,
      antigua: true,
    },
    {
      anio: 'Hoy',
      titulo: 'Monte Sinaí Internacional',
      texto: 'En 2026, junto al directorio, decidimos dar un nuevo paso: pasar de Ministerios Monte Sinaí Chile a Ministerios Monte Sinaí Internacional. Hemos visto cómo lo que creemos que Dios nos prometió se ha ido cumpliendo paso a paso.',
      imagen: culto,
      actual: true,
    },
  ],

  // Franja de cifras al final
  cifras: [
    { numero: '18', texto: 'años de ministerio' },
    { numero: '3', texto: 'templos' },
    { numero: '7', texto: 'departamentos' },
    { numero: '3', texto: 'cultos por semana' },
  ],
}
