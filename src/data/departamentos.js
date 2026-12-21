// =========================================================
// DEPARTAMENTOS
// Cada departamento tiene su propia página en /departamentos/<slug>,
// armada con la misma plantilla (src/pages/Departamento.jsx).
// Para agregar uno nuevo, copia un bloque { ... } completo y cambia sus datos.
//
// slug: el nombre en la dirección → sin tildes, sin espacios, en minúsculas.
// resumen: texto corto para la tarjeta en la lista de departamentos.
// lema: frase bajo el título en la página del departamento.
// foto: foto grupal (se usa en la cabecera y en la tarjeta). null = foto del culto.
// descripcion: cada texto de la lista es un párrafo de "¿Quiénes somos?".
// lider.whatsapp: número con código de país, sin + ni espacios (ej: '56912345678').
//   Si está vacío, el botón "Quiero participar" lleva al formulario de contacto.
// galeria: fotos de "Momentos". Si está vacía, se muestran recuadros "pendiente".
//
// FOTOS: guárdalas en src/assets/departamentos/ e impórtalas aquí arriba, por ejemplo:
//   import fotoJovenes from '../assets/departamentos/jovenes.jpg'
//   import jovenes1 from '../assets/departamentos/jovenes-1.jpg'
// y úsalas:  foto: fotoJovenes,   galeria: [jovenes1, jovenes2, ...],
// =========================================================
import danzabanner from '../assets/Banners/danza.png'
import alabanzabanner from '../assets/Banners/alabanza.jpg'
import fotoLiderMujeres1 from '../assets/Lideres/BarbaraRojas.jpg'
import fotoLiderMujeres2 from '../assets/Lideres/DelfinaMoya.jpg'
import fotoLiderNiños from '../assets/Lideres/CarlaMoreno.jpg'
import fotoLiderMisericordia from '../assets/Lideres/PaolaDunstan.jpg'
import fotoLiderProducción from '../assets/Diaconos/Elias.jpg'
import fotoLiderProtocolo from '../assets/Lideres/PastoraLissetteMoreno.jpg'
import fotoLiderAlabanza from '../assets/Diaconos/Abraham.jpg'
import FotoLiderJovenes from '../assets/Diaconos/Benjamin.jpg'


export const departamentos = [
  {
    slug: 'jovenes',
    nombre: 'Jóvenes',
    resumen: 'Jóvenes de 14 a 27 años que aprenden juntos a seguir a Jesús y a servir.',
    lema: 'Una familia que crece en Jesús y sirve hoy. « 1 Timoteo 4:12 »',
    foto: null,
    cuando: 'Sábados 18:00 hrs',
    donde: 'Auditorio Principal',
    paraQuien: 'Desde 13 a 27 años',
    descripcion: [
      'El Ministerio Juvenil de Ministerios Monte Sinaí Internacional es una familia donde los jóvenes aprenden juntos a seguir a Jesús.\
      En sus encuentros estudian la Palabra, oran y conversan sobre cómo aplicar el evangelio a sus decisiones y relaciones. ',
      'Reciben orientación para crecer en la fe, descubrir sus dones y ponerlos en práctica al servir en distintas áreas y proyectos de la iglesia.\
      El compañerismo se vive al acompañarse y aprender a cumplir juntos los compromisos que asumen.',
    ],
    lider: { nombre: 'Benjamín Barrera', foto: FotoLiderJovenes, whatsapp: '' },
    galeria: [],
  },
  {
    slug: 'mujeres',
    nombre: 'Mujeres',
    resumen: 'Mujeres que estudian la Palabra, oran y se apoyan en cada etapa de la vida.',
    lema: 'Juntas en la fe, cerca en la vida.',
    foto: null,
    cuando: 'Jueves - 20:00 hrs',
    donde: 'Auditorio Principal',
    paraQuien: '15 años en adelante',
    descripcion: [
      'Mujeres de Reino es el área de mujeres de Monte Sinaí. Sus integrantes se reúnen para estudiar la Palabra, orar y conversar sobre cómo vivir la fe en sus hogares.\
      En esos encuentros se apoyan en distintas etapas de la vida, fortalecen la unidad del grupo y comparten herramientas para cuidar y fortalecer a sus familias.',
      'El estudio bíblico y el apoyo mutuo les ayudan a crecer en unidad y a cuidar sus relaciones en casa.'],
    lideres: [
      { nombre: 'Bárbara Rojas', foto: fotoLiderMujeres1, whatsapp: '' },
      { nombre: 'Delfina Moya', foto: fotoLiderMujeres2, whatsapp: '' },
    ],
    galeria: [],
  },
  {
    slug: 'ninos',
    nombre: 'Niños',
    resumen: 'Historias de la Biblia, juegos y actividades para que los niños conozcan a Jesús.',
    lema: 'Pequeños pasos para conocer a Jesús.',
    foto: null,
    cuando: 'Domingo - Durante el culto',
    donde: 'Auditorio Principal',
    paraQuien: '5 a 9 años',
    descripcion: [
      'El Departamento de Niños acompaña a los más pequeños mientras descubren quién es Jesús y cuánto los ama. El equipo combina historias de la Biblia con juegos,\
      conversaciones y actividades dinámicas acordes a cada edad. Así los niños aprenden jugando, hacen preguntas y descubren formas sencillas de vivir lo que aprendieron. ',
      'El equipo también acompaña a las familias en esa tarea. El equipo cultiva un ambiente de respeto donde los niños pueden participar, hacer preguntas y aprender a cuidar unos de otros.'],
    lider: { nombre: 'Carla Moreno', foto: fotoLiderNiños, whatsapp: '' },
    galeria: [],
  },
  {
    slug: 'misericordia',
    nombre: 'Misericordia',
    resumen: 'Acompañamos y apoyamos a quienes atraviesan momentos difíciles.',
    lema: 'El amor de Jesús se nota en el cuidado.',
    foto: null,
    cuando: 'Domingo - 17:00 hrs',
    donde: 'Auditorio Principal',
    paraQuien: '15 años en adelante',
    descripcion: [
      'El Departamento de Misericordia acompaña a personas que atraviesan momentos difíciles. Su equipo escucha, identifica junto a ellas qué apoyo necesitan\
      y coordina ayuda cuando está a su alcance. También acompaña a quienes necesitan ser escuchados o no quieren pasar solos por una dificultad.',
      'Su manera de servir busca mostrar el amor de Jesús con respeto y cercanía. Su compromiso es tratar a cada persona con dignidad y actuar con responsabilidad al organizar la ayuda.'],
    lider: { nombre: 'Paola Dunstan', foto: fotoLiderMisericordia, whatsapp: '' },
    galeria: [],
  },
  {
    slug: 'alabanza',
    nombre: 'Alabanza',
    resumen: 'Música y canto para ayudar a toda la iglesia a adorar a Dios.',
    lema: 'Una iglesia que canta para honrar a Jesús.',
    foto: alabanzabanner,
    posicionFoto: 'center 58%',
    cuando: 'Jueves - 20:00 hrs',
    donde: 'Auditorio Principal',
    paraQuien: '8 años en adelante',
    descripcion: [
      'El equipo de Alabanza sirve a la iglesia a través de la música y el canto. Sus integrantes eligen canciones, ensayan con voces e instrumentos y coordinan con Producción para preparar las reuniones.',
      'Su propósito es ayudar a que toda la congregación pueda cantar, dar gracias a Dios y centrar su atención en Jesús. Voces, instrumentos y equipo técnico se escuchan y se apoyan para servir juntos con responsabilidad.'],
    lideres: [
      { nombre: 'Abraham Barrera', foto: fotoLiderAlabanza, whatsapp: '' },
    ],
    galeria: [],
  },
  {
    slug: 'servicio',
    nombre: 'Servicio',
    resumen: 'Cafetería, preparación de espacios y apoyo práctico en cada encuentro.',
    lema: 'Servir con alegría, también cuando nadie ve.',
    foto: null,
    cuando: 'Domingo - 17:00 hrs',
    donde: 'Auditorio Principal',
    paraQuien: '15 años en adelante',
    descripcion: [
      'El Departamento de Servicio se ocupa de las tareas prácticas de las reuniones y actividades de Monte Sinaí. Su equipo prepara los espacios, organiza lo necesario y apoya a otras áreas.',
      'Con ese trabajo, el equipo se encarga de la cafetería, las cenas y otras actividades de alimentación del ministerio, cuida a las personas y ayuda a que cada encuentro se desarrolle con orden.'],
    lider: { nombre: 'Pastor Jonathan Barrera', foto: null, whatsapp: '' },
    galeria: [],
  },
  {
    slug: 'produccion',
    nombre: 'Producción',
    resumen: 'Sonido, imagen y transmisiones para que el mensaje llegue a todos.',
    lema: 'Cada detalle ayuda a que el mensaje llegue.',
    foto: null,
    cuando: 'Todos los cultos',
    donde: 'Auditorio Principal',
    paraQuien: '15 años en adelante',
    descripcion: [
      'El equipo de Producción trabaja detrás de escena para que el mensaje se escuche y se vea con claridad. Apoya las reuniones con sonido e imagen, prepara materiales y coordina las transmisiones.',
      'Así, quienes están en la sala y quienes siguen la reunión desde casa pueden participar y escuchar la enseñanza. El equipo se coordina con quienes sirven en la reunión y cuida los detalles que ayudan a comunicar el mensaje con claridad.'],
    lider: { nombre: 'Elías Barrera', foto: fotoLiderProducción, whatsapp: '' },
    galeria: [],
  },
    {
    slug: 'danza',
    nombre: 'Danza',
    resumen: 'Adoración a través de la expresión corporal, junto al equipo de alabanza.',
    lema: 'Adoración en movimiento.',
    foto: danzabanner,
    posicionFoto: 'center 90%',
    cuando: 'Sábados - 10:00 hrs',
    donde: 'Auditorio Principal',
    paraQuien: '8 años en adelante',
    descripcion: [
      'El equipo de Danza sirve a la iglesia a través de la expresión corporal. Sus integrantes ensayan en equipo y están presentes en cada culto, trabajando juntos con alabanza\
      y se integran en actividades de la congregación.',
      'Con lo que preparan buscan expresar gratitud a Dios y aportar al momento de alabanza y adoración.'],
    lider: { nombre: 'Pastora Carla Fuentes', foto: null, whatsapp: '' },
    galeria: [],
  },
    {
    slug: 'protocolo',
    nombre: 'Protocolo',
    resumen: 'Recibimos y orientamos a cada persona que llega a Monte Sinaí Internacional.',
    lema: 'Cada persona es recibida como en familia.',
    foto: null,
    cuando: 'Todos los cultos',
    donde: 'Auditorio Principal',
    paraQuien: '15 años en adelante',
    descripcion: [
      'El equipo de Protocolo recibe y orienta a quienes llegan a Monte Sinaí. Sus integrantes ayudan a encontrar asiento, responden preguntas y guían a quien visita la iglesia por primera vez.\
      También se coordinan con otros equipos para facilitar los accesos y ayudar a que las reuniones se desarrollen con orden.',
      'Su manera de recibir a cada persona expresa la cercanía y el cuidado de una iglesia que quiere ser familia.'],
    lider: { nombre: 'Pastora Lissette Moreno', foto: fotoLiderProtocolo, whatsapp: '' },
    galeria: [],
  },
]
