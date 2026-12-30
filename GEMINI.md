# xgxrwalschool — Project Rules & Progress (`zemini` branch)

Repo: `https://github.com` (branch: `zemini`, auto-deploys to Vercel).

## 1. Strict `xnglo` Spelling & Script Rules
1. **Strictly lowercase everywhere (`no cxpitxl`):** Never use `A-Z` anywhere in `.txt` lessons, `.json` quizzes, titles, or `lib/curriculum.ts` (e.g., `s.i.`, `i = q / t`, `atp`, `dna`, `1857 ka swjnjrja sngram`).
2. **`a` only for the long `आ` (aa) sound (`a onli used if aa sound`):**
   - Use `a` ONLY where Hindi has an `आ` matra or `आ` vowel (e.g., `dhara`, `majrk`, `smanupaji`, `qhaju`, `zgt`, `rsaynik`, `paqp`).
   - Never put `a` for short `अ` (use `x` at word-start like `xnu`, `xdish`, `xbhikriya`, `xqhaju`, `xnuwanshiki`, or omit inside words like `niym`, `zgt`, `prmanu`, `srl`, `smuccy`).
3. **Two alphabets (`xh26` vs `xh23`):**
   - **Lesson `.txt` files (`content/xnglohindi/<subject>/<slug>.txt`) → pure `xh26`:**
     - `j` = त (`kvhje`, `hoja`, `bharj`), `q` = द (`pqarjh`, `quniya`, `qisha`), `v` = silent spacer (`rvhje`, `kvhje`, `bqqhv`), `x` = अ (`xur`, `xgar`, `xdish`), `z` = ज (`ziwn`, `zaja`, `znk`).
     - Line 1 is the lesson title (shown in the dropdown). Include sections: explanation paragraphs, `shbqarjh`, `rikj sjhan bhriye`, `svi milan kizie`, and `kuestion xur ans`.
   - **Quiz `.json` files (`content/quiz/<subject>/<slug>.json`) → pure `xh23`:**
     - **NO `j`, `q`, `v` allowed** (`t` = त, `d` = द, `c` = च, `z` = ज, `x` = अ).
     - Format: JSON array of 10 objects `[{"q": "...", "options": ["...", "...", "...", "..."], "answer": 0, "why": "..."}]` (`answer` is always `0` unless randomized; the UI shuffles options).

## 2. Architecture & Wiring (`lib/curriculum.ts`)
- Build script reads `content/xnglohindi/<subject>/<slug>.txt` and `content/quiz/<subject>/<slug>.json` into `lib/lessons.generated.ts`.
- Subject folder names must match `lib/curriculum.ts` keys:
  - Classes 1–12 Hindi: `xnglohindi`
  - Classes 5–8 Science: `science`
  - Classes 5–10 Social Science: `social-science`
  - Classes 9–10 Chemistry: `kemistry` (keep Class 9 `xnion kxtion chart` intact!)
  - Classes 11–12 Chemistry: `chemistry`
  - Classes 9–12 Physics: `physics`
  - Classes 9–12 Biology: `biology`
  - Classes 5–12 Maths: `mxths5`

## 3. Completed & Live on `zemini` (68 Wired Lessons + 680 MCKs)
- **`xnglohindi` (Classes 1–12 `paathmala`):** 24 lessons + 240 MCKs (wired).
- **`science` (Classes 5–8 `wigyan`):** 8 lessons + 80 MCKs (wired).
- **`physics` (Classes 9–12 `bhautiki`):** 8 lessons + 80 MCKs (wired).
- **`kemistry` / `chemistry` (Classes 9–12 `rsayn`):** 8 lessons + 80 MCKs (wired, plus `xnion kxtion chart`).
- **`social-science` (Classes 5–10 `samazik wigyan`):** 12 lessons + 120 MCKs (wired).
- **`biology` (Classes 9–12 `ziw wigyan`):** 8 lessons + 80 MCKs (wired).

## 4. In Progress — Next Resume Point (`mxths5`)
Already committed on `zemini` (not yet wired into `lib/curriculum.ts`):
- Class 11 `mxths5`: `smuccy_xur_fln` (`.txt` + `.json` done) and `jrikonmiji_fln` (`.txt` + `.json` done).
- Class 12 `mxths5`: `xwklz_xur_smakln` (`.txt` + `.json` done) and `awiyuh_xur_sarnik` (`.txt` + `.json` done).
- Class 5 `mxths5`: `bhinn_xur_qshmlw.txt` (done) → **Next file to create is `content/quiz/mxths5/bhinn_xur_qshmlw.json`**, followed by Class 5 Lesson 2 and Classes 6–10 `mxths5`, then wiring `MATHS_BY_CLASS` into `lib/curriculum.ts`.

## 5. Workflow Style
- Give **one file at a time** (exact GitHub path + copy-pasteable content). Wait for user reply `d` before sending the next file.
