export const hskLevels = [1, 2, 3, 4, 5, 6] as const
export type HskLevel = (typeof hskLevels)[number]

export type Category = { id: string; name: string }

export type Word = {
  id: string
  simplified: string
  traditional: string | null
  pinyinTone: string
  pinyinPlain: string
  meaning: string
  notes: string | null
  categoryId: string
  category?: Category
  hskLevel: HskLevel | null
  partOfSpeech: string | null
  timesSeen: number
  timesCorrect: number
  timesWrong: number
  nextReviewAt: string
}

export type Suggestion = {
  simplified: string
  traditional?: string
  pinyinTone: string
  pinyinPlain: string
  meaning: string
  partOfSpeech: string
  theme: string
  hskLevel: HskLevel
}

export const isDue = (word: Word) => new Date(word.nextReviewAt).getTime() <= Date.now()
