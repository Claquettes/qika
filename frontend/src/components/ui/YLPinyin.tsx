type Tone = 0 | 1 | 2 | 3 | 4

type Props = {
  text: string
  tone?: Tone
}

const toneColors: Record<number, string> = {
  1: '#4a8db8',
  2: '#4a9d7c',
  3: '#d4a24c',
  4: '#c8332c',
  0: '#8a7953',
}

/** Best-effort tone from marked pinyin (first tone-marked syllable). */
export function inferToneFromPinyin(pinyin: string): Tone {
  const marks: Record<string, number> = {
    ā: 1,
    ē: 1,
    ī: 1,
    ō: 1,
    ū: 1,
    ǖ: 1,
    á: 2,
    é: 2,
    í: 2,
    ó: 2,
    ú: 2,
    ǘ: 2,
    ǎ: 3,
    ě: 3,
    ǐ: 3,
    ǒ: 3,
    ǔ: 3,
    ǚ: 3,
    à: 4,
    è: 4,
    ì: 4,
    ò: 4,
    ù: 4,
    ǜ: 4,
  }
  for (const ch of pinyin) {
    const t = marks[ch]
    if (t) return t as Tone
  }
  return 0
}

export function YLPinyin({ text, tone }: Props) {
  const t = tone ?? inferToneFromPinyin(text)
  const color = toneColors[t] ?? 'inherit'
  return (
    <span
      style={{
        color,
        fontFamily: "'Cormorant Garamond', serif",
        fontStyle: 'italic',
      }}
    >
      {text}
    </span>
  )
}
