import { t } from '../i18n'
import { speakChinese, useSpeechLoading } from '../services/speech'
import { useToast } from '../store/toast'
import { Icon } from './Icon'

export function PronunciationButton({ text, size }: { text: string; size?: number }) {
  const toast = useToast()
  const loading = useSpeechLoading(text)
  return (
    <button
      type="button"
      className="icon-button"
      aria-busy={loading}
      aria-label={t('Écouter {word}', { word: text })}
      onClick={() =>
        speakChinese(text, (problem) =>
          toast(
            problem === 'no-voice'
              ? t('Aucune voix chinoise sur cet appareil. Ajoute-la dans ses réglages de synthèse vocale.')
              : t('Le son n’a pas pu être lu. Réessaie.'),
          ),
        )
      }
    >
      <Icon name="sound" size={size} />
    </button>
  )
}
