// Syllable splitter and offline audio fallback helper for xnglo words
// Pairs with clips stored in public/audio/wowels/<label>.mp3

export type AudioStep = {
  /** Token produced by splitXnglo (e.g., "xm", "b", "re", "la") */
  token: string;
  /** Primary mp3 path under /audio/wowels/ */
  src: string;
  /** Optional fallback mp3 path when the primary clip is missing */
  fallbackSrc?: string;
};

const SOFT_CONSONANTS = [
  "kh", "gh", "ch", "zh", "th", "dh", "ph", "bh", "sh", "jh", "qh",
] as const;
const HARD_CONSONANTS = [
  "k", "g", "c", "z", "t", "d", "p", "b", "s", "j", "q",
] as const;
const NORMAL_CONSONANTS = [
  "f", "n", "m", "y", "r", "l", "w", "h", "v",
] as const;

// Multi-char units first so greedy prefix matching doesn't split them early
const CONSONANTS: readonly string[] = [
  ...SOFT_CONSONANTS,
  ...HARD_CONSONANTS,
  ...NORMAL_CONSONANTS,
];

const VOWELS: readonly string[] = [
  "ye", "yi", "xu", "a", "e", "i", "u", "o", "x",
];

/** Fallback clip names when a specific label has no standalone mp3 */
export const AUDIO_FALLBACKS: Readonly<Record<string, string>> = {
  x: "xk",
  a: "ka",
  hh: "h",
  v: "h",
};

/**
 * Returns the fallback clip basename for a token, if one exists.
 * - Direct map handles x -> xk, a -> ka, hh -> h, v -> h.
 * - Other standalone vowels (e, i, u, o, ye, yi, xu) fall back to k<vowel>.
 */
export function fallbackClipFor(token: string): string | undefined {
  if (AUDIO_FALLBACKS[token]) return AUDIO_FALLBACKS[token];
  if (VOWELS.includes(token) && token !== "x" && token !== "a") {
    return `k${token}`;
  }
  return undefined;
}

/**
 * Splits an xnglo word into playable syllable/phoneme tokens.
 *
 * Priority order:
 * 1. `x` + consonant (when followed by another consonant or end of word) -> e.g. `xmbrela` -> `xm`
 * 2. Consonant + vowel (when clip exists if `availableClips` is provided) -> e.g. `si`, `le`, `ri`, `la`
 * 3. Bare consonant (soft multi-char checked before single-char) -> e.g. `ch`, `b`, `k`, `n`, `t`
 * 4. Standalone vowel / diphthong -> e.g. `e`, `ye`, `yi`, `xu`
 *
 * Examples:
 * - "eksilent" -> ["e", "k", "si", "le", "n", "t"]
 * - "shye"     -> ["sh", "ye"] (or ["shye"] if shye.mp3 is in availableClips)
 * - "chxu"     -> ["ch", "xu"] (or ["chxu"] if chxu.mp3 is in availableClips)
 * - "chjri"    -> ["ch", "j", "ri"]
 * - "xmbrela"  -> ["xm", "b", "re", "la"]
 */
export function splitXnglo(word: string, availableClips?: ReadonlySet<string>): string[] {
  const s = word.toLowerCase().trim();
  const out: string[] = [];
  let i = 0;

  while (i < s.length) {
    if (s[i] === " ") {
      i++;
      continue;
    }

    // 1. x + consonant (Barakhadi rule: only vowel x precedes the consonant)
    if (s[i] === "x") {
      const c = CONSONANTS.find((con) => s.startsWith(con, i + 1));
      if (c) {
        const nextIdx = i + 1 + c.length;
        const nextIsVowel = VOWELS.some((v) => s.startsWith(v, nextIdx));
        const pair = `x${c}`;
        if (!nextIsVowel && (!availableClips || availableClips.has(pair))) {
          out.push(pair);
          i = nextIdx;
          continue;
        }
      }
    }

    // 2. consonant + vowel (CV pair) or bare consonant
    const c = CONSONANTS.find((con) => s.startsWith(con, i));
    if (c) {
      const v = VOWELS.find((vow) => s.startsWith(vow, i + c.length));
      if (v) {
        const cv = `${c}${v}`;
        if (!availableClips || availableClips.has(cv)) {
          out.push(cv);
          i += c.length + v.length;
          continue;
        }
      }
      out.push(c);
      i += c.length;
      continue;
    }

    // 3. standalone vowel / diphthong
    const v = VOWELS.find((vow) => s.startsWith(vow, i));
    if (v) {
      out.push(v);
      i += v.length;
      continue;
    }

    // Unknown character fallback (punctuation/digits skipped by caller if needed)
    out.push(s[i]);
    i++;
  }

  return out;
}

/**
 * Converts a word into ordered mp3 playback steps with primary and fallback paths.
 */
export function buildAudioPlan(
  word: string,
  availableClips?: ReadonlySet<string>,
  basePath = "/audio/wowels"
): AudioStep[] {
  return splitXnglo(word, availableClips).map((token) => {
    const fb = fallbackClipFor(token);
    return {
      token,
      src: `${basePath}/${token}.mp3`,
      ...(fb && fb !== token ? { fallbackSrc: `${basePath}/${fb}.mp3` } : {}),
    };
  });
}
