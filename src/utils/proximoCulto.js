const DIAS = ['domingo', 'lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado']
const DURACION_CULTO_MIN = 120 // durante este tiempo se muestra como "en vivo ahora"

const sinTildes = (texto) =>
  String(texto).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

export function proximoCulto(horarios = [], ahora = new Date()) {
  let mejor = null

  for (const h of horarios) {
    const texto = sinTildes(h.dia)
    const dias = DIAS.map((d, i) => (texto.includes(d) ? i : -1)).filter((i) => i >= 0)
    const hora = String(h.hora).match(/(\d{1,2})[:.](\d{2})/)
    if (dias.length === 0 || !hora) continue

    for (const dia of dias) {
      const fecha = new Date(ahora)
      fecha.setHours(Number(hora[1]), Number(hora[2]), 0, 0)
      fecha.setDate(fecha.getDate() + ((dia - ahora.getDay() + 7) % 7))

      const minutosDesdeInicio = (ahora - fecha) / 60000
      const enVivo = minutosDesdeInicio >= 0 && minutosDesdeInicio < DURACION_CULTO_MIN
      if (fecha <= ahora && !enVivo) fecha.setDate(fecha.getDate() + 7)

      const candidato = { ...h, fecha, enVivo }
      // Un culto en vivo siempre gana; si no, el más cercano
      if (
        !mejor ||
        (candidato.enVivo && !mejor.enVivo) ||
        (candidato.enVivo === mejor.enVivo && candidato.fecha < mejor.fecha)
      ) {
        mejor = candidato
      }
    }
  }
  return mejor
}

export function textoDia(fecha, ahora = new Date()) {
  const inicio = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate())
  const dias = Math.round((inicio(fecha) - inicio(ahora)) / 86400000)
  if (dias === 0) return 'Hoy'
  if (dias === 1) return 'Mañana'
  const texto = fecha.toLocaleDateString('es-CL', { weekday: 'long', day: 'numeric', month: 'long' })
  return texto.charAt(0).toUpperCase() + texto.slice(1)
}
