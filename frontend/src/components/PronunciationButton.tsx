import { t } from '../i18n'
import { speakChinese } from '../services/speech'
import { Icon } from './Icon'

export function PronunciationButton({ text, size }: { text: string; size?: number }) {
  return (
    <button
      type="button"
      className="icon-button"
      aria-label={t('Écouter {word}', { word: text })}
      onClick={() => speakChinese(text)}
    >
      <Icon name="sound" size={size} />
    </button>
  )
}
