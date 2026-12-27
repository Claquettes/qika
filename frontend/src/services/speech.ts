import { useSyncExternalStore } from 'react'
import { api } from './api'

/** Kept here: some browsers drop an utterance that nothing references. */
let current: SpeechSynthesisUtterance | null = null
let timer: ReturnType<typeof setTimeout> | undefined

/** Android writes zh_CN, iOS zh-CN, some engines cmn-Hans-CN. Cantonese comes last. */
function chineseVoice(voices: SpeechSynthesisVoice[]) {
  const chinese = voices.filter((voice) => /^(zh|cmn)/i.test(voice.lang))
  return (
    chinese.find((voice) => /cn|hans/i.test(voice.lang)) ??
    chinese.find((voice) => !/hk|yue/i.test(voice.lang)) ??
    chinese[0]
  )
}

/** Safari only: asks to be heard even when the iPhone is in silent mode. */
function playInSilentMode() {
  const { audioSession } = navigator as Navigator & { audioSession?: { type: string } }
  if (audioSession) audioSession.type = 'playback'
}

export type SpeechProblem = 'no-voice' | 'failed'

/** The voice of the device, when the server has none to offer. */
function speakWithDevice(text: string, onProblem?: (problem: SpeechProblem) => void) {
  if (!('speechSynthesis' in window)) {
    onProblem?.('no-voice')
    return
  }
  const synth = window.speechSynthesis
  const voices = synth.getVoices()
  const voice = chineseVoice(voices)
  // An empty list only means that the voices are still loading.
  if (voices.length > 0 && !voice) {
    onProblem?.('no-voice')
    return
  }

  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = voice?.lang ?? 'zh-CN'
  if (voice) utterance.voice = voice
  utterance.onerror = ({ error }) => {
    if (error === 'interrupted' || error === 'canceled') return
    onProblem?.(/voice|language/.test(error) ? 'no-voice' : 'failed')
  }
  current = utterance

  const speak = () => {
    if (current !== utterance) return
    synth.resume()
    synth.speak(utterance)
  }
  clearTimeout(timer)
  // Phones swallow what is said right after cancel(). When nothing is playing, speak at once:
  // iOS only allows sound inside the tap itself.
  if (synth.speaking || synth.pending) {
    synth.cancel()
    timer = setTimeout(speak, 250)
  } else {
    speak()
  }
}

const MAX_CLIPS = 60
const clips = new Map<string, { url?: string; loading: Promise<string> }>()

function clipOf(text: string) {
  const known = clips.get(text)
  if (known) return known
  const clip: { url?: string; loading: Promise<string> } = {
    loading: api
      .get<Blob>('/speech', { params: { text }, responseType: 'blob' })
      .then(({ data }) => (clip.url = URL.createObjectURL(data))),
  }
  clip.loading.catch(() => clips.delete(text))
  clips.set(text, clip)
  if (clips.size > MAX_CLIPS) {
    const [oldest, { url }] = clips.entries().next().value!
    clips.delete(oldest)
    if (url) URL.revokeObjectURL(url)
  }
  return clip
}

/** Loads a text that is likely to be played soon. */
export function prepareSpeech(text: string) {
  void clipOf(text)
}

// One player for the whole app: once a tap has started it, iOS lets it go on with other sounds.
let player: HTMLAudioElement | undefined
let silence: string | undefined
// The text to play as soon as it arrives.
let awaited = ''
const listeners = new Set<() => void>()

function awaitSpeech(text: string) {
  awaited = text
  for (const listener of listeners) listener()
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => void listeners.delete(listener)
}

/** Whether this text has been asked for and is not heard yet. */
export const useSpeechLoading = (text: string) =>
  useSyncExternalStore(subscribe, () => awaited === text)

/** Gives up on a sound that has not started. */
export function cancelSpeech() {
  blocked = undefined
  awaitSpeech('')
}

// A sound asked for outside a tap, which iOS refused: the next tap plays it.
let blocked: (() => void) | undefined

function playBlocked() {
  const play = blocked
  blocked = undefined
  play?.()
}

/** A few milliseconds of nothing, to start the player inside the tap. */
function silentClip() {
  const wav = new DataView(new ArrayBuffer(44 + 800))
  const write = (at: number, text: string) =>
    [...text].forEach((c, i) => wav.setUint8(at + i, c.charCodeAt(0)))
  write(0, 'RIFF')
  wav.setUint32(4, 36 + 800, true)
  write(8, 'WAVEfmt ')
  wav.setUint32(16, 16, true)
  wav.setUint16(20, 1, true)
  wav.setUint16(22, 1, true)
  wav.setUint32(24, 8000, true)
  wav.setUint32(28, 16000, true)
  wav.setUint16(32, 2, true)
  wav.setUint16(34, 16, true)
  write(36, 'data')
  wav.setUint32(40, 800, true)
  return URL.createObjectURL(new Blob([wav.buffer], { type: 'audio/wav' }))
}

/** Reads a text aloud. `onProblem` tells why nothing was heard, when the browser knows. */
export function speakChinese(text: string, onProblem?: (problem: SpeechProblem) => void) {
  player ??= new Audio()
  const audio = player
  const play = (url: string) => {
    audio.src = url
    return audio.play()
  }
  const failed = (error: unknown) => {
    const name = error instanceof DOMException ? error.name : ''
    if (name === 'NotAllowedError') {
      blocked = () => speakChinese(text, onProblem)
      document.addEventListener('click', playBlocked, { once: true, capture: true })
    } else if (name !== 'AbortError') {
      // An abort only means that another sound took over.
      onProblem?.('failed')
    }
  }

  playInSilentMode()
  const clip = clipOf(text)
  if (clip.url) {
    cancelSpeech()
    play(clip.url).catch(failed)
    return
  }
  awaitSpeech(text)
  play((silence ??= silentClip())).catch(failed)
  const arrived = (then: () => void) => {
    if (awaited !== text) return
    cancelSpeech()
    then()
  }
  clip.loading.then(
    (url) => arrived(() => void play(url).catch(failed)),
    () => arrived(() => speakWithDevice(text, onProblem)),
  )
}
