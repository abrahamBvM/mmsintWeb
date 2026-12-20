// =========================================================
// ÚLTIMA TRANSMISIÓN EN VIVO DE YOUTUBE
// Consulta la API de YouTube y guarda el resultado en
// public/ultimo-en-vivo.json, que la página lee para mostrar la tarjeta.
//
// Se ejecuta solo antes de "npm run dev" y "npm run build".
// También puedes ejecutarlo a mano con:  npm run youtube
//
// Necesita la clave en el archivo .env (en la raíz del proyecto):
//   YOUTUBE_API_KEY=tu_clave
// Si falla, NO detiene la página: se muestra una tarjeta de respaldo.
// =========================================================
import { mkdir, writeFile } from 'node:fs/promises'
import { YOUTUBE_CHANNEL_ID } from '../src/data/youtube.js'

const CLAVE = process.env.YOUTUBE_API_KEY?.trim()
const CARPETA = new URL('../public/', import.meta.url)
const SALIDA = new URL('ultimo-en-vivo.json', CARPETA)
const API = 'https://www.googleapis.com/youtube/v3'

// Hace una consulta a la API y devuelve el JSON (o lanza un error claro)
async function pedir(recurso, parametros) {
  const url = new URL(`${API}/${recurso}`)
  for (const [k, v] of Object.entries({ ...parametros, key: CLAVE })) {
    url.searchParams.set(k, v)
  }
  const respuesta = await fetch(url)
  const datos = await respuesta.json()
  if (!respuesta.ok) throw new Error(datos.error?.message || `HTTP ${respuesta.status}`)
  return datos
}

// 1º intento: la lista automática de transmisiones del canal (UULV...). Cuesta 1 unidad.
async function idsDesdeListaEnVivo() {
  const datos = await pedir('playlistItems', {
    part: 'contentDetails',
    playlistId: 'UULV' + YOUTUBE_CHANNEL_ID.slice(2),
    maxResults: 5,
  })
  return datos.items.map((item) => item.contentDetails.videoId)
}

// 2º intento (respaldo): búsqueda de transmisiones terminadas. Cuesta más cuota.
async function idsDesdeBusqueda() {
  const datos = await pedir('search', {
    part: 'id',
    channelId: YOUTUBE_CHANNEL_ID,
    eventType: 'completed',
    type: 'video',
    order: 'date',
    maxResults: 5,
  })
  return datos.items.map((item) => item.id.videoId)
}

async function main() {
  if (!CLAVE) {
    console.warn('[youtube] Falta YOUTUBE_API_KEY en el archivo .env: se usará la tarjeta de respaldo.')
    return
  }

  let ids
  try {
    ids = await idsDesdeListaEnVivo()
  } catch (error) {
    console.warn('[youtube] Lista de transmisiones no disponible, uso la búsqueda:', error.message)
    ids = await idsDesdeBusqueda()
  }
  if (!ids.length) throw new Error('El canal no tiene transmisiones')

  // Detalles de esos videos (título, miniaturas, fecha real de la transmisión)
  const detalles = await pedir('videos', { part: 'snippet,liveStreamingDetails', id: ids.join(',') })
  const porId = Object.fromEntries(detalles.items.map((v) => [v.id, v]))

  // El más reciente que no sea una transmisión programada a futuro
  const video = ids.map((id) => porId[id]).find((v) => v && v.snippet.liveBroadcastContent !== 'upcoming')
  if (!video) throw new Error('Solo hay transmisiones programadas')

  const m = video.snippet.thumbnails
  const resultado = {
    channelId: YOUTUBE_CHANNEL_ID,
    id: video.id,
    titulo: video.snippet.title,
    fecha: video.liveStreamingDetails?.actualStartTime || video.snippet.publishedAt,
    enVivo: video.snippet.liveBroadcastContent === 'live',
    miniatura: (m.maxres || m.standard || m.high || m.medium || m.default).url,
    url: `https://www.youtube.com/watch?v=${video.id}`,
    actualizado: new Date().toISOString(),
  }

  await mkdir(CARPETA, { recursive: true })
  await writeFile(SALIDA, JSON.stringify(resultado, null, 2) + '\n')
  console.log(`[youtube] Último en vivo: ${resultado.titulo}`)
}

main().catch((error) => {
  // No detenemos "npm run dev" ni la publicación: la página mostrará la tarjeta de respaldo
  console.warn('[youtube] No se pudo obtener el último en vivo:', error.message)
})
