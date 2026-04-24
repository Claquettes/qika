import { Injectable } from '@nestjs/common';
import {
  STARTER_DICTIONARY,
  StarterEntry,
} from './starter-dictionary';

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

    return STARTER_DICTIONARY.filter((entry) => {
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
