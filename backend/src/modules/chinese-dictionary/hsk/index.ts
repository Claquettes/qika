import { HSK1_ENTRIES } from './hsk1';
import { HSK2_ENTRIES } from './hsk2';
import { HSK3_ENTRIES } from './hsk3';
import { HSK4_ENTRIES } from './hsk4';
import { HSK5_ENTRIES } from './hsk5';
import { HSK6_ENTRIES } from './hsk6';
import { HskEntry } from './types';

export * from './types';

const dedupe = (entries: HskEntry[]): HskEntry[] => {
  const seen = new Map<string, HskEntry>();
  for (const entry of entries) {
    const key = `${entry.simplified}|${entry.pinyinTone}`;
    if (!seen.has(key)) {
      seen.set(key, entry);
    }
  }
  return Array.from(seen.values());
};

export const HSK_CORPUS: HskEntry[] = dedupe([
  ...HSK1_ENTRIES,
  ...HSK2_ENTRIES,
  ...HSK3_ENTRIES,
  ...HSK4_ENTRIES,
  ...HSK5_ENTRIES,
  ...HSK6_ENTRIES,
]);

/** Same word whatever the spacing, the apostrophes or the spelling of ü in its pinyin. */
const looseKey = (word: { simplified: string; pinyinPlain: string }) =>
  `${word.simplified}|${word.pinyinPlain
    .normalize('NFD')
    .toLowerCase()
    .replace(/v/g, 'u')
    .replace(/[^a-z]/g, '')}`;

const readings = new Map<string, number>();
for (const entry of HSK_CORPUS) {
  readings.set(looseKey(entry), (readings.get(looseKey(entry)) ?? 0) + 1);
}

/** Tones only count when they tell two words apart, such as 只 zhī and 只 zhǐ. */
export const wordKey = (word: { simplified: string; pinyinPlain: string; pinyinTone: string }) => {
  const key = looseKey(word);
  return (readings.get(key) ?? 0) > 1 ? `${key}|${word.pinyinTone.toLowerCase()}` : key;
};
