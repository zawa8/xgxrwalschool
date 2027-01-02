# xnglo / xskii4 specification (`xnglo_spesifikesn.md`)

**status:** active canonical specification (`zawa8/xgxrwalschool/main/xnglo_spesifikesn.md`).

---

## 1. core principles
* **strict lowercase:** no uppercase or letter casing rules (`snake_case` / all lowercase).
* **linear inline vowels (no matras):** devanagari vowel signs (matras) are completely replaced by inline vowel characters placed sequentially after consonants.
* **zero reader ambiguity:** phonetic mappings are designed so readers can read naturally without guessing sounds.

---

## 2. xskii4 character set (23 alphabets + 16 math glyphs)
* **vowels (9):** `x` (`A`, not `Aks`), `a`, `e`, `i`, `u`, `o`, `ye`, `yi`, `xu`
* **aspirate / modifier (1):** `h`
* **hard consonants (11):** `k`, `g`, `c`, `z`, `t`, `d`, `p`, `b`, `s`, `j` (`T`), `q` (`D`)
* **soft consonants (11):** `kh`, `gh`, `ch`, `zh`, `th`, `dh`, `ph`, `bh`, `sh`, `jh` (`Th`), `qh` (`Dh`)
  * *note:* avoid or minimize the use of `j`, `q`, `jh`, and `qh`; `t`, `d`, `th`, and `dh` can be used instead if preferred.
* **normal consonants (7):** `f`, `n`, `m`, `y`, `r`, `l`, `w`
* **`H` sound modifier (`hh` / `v`):** `hh` or `v` (with glyph similar to Unicode `U+2200` `∀`) is used for the `H` sound after hard and soft consonants; `h` is used at the start of a word or after normal consonants.
* **maths4 / gnit4 glyphs (16):** `0123456789LYVWPF` (continuous code points starting from `0x30`, representing 4-finger countables + 1-thumb counter).

---

## 3. vowel & `x` vs `a` rules
* **initial `A` sound (`अ`):** use `x` at the beginning of a word (e.g., `xmerika`, `xfrika`, `xnd`, `xksident`, `xgrii`, `xxd` = Add).
* **medial / final `a` sound:** use `a` inside or at the end of a word (e.g., `kxnxda`, `znana`, `gyiya`).
* **2-character word rule (`aa` retention):** 2-character words cannot start with a single `a`. Words like `aap`, `aaz`, and `aam` retain `aa` at the start so `ap` does not become a 2-character word starting with `a`. Longer words starting with single `a` (e.g., `akh` = aakh, `ata` = aata, `ashu`, `asha`) are valid.
* **pronunciation of `x`:** `x` represents the short `अ` (`A`) sound, never `Aks` (e.g., `X-ray` -> `Aksrey`).

---

## 4. consonant & aspirate rules
* **hard / soft consonant aspiration (`hh`):** use `hh` after hard or soft consonants instead of `v` (e.g., `shhhd` (🍯) = honey, `bhhut`).
* **retroflex (`ढ़`):** mapped to `rr` or `dd` (e.g., `पढ़इया` -> `prryiya`, `चढ़इया` -> `cddyiya`).
* **single-glyph mapping (`च`):** mapped directly to `c` rather than `ch` (e.g., `नचइया` -> `ncyiya`, `बचइया` -> `bcyiya`).
* **`व` / `v` sound:** standardized to `w` (e.g., `गवइया` -> `gwyiya`, `खिवइया` -> `khiwyiya`, `wiolet`, `faiw` = 5).
* **initial / normal consonant `H` sound (`h`):** use single `h` instead of `hh` / `v` at the start of a word or after normal consonants (e.g., `महिला` -> `mhila`, `hllo`).
* **phonetic English & dictionary (`zawa8/xnglodiks`):** compact phonetic forms are used where natural (e.g., `ततइया` -> `ttyiya`, `brother` -> `brodr`, `mother` -> `mdr`, `dancer` -> `dansr`). Because making English strictly phonetic is complex, `zawa8/xnglodiks` will be maintained with columns `e26`, `xe22`, and `xh23`.

---

## 5. `ye` vs `yi` position & next-letter rules
To eliminate front/palatal matras like `ै` (ai) and split vowels like `इ` (i) linearly without confusion:

| position & pattern | devanagari mapping | rule & phonetic logic | examples |
| :--- | :--- | :--- | :--- |
| **`ye` at start** | **ये** (य + ए) | initial `य` followed by `ए` sound (for initial `ऐ`, use `xe`, e.g., `ऐसा` -> `xesa`). | `ये` = `ye`, `येल` = `yel` |
| **`ye` in between / end** | **ै** (before non-`य` consonant) | used when `ै` matra is followed by any consonant other than `य` (e.g., `स`, `ल`, `प`). | `कैसा` = `kyesa`, `मैला` = `myela`, `है` = `hye` |
| **`yi` at start** | **यि** (य + इ) | initial `य` followed by short `इ` sound. | `यिन` = `yin`, `यितना` = `yitna` |
| **`yi` in between / end** | **इ** (in between) / **ै** (before `य` / `या`) | used when medial `इ` or `ै` precedes `य` / `या`, preventing awkward `yeya` clusters. | `भइया` = `bhyiya`, `गइया` = `gyiya`, `नइया` = `nyiya`, `गई` = `gyi` |

---

## 6. `o` (`ओ`) & `ou` (`औ`) rules
Rounded/labial vowels (`ओ`, `औ`, and medial `उ` splits) are mapped linearly without matras:

| pattern / sound | devanagari mapping | rule & phonetic logic | examples |
| :--- | :--- | :--- | :--- |
| **`o` (`ओ`)** | **ओ** / **ो** | represents the standard `ओ` vowel or `ो` matra. | `वो` = `wo`, `वोट` = `wot`, `दौड़` = `dorr` |
| **`ou` (`औ`)** | **औ** / **ौ** | represents the `औ` vowel or `ौ` matra in medial/final positions (initial `औ` can use `xo`, e.g., `औरत` -> `xorxt`, `और` -> `xor`). | `कौन` = `koun`, `नौका` = `nouka`, `कौआ` = `koua`, `बौआ` = `boua` |
| **`xu` (`उ` split)** | **उ** (medial) | represents medial `उ` in split vowel words. | `कउआ` = `kxua`, `बउआ` = `bxua`, `गउआ` = `gxua` |

---

## 7. verified reference lexicon

### a. `yi` medial words (`इ` / `ै` before `य`)
* `भइया` (भैया) = `bhyiya` (`brodr` / `brother`)
* `नइया` (नैया) = `nyiya` (`boxt` = `byot` = ⛵ = `boat`)
* `मइया` (मैया) = `myiya` (`mdr` = `mother`)
* `गइया` (गैया) = `gyiya` (`kao`)
* `रुपइया` (रुपैया) = `rupyiya` (`rupi`)
* `ततइया` (ततैया) = `ttyiya` (`wasp`)
* `गवइया` (गवैया) = `gwyiya` (`singer`)
* `खिवइया` (खिवैया) = `khiwyiya` (`boytmyn`)
* `नचइया` (नचैया) = `ncyiya` (`dansr`)
* `बचइया` (बचैया) = `bcyiya` (`sawior`)
* `पढ़इया` (पढ़ैया) = `prryiya` (`reader`)
* `चढ़इया` (चढ़ैया) = `cddyiya` (`climber`)
* `दइया` (दैया) = `dyiya`
* `सइयां` (सैयां) = `syiya`
* `कन्हइया` (कन्हैया) = `knhyiya` (`krishna`)
* `बिंदइया` = `bindyiya`
* `बिंदिया` = `bindiya`

### b. `ye` medial words & contrasts
* `कैसा` = `kyesa`
* `मैला` = `myela` (contrasts with `महिला` = `mhila`)

### c. `o` / `ou` / `xu` medial words
* `कौन` = `koun`
* `नौका` = `nouka` (`byot` = ⛵)
* `कौआ` = `koua` (`kro`)
* `कउआ` = `kxua` (`kro`)
* `बौआ` = `boua`
* `बउआ` = `bxua`

### d. standard xnglo english / proper noun adaptations
* `America` = `xmerika`
* `Canada` = `kxnxda`
* `Africa` = `xfrika`
* `X-ray` = `Aksrey`
* `Add` (+) = `xxd`
* `Accident` = `xksident`
* `experiment` = `ekspriment`
* `Janana` = `znana`
* `break` = `brek`
