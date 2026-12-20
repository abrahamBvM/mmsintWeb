import { useEffect, useState } from 'react'
import { parseLiveSnapshot } from '../../data/live-video.js'
import { YOUTUBE_CHANNEL_ID } from '../../data/youtube.js'
import './YouTubeLivePlayer.css'

const CACHE_PREFIX = 'youtube-live-player:v1:'
const DEFAULT_CACHE_TTL_MS = 5 * 60 * 1000
const requestsInFlight = new Map()

function cacheKey(channelId) {
  return `${CACHE_PREFIX}${channelId}`
}

function isValidVideo(video) {
  return video === null || (
    video
    && typeof video.videoId === 'string'
    && typeof video.title === 'string'
  )
}

function readCache(channelId) {
  try {
    const stored = window.sessionStorage.getItem(cacheKey(channelId))
    if (!stored) return { found: false }

    const cached = JSON.parse(stored)
    if (
      !cached
      || !Number.isFinite(cached.expiresAt)
      || cached.expiresAt <= Date.now()
      || !isValidVideo(cached.video)
    ) {
      window.sessionStorage.removeItem(cacheKey(channelId))
      return { found: false }
    }

    return { found: true, video: cached.video }
  } catch (error) {
    console.warn('[YouTubeLivePlayer] No se pudo leer la caché de sesión:', error)
    return { found: false }
  }
}

function writeCache(channelId, video, ttlMs) {
  if (!Number.isFinite(ttlMs) || ttlMs <= 0) return

  try {
    window.sessionStorage.setItem(
      cacheKey(channelId),
      JSON.stringify({ video, expiresAt: Date.now() + ttlMs }),
    )
  } catch (error) {
    console.warn('[YouTubeLivePlayer] No se pudo guardar la caché de sesión:', error)
  }
}

async function fetchLiveVideo(channelId, signal) {
  const response = await fetch(`${import.meta.env.BASE_URL}ultimo-en-vivo.json`, {
    cache: 'no-cache',
    signal,
  })
  if (!response.ok) {
    throw new Error('No se pudo leer el estado de YouTube. Revisa que los datos se hayan generado en el build.')
  }

  return parseLiveSnapshot(await response.json(), channelId)
}

function subscribeToRequest(channelId) {
  const key = channelId
  let request = requestsInFlight.get(key)

  if (request && !request.controller.signal.aborted) {
    window.clearTimeout(request.abortTimer)
    request.subscribers += 1
    return request
  }

  const controller = new AbortController()
  request = {
    key,
    controller,
    subscribers: 1,
    abortTimer: null,
    promise: null,
  }
  request.promise = fetchLiveVideo(channelId, controller.signal)
    .finally(() => {
      window.clearTimeout(request.abortTimer)
      if (requestsInFlight.get(key) === request) requestsInFlight.delete(key)
    })

  requestsInFlight.set(key, request)
  return request
}

function unsubscribeFromRequest(request) {
  request.subscribers -= 1
  if (request.subscribers > 0) return

  request.abortTimer = window.setTimeout(() => {
    if (request.subscribers === 0) request.controller.abort()
  }, 0)
}

export default function YouTubeLivePlayer({
  channelId,
  title,
  className = '',
  cacheTtlMs = DEFAULT_CACHE_TTL_MS,
}) {
  const validationError = typeof channelId !== 'string' || !channelId.trim()
    ? 'Falta indicar el ID del canal de YouTube.'
    : channelId !== YOUTUBE_CHANNEL_ID
      ? 'Este reproductor todavía no tiene datos configurados para ese canal.'
      : null
  const ttlKey = Number.isFinite(cacheTtlMs) ? cacheTtlMs : 0
  const [result, setResult] = useState({ channelId: null, ttlKey: null, status: 'loading' })
  const currentResult = validationError
    ? { status: 'error', message: validationError }
    : result.channelId === channelId && result.ttlKey === ttlKey
      ? result
      : { status: 'loading' }
  const containerClassName = ['youtube-live-player', className].filter(Boolean).join(' ')

  useEffect(() => {
    let active = true
    if (validationError) {
      return () => {
        active = false
      }
    }

    const useCache = Number.isFinite(cacheTtlMs) && cacheTtlMs > 0
    const cached = useCache ? readCache(channelId) : { found: false }
    if (cached.found) {
      Promise.resolve(cached.video).then((video) => {
        if (!active) return
        setResult({
          channelId,
          ttlKey,
          status: video ? 'live' : 'offline',
          video,
        })
      })
      return () => {
        active = false
      }
    }

    const request = subscribeToRequest(channelId)
    request.promise
      .then((video) => {
        if (!active) return
        writeCache(channelId, video, cacheTtlMs)
        setResult({
          channelId,
          ttlKey,
          status: video ? 'live' : 'offline',
          video,
        })
      })
      .catch((error) => {
        if (!active || error.name === 'AbortError') return
        setResult({
          channelId,
          ttlKey,
          status: 'error',
          message: error.message || 'No se pudo verificar la transmisión en vivo.',
        })
      })

    return () => {
      active = false
      unsubscribeFromRequest(request)
    }
  }, [channelId, cacheTtlMs, ttlKey, validationError])

  return (
    <section className={containerClassName}>
      {title && <h2 className="youtube-live-player__heading">{title}</h2>}

      {currentResult.status === 'loading' && (
        <div
          className="youtube-live-player__status youtube-live-player__status--loading"
          role="status"
          aria-live="polite"
        >
          Buscando transmisión en vivo…
        </div>
      )}

      {currentResult.status === 'live' && (
        <>
          <div className="youtube-live-player__embed">
            <iframe
              src={`https://www.youtube.com/embed/${currentResult.video.videoId}?autoplay=0`}
              title={currentResult.video.title || title || 'Transmisión en vivo'}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            />
          </div>
          {currentResult.video.title && (
            <p className="youtube-live-player__video-title">{currentResult.video.title}</p>
          )}
        </>
      )}

      {currentResult.status === 'offline' && (
        <p className="youtube-live-player__status" role="status" aria-live="polite">
          No hay transmisión en vivo en este momento.
        </p>
      )}

      {currentResult.status === 'error' && (
        <p className="youtube-live-player__status youtube-live-player__status--error" role="alert">
          {currentResult.message}
        </p>
      )}
    </section>
  )
}
