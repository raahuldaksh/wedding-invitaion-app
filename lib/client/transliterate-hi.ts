/**
 * Dedicated phonetic transliteration and display name resolver for Indian guest names.
 * Converts Roman/English names to Devanagari phonetically without external API calls,
 * while respecting Devanagari input, overrides, and language settings.
 */

const DEVANAGARI_REGEX = /[\u0900-\u097F]/;

export function containsDevanagari(text: string): boolean {
  return DEVANAGARI_REGEX.test(text);
}

/**
 * Normalizes English/Roman guest names to Title / Pascal Case:
 * First letter of each word capitalized, rest lowercase.
 * Leaves Devanagari / Hindi characters unchanged.
 * Examples:
 * - "RAHUL KUMAR DAS" -> "Rahul Kumar Das"
 * - "rahul kumar das" -> "Rahul Kumar Das"
 * - "rAhUl kUmAr dAs" -> "Rahul Kumar Das"
 */
export function formatGuestName(name: string | null | undefined): string {
  const safeName = (name || "").trim().replace(/\s+/g, " ");
  if (!safeName) return "";
  if (containsDevanagari(safeName)) {
    return safeName;
  }
  return safeName
    .split(" ")
    .map((word) => {
      if (!word) return "";
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(" ");
}

/**
 * High-frequency Indian first names, surnames, and honorifics mapped to their
 * standard Devanagari spellings.
 */
const COMMON_HINDI_NAMES: Record<string, string> = {
  // Common honorifics & titles
  shri: "श्री",
  shree: "श्री",
  smt: "श्रीमती",
  shrimati: "श्रीमती",
  dr: "डॉ.",
  mr: "श्री",
  mrs: "श्रीमती",
  er: "इंजी.",

  // First names
  rahul: "राहुल",
  kumar: "कुमार",
  das: "दास",
  daas: "दास",
  daksh: "दक्ष",
  daaksh: "दाक्ष",
  abhishek: "अभिषेक",
  divya: "दिव्या",
  bharti: "भारती",
  bharthi: "भारती",
  amit: "अमित",
  amita: "अमिता",
  anand: "आनंद",
  anil: "अनिल",
  anita: "अनिता",
  aneeta: "अनीता",
  adarsh: "आदर्श",
  ajay: "अजय",
  alok: "आलोक",
  ashok: "अशोक",
  chandan: "चंदन",
  deepak: "दीपक",
  dheeraj: "धीरज",
  dhiraj: "धीरज",
  dinesh: "दिनेश",
  geeta: "गीता",
  gita: "गीता",
  jitendra: "जितेन्द्र",
  kamal: "कमल",
  karan: "करण",
  krishna: "कृष्ण",
  kundan: "कुंदन",
  mahesh: "महेश",
  manoj: "मनोज",
  meena: "मीना",
  mina: "मीना",
  mohan: "मोहन",
  mukesh: "मुकेश",
  munna: "मुन्ना",
  naresh: "नरेश",
  neha: "नेहा",
  pankaj: "पंकज",
  pinki: "पिंकी",
  pinky: "पिंकी",
  piyush: "पीयूष",
  pooja: "पूजा",
  puja: "पूजा",
  pradeep: "प्रदीप",
  priya: "प्रिया",
  radha: "राधा",
  raj: "राज",
  rajesh: "राजेश",
  rakesh: "राकेश",
  ram: "राम",
  ramesh: "रमेश",
  ravi: "रवि",
  rekha: "रेखा",
  rohit: "रोहित",
  sanjay: "संजय",
  sanskar: "संस्कार",
  satyendra: "सत्येन्द्र",
  seema: "सीमा",
  sima: "सीमा",
  shyam: "श्याम",
  sohan: "सोहन",
  sonu: "सोनू",
  suchita: "सुचिता",
  sunil: "सुनील",
  sunita: "सुनीता",
  suresh: "सुरेश",
  surya: "सूर्य",
  vijay: "विजय",
  vikas: "विकास",
  vikash: "विकाश",
  vinod: "विनोद",

  // Surnames
  agarwal: "अग्रवाल",
  agrawal: "अग्रवाल",
  babu: "बाबू",
  chaudhary: "चौधरी",
  choudhary: "चौधरी",
  devi: "देवी",
  dubey: "दुबे",
  gupta: "गुप्ता",
  jha: "झा",
  lal: "लाल",
  mishra: "मिश्रा",
  pandey: "पांडेय",
  pandit: "पंडित",
  patel: "पटेल",
  prasad: "प्रसाद",
  sah: "साह",
  sahu: "साहू",
  shah: "शाह",
  sharma: "शर्मा",
  shrivastava: "श्रीवास्तव",
  srivastava: "श्रीवास्तव",
  singh: "सिंह",
  singhania: "सिंघानिया",
  sinha: "सिन्हा",
  thakur: "ठाकुर",
  tiwari: "तिवारी",
  varma: "वर्मा",
  verma: "वर्मा",
  yadav: "यादव",
};

const CONSONANTS: Array<[string, string]> = [
  ["shri", "श्री"],
  ["shree", "श्री"],
  ["ksh", "क्ष"],
  ["gya", "ज्ञ"],
  ["gy", "ज्ञ"],
  ["shr", "श्र"],
  ["chh", "छ"],
  ["ch", "च"],
  ["kh", "ख"],
  ["gh", "घ"],
  ["jh", "झ"],
  ["th", "थ"],
  ["dh", "ध"],
  ["ph", "फ"],
  ["bh", "भ"],
  ["sh", "श"],
  ["tr", "त्र"],
  ["pr", "प्र"],
  ["br", "ब्र"],
  ["dr", "द्र"],
  ["kr", "क्र"],
  ["gr", "ग्र"],
  ["k", "क"],
  ["g", "ग"],
  ["c", "क"],
  ["j", "ज"],
  ["t", "त"],
  ["d", "द"],
  ["n", "न"],
  ["p", "प"],
  ["f", "फ़"],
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
  ["x", "क्स"],
  ["q", "क"],
];

const VOWEL_SIGNS: Array<[string, string]> = [
  ["aa", "ा"],
  ["ai", "ै"],
  ["au", "ौ"],
  ["ee", "ी"],
  ["oo", "ू"],
  ["uu", "ू"],
  ["ii", "ी"],
  ["a", ""],
  ["i", "ि"],
  ["u", "ु"],
  ["e", "े"],
  ["o", "ो"],
];

const INITIAL_VOWELS: Array<[string, string]> = [
  ["aa", "आ"],
  ["ai", "ऐ"],
  ["au", "औ"],
  ["ee", "ई"],
  ["oo", "ऊ"],
  ["uu", "ऊ"],
  ["ii", "ई"],
  ["a", "अ"],
  ["i", "इ"],
  ["u", "उ"],
  ["e", "ए"],
  ["o", "ओ"],
];

/**
 * Phonetic rule-based fallback when name part is not in standard common names dictionary.
 */
function transliteratePhoneticFallback(word: string): string {
  const lower = word.toLowerCase();
  let i = 0;
  let out = "";

  while (i < lower.length) {
    const slice = lower.slice(i);

    // Initial vowel
    if (i === 0) {
      const initVowel = INITIAL_VOWELS.find(([pat]) => slice.startsWith(pat));
      if (initVowel) {
        out += initVowel[1];
        i += initVowel[0].length;
        continue;
      }
    }

    // Consonant match
    const cons = CONSONANTS.find(([pat]) => slice.startsWith(pat));
    if (cons) {
      out += cons[1];
      i += cons[0].length;

      const after = lower.slice(i);
      const vowel = VOWEL_SIGNS.find(([pat]) => after.startsWith(pat));
      if (vowel) {
        out += vowel[1];
        i += vowel[0].length;
      } else if (i < lower.length && /[a-z]/.test(lower[i]!)) {
        // Halant for consonant clusters
        out += "्";
      }
      continue;
    }

    // Medial/Standalone vowel
    const midVowel = VOWEL_SIGNS.find(([pat]) => slice.startsWith(pat));
    if (midVowel) {
      const initEq = INITIAL_VOWELS.find(([pat]) => pat === midVowel[0]);
      out += initEq ? initEq[1] : midVowel[1];
      i += midVowel[0].length;
      continue;
    }

    out += word[i] ?? "";
    i += 1;
  }

  return out;
}

/**
 * Transliterates a single token or word from Roman script to Devanagari.
 */
export function transliterateWord(token: string): string {
  if (!token) return "";
  if (DEVANAGARI_REGEX.test(token)) return token;

  const clean = token.toLowerCase().replace(/[^a-z]/g, "");
  if (!clean) return token;

  // 1. Direct dictionary match for common Indian names
  if (COMMON_HINDI_NAMES[clean]) {
    const dev = COMMON_HINDI_NAMES[clean];
    // Preserve attached punctuation if any
    return token.toLowerCase() === clean
      ? dev
      : token.replace(new RegExp(clean, "i"), dev);
  }

  // 2. Phonetic transliteration rule engine
  return transliteratePhoneticFallback(token);
}

/**
 * Transliterates an entire Roman name string into Devanagari Hindi.
 * Preserves spaces between multiple name parts and handles mixed-script input safely.
 * Example: "Rahul Kumar Das" => "राहुल कुमार दास"
 */
export function transliterateNameToHindi(name: string): string {
  if (!name) return "";
  const trimmed = name.trim();
  if (!trimmed) return "";
  if (DEVANAGARI_REGEX.test(trimmed)) return trimmed;

  return trimmed
    .split(/(\s+)/)
    .map((segment) => {
      if (/^\s+$/.test(segment)) return segment;
      return transliterateWord(segment);
    })
    .join("");
}

/**
 * Dedicated guest-name transliteration and display resolution function.
 *
 * Behavior:
 * - In English mode ("en"): displays original guest name exactly as entered.
 * - In Hindi mode ("hi"):
 *   - If hindiNameOverride is provided and non-empty, uses that override.
 *   - If the original guest name is already in Devanagari, displays it unchanged.
 *   - If written in Roman/English, transliterates to Devanagari using local phonetic transliteration.
 * - Preserves original Roman name and optional corrected Hindi name as separate values.
 *
 * @param name Original guest name (e.g. "Rahul Kumar Das")
 * @param language "en" | "hi"
 * @param hindiNameOverride Optional manual Hindi correction/override
 * @returns The resolved display name for the specified language
 */
export function getGuestDisplayName(
  name: string | null | undefined,
  language: "en" | "hi",
  hindiNameOverride?: string | null
): string {
  const safeName = (name || "").trim();
  if (!safeName) return "";

  // 1. English mode: strictly display the original guest name in Pascal / Title Case
  if (language === "en") {
    return formatGuestName(safeName);
  }

  // 2. Hindi mode:
  // Check for manual correction / override first
  const safeOverride = (hindiNameOverride || "").trim();
  if (safeOverride) {
    return safeOverride;
  }

  // If already Devanagari, keep unchanged
  if (containsDevanagari(safeName)) {
    return safeName;
  }

  // Transliterate Roman letters into Devanagari
  return transliterateNameToHindi(safeName);
}
