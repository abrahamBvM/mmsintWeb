// Runtime validation coverage for the generated YouTube live snapshot.
import assert from 'node:assert/strict'
import test from 'node:test'
import { parseLiveSnapshot } from '../src/data/live-video.js'
import { YOUTUBE_CHANNEL_ID } from '../src/data/youtube.js'

const channelId = YOUTUBE_CHANNEL_ID

test('maps an active live snapshot to an embeddable video', () => {
  assert.deepEqual(
    parseLiveSnapshot({
      channelId,
      enVivo: true,
      id: 'video-id',
      titulo: 'Servicio en vivo',
    }, channelId),
    { videoId: 'video-id', title: 'Servicio en vivo' },
  )
})

test('returns no video when the channel is offline', () => {
  assert.equal(parseLiveSnapshot({ channelId, enVivo: false }, channelId), null)
})

test('accepts existing snapshots that predate channel metadata', () => {
  assert.deepEqual(
    parseLiveSnapshot({ enVivo: true, id: 'legacy-video', titulo: 'Servicio' }, channelId),
    { videoId: 'legacy-video', title: 'Servicio' },
  )
})

test('rejects snapshots for another channel', () => {
  assert.throws(
    () => parseLiveSnapshot({ channelId: 'different-channel' }, channelId),
    /no corresponden al canal solicitado/,
  )
})

test('rejects an active snapshot without a video ID', () => {
  assert.throws(
    () => parseLiveSnapshot({ channelId, enVivo: true }, channelId),
    /no incluye el ID del video en vivo/,
  )
})
