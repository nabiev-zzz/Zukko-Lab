/**
 * Normalize Uzbek Latin apostrophes without changing the alphabet.
 * Preserve the standard Uzbek digraphs sh, ch and ng, and preserve code.
 */
export function normalizeUzbekLatin(value: string): string {
  return value.split(/(```[\s\S]*?```|`[^`\n]*`)/g).map((part, index) => {
    if (index % 2 === 1) return part;
    return part.replace(/([gGoO])[’‘ʻʼ']/g, '$1‘');
  }).join('');
}
