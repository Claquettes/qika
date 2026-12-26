import { speakChinese } from '../services/speech'

export function PronunciationButton({ text }: { text: string }) {
  return (
    <button type="button" aria-label={`Écouter ${text}`} onClick={() => speakChinese(text)}>
      Écouter
    </button>
  )
}
