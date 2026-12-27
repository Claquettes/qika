// Turns the raw samples of the engine into small WAV files, one text at a time.

const MAX_WAITING = 20
const CACHE_BYTES = 64 * 1024 * 1024

/** Cuts the silence around the voice and brings every text to the same level. */
export function toWav(samples, sampleRate) {
  let peak = 0
  for (const x of samples) peak = Math.max(peak, Math.abs(x))
  if (peak < 0.001) throw new Error('silence')
  const heard = (x) => Math.abs(x) > peak * 0.02
  const margin = Math.round(sampleRate * 0.06)
  const from = Math.max(0, samples.findIndex(heard) - margin)
  const to = Math.min(samples.length, samples.findLastIndex(heard) + margin)

  const wav = Buffer.alloc(44 + (to - from) * 2)
  wav.write('RIFF', 0)
  wav.writeUInt32LE(wav.length - 8, 4)
  wav.write('WAVEfmt ', 8)
  wav.writeUInt32LE(16, 16)
  wav.writeUInt16LE(1, 20)
  wav.writeUInt16LE(1, 22)
  wav.writeUInt32LE(sampleRate, 24)
  wav.writeUInt32LE(sampleRate * 2, 28)
  wav.writeUInt16LE(2, 32)
  wav.writeUInt16LE(16, 34)
  wav.write('data', 36)
  wav.writeUInt32LE((to - from) * 2, 40)
  for (let i = from; i < to; i += 1) {
    wav.writeInt16LE(Math.round((samples[i] / peak) * 0.85 * 32767), 44 + (i - from) * 2)
  }
  return wav
}

/** `generate(text)` resolves to { samples, sampleRate }. */
export function createSpeaker(generate, { maxWaiting = MAX_WAITING, cacheBytes = CACHE_BYTES } = {}) {
  const cache = new Map()
  const running = new Map()
  let bytes = 0
  let last = Promise.resolve()

  return function speak(text) {
    const known = cache.get(text)
    if (known) {
      // Most recent last
      cache.delete(text)
      cache.set(text, known)
      return Promise.resolve(known)
    }
    if (running.has(text)) return running.get(text)
    if (running.size >= maxWaiting) return Promise.reject(new Error('busy'))

    const job = last.then(async () => {
      const { samples, sampleRate } = await generate(text)
      const wav = toWav(samples, sampleRate)
      cache.set(text, wav)
      bytes += wav.length
      for (const [old, value] of cache) {
        if (bytes <= cacheBytes) break
        cache.delete(old)
        bytes -= value.length
      }
      return wav
    })
    running.set(text, job)
    last = job.catch(() => {}).then(() => running.delete(text))
    return job
  }
}
