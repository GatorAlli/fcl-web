// Short words that stay lower case inside a heading (never first or last).
const SMALL_WORDS = new Set([
  "a",
  "an",
  "and",
  "as",
  "at",
  "but",
  "by",
  "for",
  "in",
  "nor",
  "of",
  "on",
  "or",
  "the",
  "to",
  "via",
  "vs",
]);

const capitalise = (word: string) => {
  // Leave acronyms and brand spellings (HVAC, WEBs-N4, iBMS) exactly as written.
  if (/[A-Z]/.test(word)) return word;
  return word.replace(/[a-z]/, (letter) => letter.toUpperCase());
};

/**
 * Title Case for headings. Capitalises the first letter of each word except
 * short articles, conjunctions and prepositions in the middle of the text.
 * Words that already contain a capital letter are left untouched.
 */
export function titleCase(text: string): string {
  const tokens = text.split(/(\s+)/);
  const lastWord = tokens.reduce(
    (last, token, index) => (/\S/.test(token) ? index : last),
    -1,
  );
  let afterColon = true;

  return tokens
    .map((token, index) => {
      if (!/\S/.test(token)) return token;

      const bare = token.toLowerCase().replace(/[^a-z]/g, "");
      const keepSmall =
        SMALL_WORDS.has(bare) && !afterColon && index !== lastWord;
      afterColon = /[:?!.]$/.test(token);
      if (keepSmall) return token;

      return token
        .split("-")
        .map((part, partIndex) => {
          const partBare = part.toLowerCase().replace(/[^a-z]/g, "");
          return partIndex > 0 && SMALL_WORDS.has(partBare)
            ? part
            : capitalise(part);
        })
        .join("-");
    })
    .join("");
}
