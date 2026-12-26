export const MAX_CARACTERES_TESTIMONIO = 180

export function limitarTextoTestimonio(texto) {
  if (texto.length <= MAX_CARACTERES_TESTIMONIO) return texto

  const prefijo = texto.slice(0, MAX_CARACTERES_TESTIMONIO - 1)
  const ultimoEspacio = prefijo.lastIndexOf(' ')
  const textoCompleto = prefijo.slice(0, ultimoEspacio > 0 ? ultimoEspacio : prefijo.length)
  return `${textoCompleto.trimEnd()}…`
}

// Vacío por ahora: la sección no se muestra hasta tener testimonios reales
export const testimonios = []
