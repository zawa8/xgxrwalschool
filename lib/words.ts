// words shown under the wowels chart for the selected consonant/vowel (k -> kml kro kar kait ...)
import { charts } from "./charts";
import type { Pic } from "./chart-types";

export type WordItem = { text: string; note?: string; pic?: Pic };

const e = (cp: number) => String.fromCodePoint(cp);

// written by the owner (2026-12-22): "if user selected k then: kml kro kar kait kela kek kutta kulfi koxt kohni(elbow) kiy(cabi) kyese kyi kxua(krow)"
const OWNER: Record<string, WordItem[]> = {
  k: [
    { text: "kml", pic: { svg: "lotus" } },
    { text: "kro" },
    { text: "kar" },
    { text: "kait", pic: { emoji: e(0x1fa81) } },
    { text: "kela", pic: { emoji: e(0x1f34c) } },
    { text: "kek", pic: { emoji: e(0x1f370) } },
    { text: "kutta", pic: { emoji: e(0x1f415) } },
    { text: "kulfi", pic: { emoji: e(0x1f366) } },
    { text: "koxt", pic: { emoji: e(0x1f9e5) } },
    { text: "kohni", note: "elbow", pic: { svg: "elbow" } },
    { text: "kiy", note: "cabi", pic: { emoji: e(0x1f511) } },
    { text: "kyese" },
    { text: "kyi" },
    { text: "kxua", note: "krow", pic: { emoji: e(0x1f426) } },
  ],
  x: [
    { text: "xnar", pic: { svg: "pomegranate" } },
    { text: "xpple", pic: { emoji: e(0x1f34e) } },
    { text: "xksrey", note: "x-ray", pic: { emoji: e(0x1fa7b) } },
    { text: "xmrud", pic: { svg: "guava" } },
    { text: "xnda", pic: { emoji: e(0x1f95a) } },
    { text: "xmerika", pic: { emoji: e(0x1f5fd) } },
    { text: "xfrika", pic: { emoji: e(0x1f30d) } },
    { text: "xnqr", note: "in", pic: { svg: "inside" } },
    { text: "xxd", note: "+" },
    { text: "xgr", note: "if?" },
    { text: "xgla", note: "nekst" },
  ],
    e: [
    { text: "eet", note: "8", pic: { emoji: e(0x0038) + e(0xfe0f) + e(0x20e3) } },
    { text: "eliphent", note: "hathi", pic: { emoji: e(0x1f418) } },
    { text: "egg", note: "xnda", pic: { emoji: e(0x1f95a) } },
  ],
  i: [
    { text: "idli", pic: { emoji: e(0x1f35a) } },
    { text: "imli", note: "tamarind", pic: { emoji: e(0x1fad0) } },
    { text: "iikh", note: "sugarcane", pic: { emoji: e(0x1f33f) } },
    { text: "ink", pic: { emoji: e(0x1f58b) } },
    { text: "inzn", note: "engine", pic: { emoji: e(0x1f682) } },
    { text: "iit", note: "bricks", pic: { emoji: e(0x1f9f1) } },
  ],
  u: [
    { text: "uut", note: "camel", pic: { emoji: e(0x1f42a) } },
    { text: "ullu", note: "owl", pic: { emoji: e(0x1f989) } },
    { text: "uun", note: "wool", pic: { emoji: e(0x1f9f6) } },
    { text: "umr", note: "age / eyz", pic: { emoji: e(0x23f3) } },
  ],
  o: [
    { text: "orenz", note: "sntra", pic: { emoji: e(0x1f34a) } },
    { text: "oks", note: "ox", pic: { emoji: e(0x1f402) } },
    { text: "oniyn", note: "pyaz", pic: { emoji: e(0x1f9c5) } },
    { text: "oil", note: "tel", pic: { emoji: e(0x1f6e2) } },
    { text: "open", note: "khula", pic: { emoji: e(0x1f513) } },
  ],
};

const HARD = new Set(["k", "g", "c", "z", "t", "d", "p", "b", "s", "j", "q"]);

// Collapse known spelling pairs when deduplicating so stale chart entries don't double up.
function dedupeKey(text: string): string {
  const norm = text.trim().toLowerCase();
  if (norm === "xndr" || norm === "xnqr") return "xnqr";
  return norm;
}

// every picture word of the charts, in the order of the charts (alphabets first)
function chartWords(): WordItem[] {
  const out: WordItem[] = [];
  const seen = new Set<string>();
  for (const chart of Object.values(charts)) {
    if (chart.kind !== "cards") continue;
    for (const s of chart.sections) {
      for (const c of s.cards) {
        if (!c.pic) continue;
        const key = dedupeKey(c.text);
        if (seen.has(key)) continue;
        seen.add(key);
        out.push({ text: c.text, note: c.note, pic: c.pic });
      }
    }
  }
  return out;
}

export function wordsFor(sel: string): WordItem[] {
  const seen = new Set<string>();
  const res: WordItem[] = [];
  const add = (w: WordItem) => {
    const key = dedupeKey(w.text);
    if (!seen.has(key)) {
      seen.add(key);
      res.push(w);
    }
  };
  (OWNER[sel] ?? []).forEach(add);
  for (const w of chartWords()) {
    if (!w.text.startsWith(sel)) continue;
    if (HARD.has(sel) && w.text[1] === "h") continue; // sh / kh ... words belong to the soft consonants
    add(w);
  }
  return res;
}
