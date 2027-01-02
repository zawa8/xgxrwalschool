"use client";

import { useEffect, useRef, useState } from "react";
import Pic from "@/components/Pic";
import type { Chart } from "@/lib/chart-types";
import { anions, cations, compound, type Ion } from "@/lib/ions";
import { wordsFor, type WordItem } from "@/lib/words";
import { buildAudioPlan } from "@/lib/syllables";

const playWord = async (word: string) => {
  const steps = buildAudioPlan(word);
  for (const step of steps) {
    await new Promise<void>((resolve) => {
      const a = new Audio(step.src);
      audio.current = a;
      a.onended = () => resolve();
      a.onerror = () => {
        if (!step.fallbackSrc) return resolve();
        const fb = new Audio(step.fallbackSrc);
        audio.current = fb;
        fb.onended = () => resolve();
        fb.onerror = () => resolve();
        fb.play().catch(() => resolve());
      };
      a.play().catch(() => resolve());
    });
  }
};

const VOWEL_CIRCLES = ["x", "a", "e", "i", "u", "o", "ye", "yi", "xu"] as const;
const HARD_CONSONANTS = ["k", "g", "c", "z", "t", "d", "p", "b", "s", "j", "q"] as const;
const SOFT_CONSONANTS = ["kh", "gh", "ch", "zh", "th", "dh", "ph", "bh", "sh", "jh", "qh"] as const;
const NORMAL_CONSONANTS = ["f", "n", "m", "y", "r", "l", "w"] as const;
const H_MODIFIERS = ["h", "hh", "v"] as const;

type VowelCircle = (typeof VOWEL_CIRCLES)[number];
type HModifier = (typeof H_MODIFIERS)[number];
type PickMode = "consonant" | "vowel" | "h";

function matchesVowel(text: string, vowel: VowelCircle): boolean {
  const w = text.toLowerCase();
  if (vowel === "xu") return w.includes("xu");
  if (vowel === "ye" || vowel === "yi") return w.includes(vowel);
  return w.startsWith(vowel);
}

function matchesH(text: string, mod: HModifier): boolean {
  const w = text.toLowerCase();
  if (mod === "h") {
    if (w.startsWith("h") && !w.startsWith("hh")) return true;
    return NORMAL_CONSONANTS.some((c) => new RegExp(`${c}h(?!h)`).test(w));
  }
  if (mod === "hh") return /hh/.test(w);
  return w.includes("v") && !w.includes("hh");
}

function CircleRow({
  items,
  active,
  onSelect,
  renderLabel,
  ariaLabel,
}: {
  items: readonly string[];
  active: string;
  onSelect: (item: string) => void;
  renderLabel?: (item: string) => string;
  ariaLabel: string;
}) {
  return (
    <div className="chips" role="group" aria-label={ariaLabel}>
      {items.map((item) => {
        const on = item === active;
        return (
          <button
            key={item}
            type="button"
            aria-pressed={on}
            className={on ? "chip on" : "chip"}
            onClick={() => onSelect(item)}
          >
            {renderLabel ? renderLabel(item) : item}
          </button>
        );
      })}
    </div>
  );
}

// consonant in the center circle, vowel combinations in orbit circles (only the vowel x comes before the consonant, all others after it).
// tap a circle -> it speaks its own sound (public/audio/wowels/<label>.mp3): k = the sound k (not the letter name "kay"), ke = the sound ke
function Barakhadi({
  groups,
  vowels,
  caption,
}: {
  groups: { title: string; consonants: string[] }[];
  vowels: string[];
  caption?: string;
}) {
  const hard = groups.find((g) => g.title === "hard")?.consonants ?? [...HARD_CONSONANTS];
  const soft = groups.find((g) => g.title === "soft")?.consonants ?? [...SOFT_CONSONANTS];
  const rawNormal =
    groups.find((g) => g.title === "norml" || g.title === "normxl" || g.title === "normal")
      ?.consonants ?? [...NORMAL_CONSONANTS];
  const norml = Array.from(
    new Set([...rawNormal.filter((c) => c !== "h" && c !== "v"), "f"])
  );

  const consonantGroups = [
    { title: "hard", consonants: hard },
    { title: "soft", consonants: soft },
    { title: "norml", consonants: norml },
  ];

  const [mode, setMode] = useState<PickMode>("consonant");
  const [selConsonant, setSelConsonant] = useState(hard[0] ?? "k");
  const [selVowel, setSelVowel] = useState<VowelCircle>("x");
  const [selH, setSelH] = useState<HModifier>("h");
  const [playing, setPlaying] = useState("");
  const audio = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      audio.current?.pause();
    };
  }, []);

  const speak = (label: string, fallback?: string) => {
    try {
      audio.current?.pause();
      const a = new Audio(`/audio/wowels/${label}.mp3`);
      audio.current = a;
      setPlaying(label);
      a.onended = () => setPlaying("");
      a.onerror = () => {
        if (fallback && fallback !== label) {
          const fb = new Audio(`/audio/wowels/${fallback}.mp3`);
          audio.current = fb;
          fb.onended = () => setPlaying("");
          fb.onerror = () => setPlaying("");
          fb.play().catch(() => setPlaying(""));
        } else {
          setPlaying("");
        }
      };
      a.play().catch(() => setPlaying(""));
    } catch {
      setPlaying("");
    }
  };

  const press = (label: string, fallback?: string) => ({
    role: "button" as const,
    tabIndex: 0,
    "aria-label": `sound ${label}`,
    onClick: () => speak(label, fallback),
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        speak(label, fallback);
      }
    },
  });

  const activeVowels = vowels.length ? vowels : [...VOWEL_CIRCLES];
  const labels = activeVowels.map((v) => (v === "x" ? v + selConsonant : selConsonant + v));
  const N = labels.length;
  const C = 150; // center
  const R = 108; // orbit radius

  const words: WordItem[] = (() => {
    if (mode === "vowel") {
      const direct = wordsFor(selVowel);
      const pool = [
        ...direct,
        ...HARD_CONSONANTS.flatMap((c) => wordsFor(c)),
        ...NORMAL_CONSONANTS.flatMap((c) => wordsFor(c)),
        ...wordsFor("h"),
      ];
      const seen = new Set<string>();
      const out: WordItem[] = [];
      for (const w of direct) {
        const key = w.text.toLowerCase();
        if (!seen.has(key)) {
          seen.add(key);
          out.push(w);
        }
      }
      for (const w of pool) {
        const key = w.text.toLowerCase();
        if (seen.has(key)) continue;
        if (!w.pic || !matchesVowel(w.text, selVowel)) continue;
        seen.add(key);
        out.push(w);
      }
      return out;
    }
    if (mode === "h") {
      const pool = [...HARD_CONSONANTS, ...NORMAL_CONSONANTS, "h"].flatMap((c) => wordsFor(c));
      const seen = new Set<string>();
      return pool.filter((w) => {
        const key = w.text.toLowerCase();
        if (seen.has(key)) return false;
        if (!matchesH(w.text, selH)) return false;
        seen.add(key);
        return true;
      });
    }
    return wordsFor(selConsonant);
  })();

  const sectionHeading =
    mode === "vowel"
      ? `${selVowel === "a" ? "a/aa" : selVowel} wrds`
      : mode === "h"
        ? `${selH === "hh" ? "hh/v" : selH} sound wrds`
        : `${selConsonant} wrds`;

  return (
    <div className="barakhadi">
      <section className="csec">
        <h2 className="ctitle">wowels</h2>
        <CircleRow
          ariaLabel="wowels"
          items={VOWEL_CIRCLES}
          active={mode === "vowel" ? selVowel : ""}
          renderLabel={(v) => (v === "a" ? "a/aa" : v)}
          onSelect={(v) => {
            const vowel = v as VowelCircle;
            setSelVowel(vowel);
            setMode("vowel");
            if (vowel === "x") speak("x", "xk");
            else if (vowel === "a") speak("a", "ka");
            else speak(vowel, `k${vowel}`);
          }}
        />
      </section>

      <section className="csec">
        <h2 className="ctitle">konsonxnts</h2>
        {consonantGroups.map((g) => (
          <div key={g.title} className="cgroup">
            <h3 className="cgroup-title">{g.title}</h3>
            <div className="chips" role="group" aria-label={g.title}>
              {g.consonants.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={mode === "consonant" && selConsonant === c}
                  className={mode === "consonant" && selConsonant === c ? "chip on" : "chip"}
                  onClick={() => {
                    setSelConsonant(c);
                    setMode("consonant");
                    speak(c);
                  }}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="csec">
        <h2 className="ctitle">h sound</h2>
        <CircleRow
          ariaLabel="h sound"
          items={H_MODIFIERS}
          active={mode === "h" ? selH : ""}
          renderLabel={(m) => (m === "hh" ? "hh/v" : m)}
          onSelect={(m) => {
            const mod = m as HModifier;
            setSelH(mod);
            setMode("h");
            if (mod === "hh") speak("hh", "h");
            else if (mod === "v") speak("v", "h");
            else speak("h");
          }}
        />
        <p className="muted">
          h = start of word or after norml konsonxnts; hh (preferred) / v = after hard/soft konsonxnts.
        </p>
      </section>

      <svg viewBox="0 0 300 300" className="orbit-svg" role="group" aria-label={`${selConsonant} with vowels`}>
        <circle cx={C} cy={C} r={R} fill="none" stroke="var(--line)" strokeWidth="2" strokeDasharray="5 5" />
        {labels.map((label, i) => {
          const a = -Math.PI / 2 + (2 * Math.PI * i) / N;
          const x = C + R * Math.cos(a);
          const y = C + R * Math.sin(a);
          const on = playing === label;
          return (
            <g key={label} {...press(label)}>
              <line x1={C} y1={C} x2={x} y2={y} stroke="var(--line)" strokeWidth="1.5" />
              <circle cx={x} cy={y} r={27} fill={on ? "var(--accent)" : "var(--card)"} stroke="var(--accent)" strokeWidth="2.5" />
              <text
                x={x}
                y={y}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={label.length > 3 ? 16 : 19}
                fill={on ? "var(--accent-fg)" : "var(--fg)"}
              >
                {label}
              </text>
            </g>
          );
        })}
        <g {...press(selConsonant)}>
          <circle cx={C} cy={C} r={40} fill="var(--accent)" stroke={playing === selConsonant ? "var(--fg)" : "var(--accent)"} strokeWidth="4" />
          <text x={C} y={C} textAnchor="middle" dominantBaseline="central" fontSize="42" fill="var(--accent-fg)">
            {selConsonant}
          </text>
        </g>
      </svg>
      <p className="muted">wowels: {activeVowels.join(" ")}</p>
      {caption && <p className="muted">{caption}</p>}

      <section className="csec">
        <h3 className="ctitle">{sectionHeading}</h3>
        {words.length === 0 ? (
          <p className="muted">wrds will be added soon.</p>
        ) : (
          <div className="cgrid">
            {words.map((w, idx) => (
              <div key={`${w.text}-${idx}`} className="ccard">
                <div className="cpic">
                  <Pic pic={w.pic} />
                </div>
                <div className="ctext">{w.text}</div>
                {w.note && <div className="cnote">{w.note}</div>}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

// "ca2+" -> ca + small raised 2+ ; "so4" -> so + small lowered 4
function Formula({ f }: { f: string }) {
  return (
    <>
      {f.split(/(\d+)/).map((p, i) => (/^\d+$/.test(p) ? <sub key={i}>{p}</sub> : p))}
    </>
  );
}
function IonSym({ ion, sign }: { ion: Ion; sign: "+" | "-" }) {
  return (
    <>
      <Formula f={ion.sym} />
      <sup>
        {ion.charge > 1 ? ion.charge : ""}
        {sign}
      </sup>
    </>
  );
}

function Ions() {
  return (
    <div className="chart">
      <section className="csec">
        <h3 className="ctitle">xnion (-)</h3>
        <div className="cgrid">
          {anions.map((a) => (
            <div key={a.sym} className="ccard">
              <div className="cbig plain-font">
                <IonSym ion={a} sign="-" />
              </div>
              <div className="ctext">{a.name}</div>
            </div>
          ))}
        </div>
      </section>
      <section className="csec">
        <h3 className="ctitle">kxtion (+)</h3>
        <div className="cgrid">
          {cations.map((c) => (
            <div key={c.sym} className="ccard">
              <div className="cbig plain-font">
                <IonSym ion={c} sign="+" />
              </div>
              <div className="ctext">{c.name}</div>
            </div>
          ))}
        </div>
      </section>
      <section className="csec">
        <h3 className="ctitle">kompounds</h3>
        <div className="tablewrap">
          <table className="ion-table">
            <thead>
              <tr>
                <th />
                {anions.map((a) => (
                  <th key={a.sym} className="plain-font">
                    <IonSym ion={a} sign="-" />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {cations.map((c) => (
                <tr key={c.sym}>
                  <th className="plain-font">
                    <IonSym ion={c} sign="+" />
                  </th>
                  {anions.map((a) => {
                    const x = compound(c, a);
                    return (
                      <td key={a.sym}>
                        <div className="formula plain-font">
                          <Formula f={x.formula} />
                        </div>
                        <div className="cname">{x.name}</div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default function ChartView({ chart }: { chart: Chart }) {
  if (chart.kind === "barakhadi")
    return <Barakhadi groups={chart.groups} vowels={chart.vowels} caption={chart.caption} />;
  if (chart.kind === "ions") return <Ions />;
  return (
    <div className="chart">
      {chart.sections.map((s, i) => (
        <section key={s.title ?? i} className="csec">
          {s.title && <h3 className="ctitle">{s.title}</h3>}
          <div className="cgrid">
            {s.cards.map((c) => (
              <div key={c.text + (c.note ?? "")} className="ccard">
                {c.big && <div className="cbig">{c.big}</div>}
                <div className="cpic">
                  <Pic pic={c.pic} />
                </div>
                <div className="ctext">{c.text}</div>
                {c.note && <div className="cnote">{c.note}</div>}
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
