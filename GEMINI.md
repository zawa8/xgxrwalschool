# xgxrwalschool — gemini content & curriculum guide

## 1. spelling & script rules (`xh23`)
* **all lowercase only**: no capital letters anywhere in `.txt`, `.json`, or file paths.
* **preferred `xh23` consonants (no `j`, `q`, `v` characters)**:
  * `t` = ट (`tmatr`) and त (`trbuz`) — **`t` is preferred** (`j` is only for त, avoid `j`).
  * `d` = ड (`doktr`) and द (`dwai`) — **`d` is preferred** (`q` is only for द, avoid `q`).
  * `th` = ठ/थ, `dh` = ढ/ध
  * `c` = च, `ch` = छ, `z` = ज, `zh` = झ
  * `x` = अ (word-initial short a), `a` = आ (long आ only)
  * `ou` = औ, `ai` / `ye` = ऐ
* **H sound after hard/soft consonants**: use `hh` (preferable over `v`) after `k g c z t d p b s` / `kh gh ch zh th dh ph bh sh` (e.g., `bhhut`, `khhte`, `zghh`, `shhi`, `zhhaz`).
* **exceptions**: standard english/math/code symbols inside formulas (`sqrt`, `sin`, `cos`, `tan`, `log`, `l.h.s.`, `r.h.s.`, `a.p.`) remain readable.

## 2. file structure & format
* **lesson text**: `content/xnglohindi/<subject>/<slug>.txt`
  * line 1: lesson title
  * 3 short paragraphs explaining the concept
  * `shbdarth` (5 key terms)
  * `rikt sthan bhriye` (5 fill-in-the-blanks with answers in parentheses)
  * `shhi milan kizie` (5 matching pairs using `->`)
  * `kuestion xur ans` (4 Q&As using `prshn 1:` / `uttr:`)
* **quiz mcks**: `content/quiz/<subject>/<slug>.json`
  * JSON array of 10 objects: `{"q": "...", "options": ["...", "...", "...", "..."], "answer": 0, "why": "..."}`
  * always keep the correct option at index `0` (`"answer": 0`).
* **picture charts (optional, for classes 1–4)**: `lib/charts.ts`
  * key `"<subject>/<slug>"` with `kind: "cards"` and emoji/svg cards.
* **curriculum wiring**: `lib/curriculum.ts`
  * map `<SUBJECT>_BY_CLASS` to `chapter("<subject>", "<chapter_title>", <slugs>)`.

## 3. completed subjects
* **`xnglohindi`**: `paathmala` (classes 1–12) + `wyakrn` (classes 1–10)
* **`science` / `physics` / `kemistry` / `biology` / `social-science`**: classes 5–12
* **`mxths5` (`gnij`)**: classes 5–12 (16 lessons + 160 mcks)
  * class 5: `bhinn_xur_qshmlw`, `kshetrfl_xur_primap`
  * class 6: `purnank`, `xnupaj_xur_smanupaj`
  * class 7: `primiy_snkhyaen`, `ghajank_xur_ghaj`
  * class 8: `ek_cr_wale_rkhik_smikrn`, `wrg_xur_wrgmul`
  * class 9: `snkhya_pqqhji`, `bvupq`
  * class 10: `qwighaj_smikrn`, `smanjr_shreniya`
  * class 11: `smuccy_xur_fln`, `jrikonmiji_fln`
  * class 12: `xwklz_xur_smakln`, `awiyuh_xur_sarnik`
* **`ews` (`pryawrn xdhyyn`)**: classes 1–4 (8 lessons + 80 mcks + 8 picture card charts in `lib/charts.ts`)
  * class 1: `mera_priwar_xur_ghr`, `hmara_bhozn_xur_pani`
  * class 2: `poudhe_xur_zntu`, `hmare_shrir_ke_xng`
  * class 3: `yatayat_xur_sncar_ke_sadhn`, `hmare_shhayk_xur_tyohar`
  * class 4: `pryawrn_xur_swcchta`, `mosm_xur_ritue`

## 4. upcoming subjects (next in queue)
* **`mxths`** (classes 1–4)
* **`gnit4`** (4-fingers + 1-thumb base-5/16 math system, classes 5–12)
* **`python`**, **`ai`**, **`computer`** (classes 11–12)
* **`xccountxncy`**, **`economics`** (classes 11–12)
