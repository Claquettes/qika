import { Injectable } from '@nestjs/common';
import { HskLevel } from '../database/entities/enums';
import { HSK_CORPUS, HskEntry } from './hsk';

const normalizeText = (value: string) =>
  value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/[\s'’]+/g, '');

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

const NO_MATCH = 3;

/** 0: exact match, 1: starts with the query, 2: contains it. */
const rank = (entry: HskEntry, query: string) =>
  Math.min(
    ...[
      entry.simplified,
      entry.traditional ?? '',
      entry.pinyinTone,
      entry.pinyinPlain,
      ...entry.meaningFr.split('/'),
      ...entry.meaningEn.split(/[/;,]/),
    ].map((text) => {
      const at = normalizeText(text).indexOf(query);
      if (at < 0) return NO_MATCH;
      if (at > 0) return 2;
      return normalizeText(text) === query ? 0 : 1;
    }),
  );

@Injectable()
export class ChineseDictionaryService {
  suggest(query: string, hskLevel?: HskLevel): SuggestionDto[] {
    const q = normalizeText(query);
    if (!q) {
      return [];
    }

    return HSK_CORPUS.filter((entry) => !hskLevel || entry.hskLevel === hskLevel)
      .map((entry) => ({ entry, rank: rank(entry, q) }))
      .filter((match) => match.rank < NO_MATCH)
      .sort((a, b) => a.rank - b.rank || a.entry.hskLevel - b.entry.hskLevel)
      .slice(0, 20)
      .map((match) => toDto(match.entry));
  }
}
