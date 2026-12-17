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
//import fotoLiderMujeres2 from '../assets/Lideres/DelfinaMoya.jpeg'
import fotoLiderNiños from '../assets/Lideres/PastoraLissetteMoreno.jpg'
import fotoLiderMisericordia from '../assets/Lideres/PaolaDunstan.jpg'
import fotoLiderProducción from '../assets/Diaconos/Elias.jpg'
import fotoLiderProtocolo from '../assets/Lideres/PaolaDunstan.jpg'
import fotoLiderAlabanza from '../assets/Diaconos/Abraham.jpg'

export const departamentos = [
  {
    slug: 'jovenes',
    nombre: 'Jóvenes',
    resumen: 'Pre adolescentes y jóvenes. Descripción POR DEFINIR.',
    lema: '[Frase que identifique al grupo, su lema o versículo]',
    foto: null,
    cuando: 'Sábados 18:00 hrs',
    donde: 'Auditorio Principal',
    paraQuien: '[Para quién]',
    descripcion: [
      '[Misión del departamento: qué hacen, qué buscan y cómo se vive una reunión.]',
      '[Segundo párrafo: actividades habituales, retiros, campamentos, servicio.]',
    ],
    lider: { nombre: 'Benjamín Barrera', foto: null, whatsapp: '' },
    galeria: [],
  },
  {
    slug: 'mujeres',
    nombre: 'Mujeres',
    resumen: 'Descripción POR DEFINIR.',
    lema: '[Lema o versículo]',
    foto: null,
    cuando: '[Día y hora]',
    donde: 'Auditorio Principal',
    paraQuien: '[Para quién]',
    descripcion: ['[Misión del departamento.]', '[Actividades habituales.]'],
    lideres: [
      { nombre: 'Bárbara Rojas', foto: fotoLiderMujeres1, whatsapp: '' },
      { nombre: 'Delfina Moya', foto: null, whatsapp: '' },
    ],
    galeria: [],
  },
  {
    slug: 'ninos',
    nombre: 'Niños',
    resumen: 'Descripción POR DEFINIR.',
    lema: '[Lema o versículo]',
    foto: null,
    cuando: '[Día y hora]',
    donde: 'Auditorio Principal',
    paraQuien: '[Edades]',
    descripcion: ['[Misión del departamento.]', '[Actividades habituales.]'],
    lider: { nombre: 'Pastora Lissette Moreno', foto: fotoLiderNiños, whatsapp: '' },
    galeria: [],
  },
  {
    slug: 'misericordia',
    nombre: 'Misericordia',
    resumen: 'Descripción POR DEFINIR.',
    lema: '[Lema o versículo]',
    foto: null,
    cuando: '[Día y hora]',
    donde: 'Auditorio Principal',
    paraQuien: '[Para quién]',
    descripcion: ['[Misión del departamento.]', '[Actividades habituales.]'],
    lider: { nombre: 'Paola Dunstan', foto: fotoLiderMisericordia, whatsapp: '' },
    galeria: [],
  },
  {
    slug: 'alabanza',
    nombre: 'Alabanza',
    resumen: 'Descripción POR DEFINIR.',
    lema: '[Lema o versículo]',
    foto: alabanzabanner,
    posicionFoto: 'center 58%',
    cuando: '[Día y hora de ensayo]',
    donde: 'Auditorio Principal',
    paraQuien: '[Para quién]',
    descripcion: ['[Misión del departamento.]', '[Actividades habituales.]'],
    lideres: [
      { nombre: 'Abraham Barrera', foto: fotoLiderAlabanza, whatsapp: '' },
      { nombre: 'Benjamín Barrera', foto: null, whatsapp: '' },
    ],
    galeria: [],
  },
  {
    slug: 'servicio',
    nombre: 'Servicio',
    resumen: 'Cafetería, servidores y más. Descripción POR DEFINIR.',
    lema: '[Lema o versículo]',
    foto: null,
    cuando: '[Día y hora]',
    donde: 'Auditorio Principal',
    paraQuien: '[Para quién]',
    descripcion: ['[Misión del departamento: cafetería, servidores, etc.]', '[Actividades habituales.]'],
    lider: { nombre: 'Pastor Jonathan Barrera', foto: null, whatsapp: '' },
    galeria: [],
  },
  {
    slug: 'produccion',
    nombre: 'Producción',
    resumen: 'Descripción POR DEFINIR.',
    lema: '[Lema o versículo]',
    foto: null,
    cuando: '[Día y hora]',
    donde: 'Auditorio Principal',
    paraQuien: '[Para quién]',
    descripcion: ['[Misión del departamento: sonido, transmisión, diseño, etc.]', '[Actividades habituales.]'],
    lider: { nombre: 'Elías Barrera', foto: fotoLiderProducción, whatsapp: '' },
    galeria: [],
  },
    {
    slug: 'danza',
    nombre: 'Danza',
    resumen: 'Descripción POR DEFINIR.',
    lema: '[Lema o versículo]',
    foto: danzabanner,
    posicionFoto: 'center 90%',
    cuando: '[Día y hora]',
    donde: 'Auditorio Principal',
    paraQuien: '[Para quién]',
    descripcion: ['[Misión del departamento: sonido, transmisión, diseño, etc.]', '[Actividades habituales.]'],
    lider: { nombre: 'Pastora Carla Fuentes', foto: null, whatsapp: '' },
    galeria: [],
  },
    {
    slug: 'protocolo',
    nombre: 'Protocolo',
    resumen: 'Descripción POR DEFINIR.',
    lema: '[Lema o versículo]',
    foto: null,
    cuando: '[Día y hora]',
    donde: 'Auditorio Principal',
    paraQuien: '[Para quién]',
    descripcion: ['[Misión del departamento: sonido, transmisión, diseño, etc.]', '[Actividades habituales.]'],
    lider: { nombre: 'Paola Dunstan', foto: fotoLiderProtocolo, whatsapp: '' },
    galeria: [],
  },
]
