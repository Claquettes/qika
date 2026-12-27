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

/** Reads a text aloud. `onProblem` tells why nothing was heard, when the browser knows. */
export function speakChinese(text: string, onProblem?: (problem: SpeechProblem) => void) {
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

  playInSilentMode()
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
