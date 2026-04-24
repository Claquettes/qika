import { Injectable } from '@nestjs/common';
import { DUOLINGO_CHINESE_LEVELS } from './duolingo-chinese-seed';
import {
  STARTER_DICTIONARY,
  StarterEntry,
} from './starter-dictionary';

/** Suggestions : starter + cartes type Duolingo (nourriture, nationalités, professions). */
const SUGGEST_CORPUS: StarterEntry[] = [
  ...STARTER_DICTIONARY,
  ...DUOLINGO_CHINESE_LEVELS.flatMap((l) => l.entries),
];

const normalizeText = (value: string) =>
  value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/\s+/g, '');

@Injectable()
export class ChineseDictionaryService {
  suggest(query: string): StarterEntry[] {
    const q = normalizeText(query);
    if (!q) {
      return [];
    }

    return SUGGEST_CORPUS.filter((entry) => {
      const meaningFr = entry.meaningFr.toLowerCase();
      const meaningEn = entry.meaningEn.toLowerCase();
      return (
        normalizeText(entry.simplified).includes(q) ||
        normalizeText(entry.pinyinTone).includes(q) ||
        normalizeText(entry.pinyinPlain).includes(q) ||
        normalizeText(meaningFr).includes(q) ||
        normalizeText(meaningEn).includes(q)
      );
    })
      .slice(0, 10)
      .map((entry) => ({
        ...entry,
        meaning: entry.meaningFr,
      }));
  }
}
