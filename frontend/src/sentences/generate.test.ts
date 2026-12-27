import { nouns, transitives } from './bank'
import { generateSentences } from './generate'
import { MAX_LENGTH, MIN_LENGTH } from './length'
import { lookup } from './lexicon'

/** Repeatable draws. */
const seeded = (seed: number) => () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296
  return seed / 4294967296
}
const characters = (text: string) => text.replace(/[，。？]/g, '').length
const lengths = Array.from({ length: MAX_LENGTH - MIN_LENGTH + 1 }, (_, i) => MIN_LENGTH + i)
const sample = lengths.flatMap((length) =>
  [2, 4, 6].flatMap((level) => generateSentences({ length, level }, seeded(length * 10 + level))),
)

describe('generateSentences', () => {
  it.each(lengths)('writes 20 different sentences of %i characters', (length) => {
    const sentences = generateSentences({ length, level: 2 }, seeded(length))
    expect(new Set(sentences.map((s) => s.simplified)).size).toBe(20)
    expect(sentences.map((s) => characters(s.simplified))).toEqual(Array(20).fill(length))
  })

  it.each([1, 2, 3, 4])('keeps to the words of HSK 1 to %i', (level) => {
    for (const length of [5, 10, 20]) {
      const sentences = generateSentences({ length, level }, seeded(level))
      expect(sentences).toHaveLength(20)
      const words = sentences.flatMap((s) => s.words).filter((word) => !/[，。？]/.test(word))
      expect(Math.max(...words.map((word) => lookup(word).level))).toBeLessThanOrEqual(level)
    }
  })

  it('varies the structures inside a session', () => {
    const sentences = generateSentences({ length: 12, level: 3 }, seeded(1))
    expect(sentences.filter((s) => s.simplified.includes('先')).length).toBeLessThanOrEqual(3)
  })

  it('writes correct French contractions, negations and punctuation', () => {
    for (const { meaning } of sample) {
      expect(meaning).toMatch(/^[A-ZÀÉÊ].*(\.|\u00a0\?)$/)
      expect(meaning).not.toMatch(/undefined| {2}| [,.]/)
      expect(meaning).not.toMatch(/(^|[\s’])(je|ne|de|que|le) [aeiouéèêœ]/i)
      expect(meaning).not.toMatch(/(^|\s)(de|à) (le|les) |(^|\s)si ils? /i)
      expect(meaning).not.toMatch(/ pas (du|des|de la|de l’)( |$)/)
    }
  })

  it('counts with 两 and a classifier, and never repeats a particle', () => {
    for (const { simplified } of sample) {
      expect(simplified).not.toMatch(/二[个本件条张把辆只块杯碗瓶份部台]|[一两三四五六十](苹果|书|狗|猫|茶)/)
      expect(simplified).not.toMatch(/在在|不不|了了|不没|没不/)
      // 没 already denies the past: 了 would contradict it.
      for (const clause of simplified.split(/[，。？]/)) expect(clause).not.toMatch(/没(?!有).*[^太]+了$/)
    }
  })

  it('knows every word of the bank', () => {
    for (const noun of nouns) {
      expect(lookup(noun.zh).pinyin).toBeTruthy()
      if (noun.classifier) expect(lookup(noun.classifier).pinyin).toBeTruthy()
    }
    for (const { zh, takes } of transitives) {
      expect(lookup(zh)).toBeTruthy()
      expect(nouns.some((noun) => takes.includes(noun.tag))).toBe(true)
    }
  })
})
