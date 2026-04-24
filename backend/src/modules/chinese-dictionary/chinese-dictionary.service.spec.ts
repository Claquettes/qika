import { ChineseDictionaryService } from './chinese-dictionary.service';

describe('ChineseDictionaryService', () => {
  const service = new ChineseDictionaryService();

  it('searches by Chinese characters', () => {
    const results = service.suggest('老师');
    expect(results.some((r) => r.simplified === '老师')).toBe(true);
  });

  it('searches by pinyin with tones', () => {
    const results = service.suggest('lǎoshī');
    expect(results.some((r) => r.simplified === '老师')).toBe(true);
  });

  it('searches by pinyin without tones', () => {
    const results = service.suggest('laoshi');
    expect(results.some((r) => r.simplified === '老师')).toBe(true);
  });

  it('searches by English meaning', () => {
    const results = service.suggest('teacher');
    expect(results.some((r) => r.simplified === '老师')).toBe(true);
  });

  it('searches by French meaning', () => {
    const results = service.suggest('professeur');
    expect(results.some((r) => r.simplified === '老师')).toBe(true);
  });

  it('returns empty array when no match exists', () => {
    expect(service.suggest('non-existing-word')).toEqual([]);
  });
});
