import { HSK1_ENTRIES } from './hsk1';
import { HSK2_ENTRIES } from './hsk2';
import { HSK3_ENTRIES } from './hsk3';
import { HskEntry } from './types';

export * from './types';

const dedupe = (entries: HskEntry[]): HskEntry[] => {
  const seen = new Map<string, HskEntry>();
  for (const entry of entries) {
    const key = `${entry.simplified}|${entry.pinyinPlain}`;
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
]);
