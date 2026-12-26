export type WordFormValues = {
  simplified: string
  traditional: string
  pinyinTone: string
  pinyinPlain: string
  meaning: string
  notes: string
  categoryId: string
}

export const toWordPayload = (values: WordFormValues) => ({
  simplified: values.simplified.trim(),
  traditional: values.traditional.trim() || undefined,
  pinyinTone: values.pinyinTone.trim(),
  pinyinPlain: values.pinyinPlain.trim(),
  meaning: values.meaning.trim(),
  notes: values.notes.trim() || undefined,
  categoryId: values.categoryId,
})
