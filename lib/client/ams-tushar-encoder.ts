/**
 * Display-only encoder for AMS fonts (AMS Minar / AMS Tushar).
 * AMS fonts are legacy ASCII-mapped calligraphy fonts.
 * This encoder converts standard Unicode Devanagari text (or grapheme slices)
 * into AMS glyph sequences for on-screen presentation without modifying
 * the underlying stored guest data.
 */

const MINAR_CONSONANTS: Record<string, string> = {
  क: "k",
  ख: "K",
  ग: "g",
  घ: "G",
  ङ: "q",
  च: "c",
  छ: "C",
  ज: "j",
  झ: "z",
  ञ: "j",
  ट: "o",
  ठ: "O",
  ड: "w",
  ढ: "D",
  ण: "N",
  त: "t",
  थ: "Y",
  द: "d",
  ध: "q",
  न: "n",
  प: "p",
  फ: "f",
  ब: "b",
  भ: "B",
  म: "m",
  य: "y",
  र: "r",
  ल: "l",
  व: "v",
  श: "M",
  ष: "S",
  स: "s",
  ह: "h",
  क्ष: "Q",
  त्र: "P",
  ज्ञ: "J",
  श्र: "Q",
};

const MINAR_VOWELS: Record<string, string> = {
  अ: "A",
  आ: "Aa",
  इ: "AI",
  ई: "Ai",
  उ: "W",
  ऊ: "Wa",
  ऋ: "R",
  ए: "e",
  ऐ: "E",
  ओ: "Aae",
  औ: "AaE",
};

const MINAR_MATRAS: Record<string, string> = {
  "\u093e": "a", // ा
  "\u093f": "I", // ि
  "\u0940": "i", // ी
  "\u0941": "u", // ु
  "\u0942": "x", // ू
  "\u0943": "\u25d8", // ृ
  "\u0947": "e", // े
  "\u0948": "E", // ै
  "\u094b": "ae", // ो
  "\u094c": "aE", // ौ
  "\u0902": "^", // ं
  "\u0901": "~", // ँ
  "\u0903": ":", // ः
};

const SPECIAL_CONJUNCTS: Record<string, string> = {
  द्य: "\u266a",
  द्ध: "\u2642",
  क्क: "\u2640",
  क्त: "\u2660",
  ट्ठ: "\u263a",
  ड्ड: "\u263b",
};

export function encodeForAmsTushar(devanagariText: string): string {
  if (!devanagariText) return "";

  const out: string[] = [];
  let i = 0;
  const len = devanagariText.length;

  while (i < len) {
    // Check 2-character conjuncts first
    if (i + 1 < len) {
      const pair = devanagariText.slice(i, i + 2);
      if (SPECIAL_CONJUNCTS[pair]) {
        out.push(SPECIAL_CONJUNCTS[pair]);
        i += 2;
        continue;
      }
    }

    const char = devanagariText[i];

    if (MINAR_VOWELS[char]) {
      out.push(MINAR_VOWELS[char]);
    } else if (MINAR_CONSONANTS[char]) {
      out.push(MINAR_CONSONANTS[char]);
    } else if (MINAR_MATRAS[char]) {
      out.push(MINAR_MATRAS[char]);
    } else if (char === "\u094d") {
      // Devanagari virama / halant
      out.push("X");
    } else if (char >= "०" && char <= "९") {
      out.push(String(char.charCodeAt(0) - "०".charCodeAt(0)));
    } else {
      out.push(char);
    }

    i += 1;
  }

  return out.join("");
}

export const encodeForAmsMinar = encodeForAmsTushar;
