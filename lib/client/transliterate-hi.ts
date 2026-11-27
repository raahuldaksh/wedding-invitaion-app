const DEVANAGARI_REGEX = /[\u0900-\u097F]/;

export function containsDevanagari(text: string): boolean {
  return DEVANAGARI_REGEX.test(text);
}

const CONSONANTS: Array<[string, string]> = [
  ["ksh", "क्ष"],
  ["gya", "ज्ञ"],
  ["shr", "श्र"],
  ["chh", "छ"],
  ["kh", "ख"],
  ["gh", "घ"],
  ["ch", "च"],
  ["jh", "झ"],
  ["th", "थ"],
  ["dh", "ध"],
  ["ph", "फ"],
  ["bh", "भ"],
  ["sh", "श"],
  ["k", "क"],
  ["g", "ग"],
  ["c", "च"],
  ["j", "ज"],
  ["t", "त"],
  ["d", "द"],
  ["n", "न"],
  ["p", "प"],
  ["f", "फ"],
  ["b", "ब"],
  ["m", "म"],
  ["y", "य"],
  ["r", "र"],
  ["l", "ल"],
  ["v", "व"],
  ["w", "व"],
  ["s", "स"],
  ["h", "ह"],
  ["z", "ज़"],
];

const VOWELS_INITIAL: Array<[string, string]> = [
  ["aa", "आ"],
  ["ai", "ऐ"],
  ["au", "औ"],
  ["ee", "ई"],
  ["oo", "ऊ"],
  ["a", "अ"],
  ["i", "इ"],
  ["u", "उ"],
  ["e", "ए"],
  ["o", "ओ"],
];

const MATRAS: Array<[string, string]> = [
  ["aa", "ा"],
  ["ai", "ै"],
  ["au", "ौ"],
  ["ee", "ी"],
  ["oo", "ू"],
  ["a", ""],
  ["i", "ि"],
  ["u", "ु"],
  ["e", "े"],
  ["o", "ो"],
];

function transliterateWord(word: string): string {
  if (!word || DEVANAGARI_REGEX.test(word)) return word;
  const lower = word.toLowerCase();
  let i = 0;
  let out = "";

  while (i < lower.length) {
    const slice = lower.slice(i);

    if (i === 0) {
      const initVowel = VOWELS_INITIAL.find(([pat]) => slice.startsWith(pat));
      if (initVowel) {
        out += initVowel[1];
        i += initVowel[0].length;
        continue;
      }
    }

    const cons = CONSONANTS.find(([pat]) => slice.startsWith(pat));
    if (cons) {
      out += cons[1];
      i += cons[0].length;

      const after = lower.slice(i);
      const matra = MATRAS.find(([pat]) => after.startsWith(pat));
      if (matra) {
        out += matra[1];
        i += matra[0].length;
      } else if (i < lower.length && /[a-z]/.test(lower[i]!)) {
        // Halant for consonant cluster
        out += "्";
      }
      continue;
    }

    const midVowel = MATRAS.find(([pat]) => slice.startsWith(pat));
    if (midVowel) {
      const initEq = VOWELS_INITIAL.find(([pat]) => pat === midVowel[0]);
      out += initEq ? initEq[1] : midVowel[1];
      i += midVowel[0].length;
      continue;
    }

    out += word[i] ?? "";
    i += 1;
  }

  return out;
}

export function transliterateNameToHindi(name: string): string {
  const trimmed = name.trim();
  if (!trimmed || DEVANAGARI_REGEX.test(trimmed)) return trimmed;
  return trimmed
    .split(/\s+/)
    .map((part) => transliterateWord(part))
    .join(" ");
}
