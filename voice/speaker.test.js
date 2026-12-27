import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createSpeaker, toWav } from './speaker.js'

const tone = (level, rate = 24000) => ({
  sampleRate: rate,
  // 0.5 s of silence, 0.5 s of sound, 0.5 s of silence
  samples: Float32Array.from({ length: rate * 1.5 }, (_, i) =>
    i > rate / 2 && i < rate ? level * Math.sin(i / 20) : 0,
  ),
})
const peak = (wav) => {
  let max = 0
  for (let i = 44; i < wav.length; i += 2) max = Math.max(max, Math.abs(wav.readInt16LE(i)))
  return max / 32767
}

test('cuts the silence and gives a quiet voice a normal level', () => {
  for (const level of [0.01, 0.9]) {
    const { samples, sampleRate } = tone(level)
    const wav = toWav(samples, sampleRate)
    assert.equal(wav.toString('latin1', 0, 4), 'RIFF')
    assert.equal(wav.readUInt32LE(24), 24000)
    assert.ok(Math.abs(wav.length / 48000 - 0.62) < 0.02)
    assert.ok(Math.abs(peak(wav) - 0.85) < 0.01)
  }
})

test('refuses to serve silence', () => {
  assert.throws(() => toWav(new Float32Array(1000), 22050), /silence/)
})

test('says a text once, however many people ask', async () => {
  let calls = 0
  const speak = createSpeaker(async () => {
    calls += 1
    return tone(0.5)
  })
  const [a, b] = await Promise.all([speak('茶'), speak('茶')])
  assert.equal(a, b)
  assert.equal(await speak('茶'), a)
  assert.equal(calls, 1)
})

test('@nr refuses work beyond its queue, then recovers, even after a failure', async () => {
  let broken = true
  const speak = createSpeaker(
    async () => {
      if (broken) throw new Error('engine')
      return tone(0.5)
    },
    { maxWaiting: 2 },
  )
  const jobs = [speak('一'), speak('二')]
  await assert.rejects(speak('三'), /busy/)
  for (const job of jobs) await assert.rejects(job, /engine/)
  broken = false
  await new Promise((ok) => setImmediate(ok))
  assert.ok(await speak('三'))
})

test('@nr keeps its memory bounded', async () => {
  let calls = 0
  const speak = createSpeaker(
    async () => {
      calls += 1
      return tone(0.5)
    },
    { cacheBytes: 60000 },
  )
  for (const text of ['一', '二', '三', '一']) await speak(text)
  assert.equal(calls, 4)
})
