import type { Text } from '../i18n'

export type ReviewMode =
  | 'CHINESE_TO_FRENCH'
  | 'FRENCH_TO_CHINESE'
  | 'PINYIN_TO_CHINESE'
  | 'CHINESE_TO_ENGLISH'
  | 'AUDIO_TO_MEANING'

export type ReviewRating = 'AGAIN' | 'HARD' | 'GOOD' | 'EASY'

export const modeLabels: Record<ReviewMode, Text> = {
  FRENCH_TO_CHINESE: 'Français → chinois',
  CHINESE_TO_FRENCH: 'Chinois → français',
  PINYIN_TO_CHINESE: 'Pinyin → chinois',
  CHINESE_TO_ENGLISH: 'Chinois → anglais',
  AUDIO_TO_MEANING: 'Audio → sens',
}

export const ratingLabels: Record<ReviewRating, Text> = {
  AGAIN: 'Encore',
  HARD: 'Difficile',
  GOOD: 'Bien',
  EASY: 'Facile',
}
