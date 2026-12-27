import { useSyncExternalStore } from 'react'
import { MAX_LENGTH, MIN_LENGTH } from '../sentences/length'

export type Language = 'fr' | 'en'
export type Theme = 'light' | 'dark' | 'system'
type Settings = {
  language: Language
  theme: Theme
  /** In Chinese characters. */
  sentenceLength: number
  /** Reads a Chinese answer aloud when it is revealed. */
  playAnswer: boolean
}

const THEME_COLOR = { light: '#ffffff', dark: '#191919' }
const listeners = new Set<() => void>()
const systemDark = window.matchMedia('(prefers-color-scheme: dark)')

const read = (): Settings => {
  const theme = localStorage.getItem('theme')
  const length = Number(localStorage.getItem('sentenceLength'))
  return {
    language: localStorage.getItem('language') === 'en' ? 'en' : 'fr',
    theme: theme === 'light' || theme === 'dark' ? theme : 'system',
    sentenceLength: length >= MIN_LENGTH && length <= MAX_LENGTH ? Math.round(length) : 8,
    playAnswer: localStorage.getItem('playAnswer') !== 'false',
  }
}

let settings = read()

// public/theme.js does the same before the first paint, to avoid a white flash.
function apply() {
  const dark = settings.theme === 'dark' || (settings.theme === 'system' && systemDark.matches)
  const theme = dark ? 'dark' : 'light'
  document.documentElement.dataset.theme = theme
  document.documentElement.lang = settings.language
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[theme])
}

apply()
systemDark.addEventListener('change', apply)

export const getLanguage = () => settings.language

export function updateSettings(patch: Partial<Settings>) {
  settings = { ...settings, ...patch }
  for (const [key, value] of Object.entries(patch)) localStorage.setItem(key, String(value))
  apply()
  listeners.forEach((listener) => listener())
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => void listeners.delete(listener)
}

export const useSettings = () => useSyncExternalStore(subscribe, () => settings)
