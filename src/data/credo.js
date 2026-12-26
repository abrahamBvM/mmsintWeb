// =========================================================
// TEXTOS DE LA PÁGINA "NUESTRO CREDO"
// Cambia aquí los textos. No hace falta tocar el diseño.
// =========================================================
import bannerBiblia from '../assets/Banners/bannerBiblia.webp'


export const credo = {
  // Foto de la cabecera. null = usa la foto del culto.
  // Para usar otra: impórtala arriba (import fotoCredo from '../assets/credo.webp')
  // y pon su nombre aquí:  cabecera: fotoCredo,
  cabecera: bannerBiblia,

  bajada: 'Nuestra fe está edificada sobre la Roca: estas son las verdades que guían nuestro caminar.',

  // Tarjetas principales.
  // icono: uno de estos nombres → biblia, dios, cruz, espiritu, corazon, iglesia, oracion, paloma, libro
  creencias: [
    { icono: 'biblia', titulo: 'La Biblia',
      texto: 'Creemos que la Biblia es la Palabra de Dios, inspirada por Él. Es nuestra regla de fe y guía la vida de la Iglesia. En ella conocemos el plan de salvación, cuyo centro es Jesucristo.',
      cita: '2 Timoteo 3:15–17' },

    { icono: 'dios', titulo: 'Dios',
      texto: 'Creemos en un solo Dios, que existe eternamente en tres personas: Padre, Hijo y Espíritu Santo.',
      cita: 'Deuteronomio 6:4' },

    { icono: 'cruz', titulo: 'Jesucristo',
      texto: 'Creemos que Jesucristo es el Hijo de Dios. Murió por nuestros pecados y resucitó. Solo en Él encontramos salvación, porque es el único mediador entre Dios y la humanidad.',
      cita: '1 Corintios 15:3–4' },

    { icono: 'espiritu', titulo: 'El Espíritu Santo',
      texto: 'Creemos que el Espíritu Santo es Dios. Hoy habita en quienes creen en Cristo, guía a la Iglesia y la fortalece para vivir el evangelio y dar testimonio de Jesús.',
      cita: 'Hechos 1:8' },

    { icono: 'corazon', titulo: 'La salvación',
      texto: 'Creemos que la salvación es un regalo inmerecido de Dios. No la ganamos por nuestras obras: Dios nos la da por gracia, y todo el que pone su fe en Jesucristo la recibe.',
      cita: 'Efesios 2:8–9' },
    
    { icono: 'iglesia', titulo: 'La iglesia',
      texto: 'Creemos que la Iglesia es la comunidad que Jesucristo fundó. Quienes ponen su fe en Él reciben una nueva vida y, en la Iglesia, crecen juntos y aprenden a vivir el propósito de Dios. Como Iglesia, estamos llamados a anunciar el evangelio y hacer discípulos.',
      cita: 'Mateo 16:18  ' },

    { icono: 'iglesia', titulo: 'El llamado y el propósito',
      texto: 'Creemos que Dios llama a cada persona con un propósito. Como Iglesia, nos corresponde acompañar, capacitar y enviar a cada creyente para que cumpla aquello a lo que Dios lo ha llamado.',
      cita: 'Efesios 4:11–12' },

    { icono: 'iglesia', titulo: 'Sacramentos',
      texto: 'Honramos el matrimonio como un pacto delante de Dios. Practicamos el bautismo como una expresión pública de nuestra fe en Jesucristo y celebramos la Santa Cena en memoria de su entrega por nosotros.',
      cita: 'Mateo 19:4–6' },

    { icono: 'iglesia', titulo: 'El arrebatamiento',
      texto: 'Creemos que Jesucristo volverá y arrebatará a su Iglesia, a la que lavó y compró con su propia sangre. No sabemos el día ni la hora, pero tenemos la esperanza de estar con Él para siempre.',
      cita: '1 Tesalonicenses 4:16–17' },
  ],

  // Sección "Más detalle" (se despliega al hacer clic).
  // Si no la quieren, dejen la lista vacía:  detalle: [],
  // Para separar párrafos dentro de un texto, usen una línea en blanco (\n\n).
  detalle: [
    { titulo: 'Las Sagradas Escrituras', texto: '[Texto completo de este punto del credo, con sus citas bíblicas.]' },
    { titulo: 'Un solo Dios verdadero', texto: '[Texto completo de este punto del credo, con sus citas bíblicas.]' },
    { titulo: '[Punto del credo]', texto: '[Texto completo de este punto del credo, con sus citas bíblicas.]' },
    { titulo: '[Punto del credo]', texto: '[Texto completo de este punto del credo, con sus citas bíblicas.]' },
  ],
}
