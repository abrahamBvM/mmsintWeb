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

export const departamentos = [
  {
    slug: 'jovenes',
    nombre: 'Jóvenes',
    resumen: 'Pre adolescentes y jóvenes. Descripción POR DEFINIR.',
    lema: '[Frase que identifique al grupo, su lema o versículo]',
    foto: null,
    cuando: '[Sábados 18:00 hrs]',
    donde: '[Auditorio Principal]',
    paraQuien: '[Pre adolescentes y jóvenes, 12 a 25 años]',
    descripcion: [
      '[Misión del departamento: qué hacen, qué buscan y cómo se vive una reunión.]',
      '[Segundo párrafo: actividades habituales, retiros, campamentos, servicio.]',
    ],
    lider: { nombre: '[Nombre del líder]', foto: null, whatsapp: '' },
    galeria: [],
  },
  {
    slug: 'mujeres',
    nombre: 'Mujeres',
    resumen: 'Descripción POR DEFINIR.',
    lema: '[Lema o versículo]',
    foto: null,
    cuando: '[Día y hora]',
    donde: '[Lugar]',
    paraQuien: '[Para quién]',
    descripcion: ['[Misión del departamento.]', '[Actividades habituales.]'],
    lider: { nombre: '[Nombre de la líder]', foto: null, whatsapp: '' },
    galeria: [],
  },
  {
    slug: 'ninos',
    nombre: 'Niños',
    resumen: 'Descripción POR DEFINIR.',
    lema: '[Lema o versículo]',
    foto: null,
    cuando: '[Día y hora]',
    donde: '[Lugar]',
    paraQuien: '[Edades]',
    descripcion: ['[Misión del departamento.]', '[Actividades habituales.]'],
    lider: { nombre: '[Nombre del líder]', foto: null, whatsapp: '' },
    galeria: [],
  },
  {
    slug: 'misericordia',
    nombre: 'Misericordia',
    resumen: 'Descripción POR DEFINIR.',
    lema: '[Lema o versículo]',
    foto: null,
    cuando: '[Día y hora]',
    donde: '[Lugar]',
    paraQuien: '[Para quién]',
    descripcion: ['[Misión del departamento.]', '[Actividades habituales.]'],
    lider: { nombre: '[Nombre del líder]', foto: null, whatsapp: '' },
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
    donde: '[Lugar]',
    paraQuien: '[Para quién]',
    descripcion: ['[Misión del departamento.]', '[Actividades habituales.]'],
    lider: { nombre: '[Nombre del líder]', foto: null, whatsapp: '' },
    galeria: [],
  },
  {
    slug: 'servicio',
    nombre: 'Servicio',
    resumen: 'Cafetería, servidores y más. Descripción POR DEFINIR.',
    lema: '[Lema o versículo]',
    foto: null,
    cuando: '[Día y hora]',
    donde: '[Lugar]',
    paraQuien: '[Para quién]',
    descripcion: ['[Misión del departamento: cafetería, servidores, etc.]', '[Actividades habituales.]'],
    lider: { nombre: '[Nombre del líder]', foto: null, whatsapp: '' },
    galeria: [],
  },
  {
    slug: 'produccion',
    nombre: 'Producción',
    resumen: 'Descripción POR DEFINIR.',
    lema: '[Lema o versículo]',
    foto: null,
    cuando: '[Día y hora]',
    donde: '[Lugar]',
    paraQuien: '[Para quién]',
    descripcion: ['[Misión del departamento: sonido, transmisión, diseño, etc.]', '[Actividades habituales.]'],
    lider: { nombre: '[Nombre del líder]', foto: null, whatsapp: '' },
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
    donde: '[Lugar]',
    paraQuien: '[Para quién]',
    descripcion: ['[Misión del departamento: sonido, transmisión, diseño, etc.]', '[Actividades habituales.]'],
    lider: { nombre: '[Nombre del líder]', foto: null, whatsapp: '' },
    galeria: [],
  },
    {
    slug: 'protocolo',
    nombre: 'Protocolo',
    resumen: 'Descripción POR DEFINIR.',
    lema: '[Lema o versículo]',
    foto: null,
    cuando: '[Día y hora]',
    donde: '[Lugar]',
    paraQuien: '[Para quién]',
    descripcion: ['[Misión del departamento: sonido, transmisión, diseño, etc.]', '[Actividades habituales.]'],
    lider: { nombre: '[Nombre del líder]', foto: null, whatsapp: '' },
    galeria: [],
  },
]
