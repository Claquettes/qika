import { Injectable } from '@nestjs/common';
import { HskLevel } from '../database/entities/enums';
import { HSK_CORPUS, HskEntry } from './hsk';

const normalizeText = (value: string) =>
  value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/\s+/g, '');

export type SuggestionDto = {
  simplified: string;
  traditional?: string;
  pinyinTone: string;
  pinyinPlain: string;
  meaning: string;
  meaningFr: string;
  meaningEn: string;
  partOfSpeech: HskEntry['partOfSpeech'];
  theme: HskEntry['theme'];
  hskLevel: HskLevel;
};

const toDto = (entry: HskEntry): SuggestionDto => ({
  simplified: entry.simplified,
  traditional: entry.traditional,
  pinyinTone: entry.pinyinTone,
  pinyinPlain: entry.pinyinPlain,
  meaning: entry.meaningFr,
  meaningFr: entry.meaningFr,
  meaningEn: entry.meaningEn,
  partOfSpeech: entry.partOfSpeech,
  theme: entry.theme,
  hskLevel: entry.hskLevel,
});

@Injectable()
export class ChineseDictionaryService {
  suggest(query: string, hskLevel?: HskLevel): SuggestionDto[] {
    const q = normalizeText(query);
    if (!q) {
      return [];
    }

    return HSK_CORPUS.filter((entry) => {
      if (hskLevel && entry.hskLevel !== hskLevel) {
        return false;
      }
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
      .slice(0, 20)
      .map(toDto);
  }
}
