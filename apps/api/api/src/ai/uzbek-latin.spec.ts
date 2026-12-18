import { normalizeUzbekLatin } from './uzbek-latin';

describe('normalizeUzbekLatin', () => {
  it('preserves standard Uzbek Latin spelling and normalizes apostrophes', () => {
    expect(normalizeUzbekLatin('Shahar, chiroyli, g‘alaba, o‘quvchi')).toBe('Shahar, chiroyli, g‘alaba, o‘quvchi');
    expect(normalizeUzbekLatin("G'oya, Oʻzbekiston, SH va CH")).toBe('G‘oya, O‘zbekiston, SH va CH');
  });

  it('does not change standalone g or ordinary sh/ch digraphs', () => {
    expect(normalizeUzbekLatin('gap va gilos, shahar va chiroq')).toBe('gap va gilos, shahar va chiroq');
  });

  it('preserves code examples exactly', () => {
    expect(normalizeUzbekLatin("Matn o'quvchi. ```cpp\nstring s = \"sh\";\n```"))
      .toBe("Matn o‘quvchi. ```cpp\nstring s = \"sh\";\n```");
  });
});
