export const MAX_CARACTERES_TESTIMONIO = 180

export function limitarTextoTestimonio(texto) {
  if (texto.length <= MAX_CARACTERES_TESTIMONIO) return texto

  const prefijo = texto.slice(0, MAX_CARACTERES_TESTIMONIO - 1)
  const ultimoEspacio = prefijo.lastIndexOf(' ')
  const textoCompleto = prefijo.slice(0, ultimoEspacio > 0 ? ultimoEspacio : prefijo.length)
  return `${textoCompleto.trimEnd()}…`
}

export const testimonios = [
  {
    id: 'muestra-1',
    nombre: 'Abraham Barrera',
    fecha: '23 de junio de 2024',
    texto: 'este este este Este espacio mostrará una historia real compartida por alguien de nuestra comunidad. Aquí se leerá una experiencia personal, publicada con autorización de quien la comparte.',
  },
  {
    id: 'muestra-2',
    nombre: 'Nombre de ejemplo',
    fecha: 'Fecha de ejemplo',
    texto: 'Cada testimonio aprobado podrá inspirar a otras personas y acercarlas a nuestra comunidad.',
  },
  {
    id: 'muestra-3',
    nombre: 'Nombre de ejemplo3',
    fecha: 'Fecha de ejemplo',
    texto: 'Aquí se leerá una experiencia personal, publicada con autorización de quien la comparte.',
  },
  {
    id: 'muestra-4',
    nombre: 'Nombre de ejemplo4',
    fecha: 'Fecha de ejemplo',
    texto: 'Aquí se leerá una experiencia personal, publicada con autorización de quien la comparte.',
  },
  {
    id: 'muestra-5',
    nombre: 'Nombre de ejemplo5',
    fecha: 'Fecha de ejemplo',
    texto: 'Aquí se leerá una experiencia personal, publicada con autorización de quien la comparte.',
  },
]

