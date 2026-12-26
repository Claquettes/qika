import { locale, t } from '../i18n'
import { nouns } from '../i18n/en'
import { getLanguage } from '../store/settings'
import type { Category, Word } from '../types/vocabulary'
import { isDue } from '../types/vocabulary'

const POINTS_PER_LEVEL = 200

export const levelOf = (points: number) => ({
  level: Math.floor(points / POINTS_PER_LEVEL) + 1,
  remaining: POINTS_PER_LEVEL - (points % POINTS_PER_LEVEL),
  progress: (points % POINTS_PER_LEVEL) / POINTS_PER_LEVEL,
})

export const formatNumber = (value: number) => value.toLocaleString(locale())

export function plural(count: number, noun: keyof typeof nouns) {
  const language = getLanguage()
  const isPlural = language === 'en' ? count !== 1 : count > 1
  return `${formatNumber(count)} ${nouns[noun][language][isPlural ? 1 : 0]}`
}

export const successRate = (word: Word) =>
  word.timesSeen > 0 ? `${Math.round((word.timesCorrect / word.timesSeen) * 100)} %` : null

export function nextReviewLabel(word: Word) {
  if (isDue(word)) return t('À réviser')
  const midnight = (date: Date) => new Date(date).setHours(0, 0, 0, 0)
  const days = Math.round((midnight(new Date(word.nextReviewAt)) - midnight(new Date())) / 86_400_000)
  if (days <= 0) return t('Aujourd’hui')
  return days === 1 ? t('Demain') : t('Dans {n} jours', { n: days })
}

/** Stable hue for a category, so its color never depends on its position in a list. */
export const categoryHue = (id: string) =>
  [...id].reduce((hash, char) => (hash * 31 + char.charCodeAt(0)) % 360, 7)

/** Category choices, with an entry that lifts the filter. */
export const categoryOptions = (categories: Category[] = []) => [
  { value: '', label: t('Toutes') },
  ...categories.map((c) => ({ value: c.id, label: c.name })),
]
