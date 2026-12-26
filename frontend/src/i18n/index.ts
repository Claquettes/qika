import { getLanguage } from '../store/settings'
import { en } from './en'

export type Text = keyof typeof en

/** Call it while rendering, never in a module constant: App remounts when the language changes. */
export const t = (text: Text, values: Record<string, string | number> = {}) =>
  (getLanguage() === 'en' ? en[text] : text).replace(/\{(\w+)\}/g, (_, name: string) =>
    String(values[name]),
  )

export const locale = () => (getLanguage() === 'en' ? 'en-GB' : 'fr-FR')
