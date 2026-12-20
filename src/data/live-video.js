export function parseLiveSnapshot(data, channelId) {
  if (!data || (data.channelId && data.channelId !== channelId)) {
    throw new Error('Los datos generados no corresponden al canal solicitado.')
  }
  if (!data.enVivo) return null
  if (typeof data.id !== 'string' || !data.id) {
    throw new Error('La respuesta de YouTube no incluye el ID del video en vivo.')
  }

  return {
    videoId: data.id,
    title: typeof data.titulo === 'string' ? data.titulo : '',
  }
}
