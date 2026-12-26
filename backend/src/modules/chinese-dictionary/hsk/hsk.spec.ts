import { HSK_CORPUS, HSK_THEMES } from '.';

const count = (level: number) => HSK_CORPUS.filter((e) => e.hskLevel === level).length;

describe('HSK lists', () => {
  // Official HSK 2.0 sizes. Levels 2 and 3 have one more: pairs such as 虽然…但是 are split.
  // Level 4 has one less: 等 is official in levels 2 (wait) and 4 (etc.), and holds both here.
  it.each([
    [1, 150],
    [2, 151],
    [3, 301],
    [4, 599],
    [5, 1300],
    [6, 2500],
  ])('level %i is complete', (level, size) => {
    expect(count(level)).toBe(size);
  });

  it('only holds usable entries', () => {
    const themes = new Set<string>(HSK_THEMES);
    for (const e of HSK_CORPUS) {
      expect(e.simplified).toMatch(/^[\p{Script=Han}，…]+$/u);
      expect(e.pinyinPlain).toMatch(/^[a-z]+$/);
      expect(e.meaningFr).toBeTruthy();
      expect(e.meaningEn).toBeTruthy();
      expect(themes.has(e.theme)).toBe(true);
    }
  });
});
