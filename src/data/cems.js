// DATOS DE LA PÁGINA CEMS (Centro de Estudios Monte Sinaí)
// Aquí se cambian todos los textos de la página, sin tocar Cems.jsx.
//
// Lo que está entre [corchetes] y con pendiente: true se muestra con la
// etiqueta "Por confirmar". Cuando tengas el dato, cambia el texto y
// pon pendiente: false (o borra esa línea).

export const cems = {
  etiqueta: 'Centro de Estudios Monte Sinaí',
  titulo: 'CEMS',
  lema: 'Aprender la Palabra para vivirla y servir.',

  // Dirección del Aula Virtual (Cloudflare).
  // Cuando tengamos el subdominio, cambiar por 'https://aula.mmsint.cl'
  aula: 'https://aula-cems.mmsint.workers.dev',

  quienesSomos: {
    titulo: 'Formación bíblica para la vida y el servicio',
    parrafos: [
      'El Centro de Estudio de Monte Sinaí forma a quienes quieren conocer mejor la Biblia y llevarla a la práctica. Organiza cursos sobre los fundamentos de la fe, el servicio y el carácter cristiano, entre otros temas.',
      'Sus clases, lecturas y actividades ayudan a los estudiantes a conversar sobre lo aprendido, aplicarlo a su vida y prepararse para servir. La formación une el conocimiento de la Palabra con la responsabilidad de vivirla y servir a otros.',
    ],
  },

  // Malla de formación: un objeto por nivel, en orden (los cursos son ascendentes).
  niveles: [
    { nombre: 'Fundamentos', descripcion: 'Entrega las bases bíblicas necesarias para que cada hermano y hermana pueda desarrollar una relación sólida con Dios y crecer en su fe.' },
    { nombre: 'Servicio', descripcion: 'Enseña a crecer y desarrollarse en una vida de adoración y servicio a Dios, poniendo nuestros dones al servicio de los demás.' },
    { nombre: 'Carácter', descripcion: 'Promueve la formación del carácter de Cristo en cada creyente, fortaleciendo su madurez espiritual, integridad y testimonio.' },
    { nombre: 'Propósito del Llamado', descripcion: 'Ayuda a comprender el llamado de Dios, reconocer los dones recibidos y prepararse para cumplir su propósito.' },
    { nombre: 'Pentateuco', descripcion: 'Profundiza en los primeros cinco libros de la Biblia, comprendiendo los orígenes, los pactos de Dios y los fundamentos de su plan de redención.' },
    { nombre: 'Los Evangelios Sinópticos', descripcion: 'Estudia los evangelios de Mateo, Marcos y Lucas, profundizando en la vida, las enseñanzas, el ministerio y la obra redentora de Jesucristo.' },
  ],

  // Tarjetas de "¿Quieres estudiar en CEMS?"
  // icono: 'personas' | 'reloj' | 'inscripcion'
  participar: [
    { icono: 'personas', titulo: '¿Para quién es?', texto: 'Para hermanos y hermanas que pertenecen a nuestro ministerio. Los cursos son ascendentes: se avanza nivel por nivel, desde Fundamentos hasta Los Evangelios Sinópticos.' },
    { icono: 'reloj', titulo: 'Modalidad y horario', texto: 'Se define en cada curso y versión: puede ser presencial, online o híbrida. Los detalles se publican en el Aula Virtual.' },
    { icono: 'inscripcion', titulo: '¿Cómo inscribirse?', texto: 'Si eres de la iglesia, inscríbete de forma presencial. Si vives fuera de Santiago, envía tu solicitud online desde el Aula Virtual.' },
  ],
}
