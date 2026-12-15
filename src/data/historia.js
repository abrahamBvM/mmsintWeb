// =========================================================
// TEXTOS DE LA PÁGINA "NUESTRA HISTORIA"
// Cambia aquí los textos, años y fotos. No hace falta tocar el diseño.
//
// FOTOS: guárdalas en src/assets/historia/ e impórtalas arriba, por ejemplo:
//   import fotoPrimerTemplo from '../assets/historia/primer-templo.jpg'
// y luego en el hito:  imagen: fotoPrimerTemplo,
// Si un hito no tiene foto (imagen: null), se muestra un recuadro "pendiente".
// =========================================================
import fotoComienzos from '../assets/comienzos.png'

export const historia = {
  // Foto de la cabecera de esta página. null = usa la foto del culto.
  // Para usar otra: impórtala arriba y pon su nombre aquí, ej: cabecera: fotoCabecera,
  cabecera: null,
  bajada: '[Frase que resuma el camino de la iglesia en una línea]',

  intro: {
    titulo: 'Cómo empezó todo',
    texto:
      '[Párrafo de introducción: dónde, cuándo y cómo nació el ministerio. Tres o cuatro líneas que inviten a seguir leyendo la línea de tiempo.]',
  },

  versiculo: {
    texto: '[Versículo o frase que marcó la historia de la iglesia]',
    cita: '[Cita bíblica]',
  },

  // Línea de tiempo, de lo más antiguo a lo más reciente.
  // antigua: true → la foto se ve en blanco y negro
  // actual: true  → el punto de la línea se marca en celeste (para el último, "Hoy")
  hitos: [
    {
      anio: '[AÑO]',
      titulo: 'Los primeros pasos',
      texto: '[Qué pasó: primeras reuniones, en qué casa o lugar, quiénes estaban.]',
      imagen: fotoComienzos,
      antigua: true,
    },
    {
      anio: '[AÑO]',
      titulo: 'El primer templo',
      texto: '[Cuándo tuvieron su primer lugar propio y qué significó.]',
      imagen: null,
      antigua: true,
    },
    {
      anio: '[AÑO]',
      titulo: '[Un hito importante]',
      texto: '[Nuevo nombre, nuevo pastorado, un departamento que nació, etc.]',
      imagen: null,
    },
    {
      anio: 'Hoy',
      titulo: 'Monte Sinaí Internacional',
      texto: '[Dónde están hoy: templos, departamentos, canal, fundación.]',
      imagen: null,
      actual: true,
    },
  ],

  // Franja de cifras al final
  cifras: [
    { numero: '18', texto: 'años de ministerio' },
    { numero: '[N]', texto: 'templos' },
    { numero: '7', texto: 'departamentos' },
    { numero: '3', texto: 'cultos por semana' },
  ],
}
