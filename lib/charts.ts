import type { Chart } from "./chart-types";

// chart chapters of the "charts" subject. key = "charts/<chapter title>". all text is in xnglo spelling.
// words written by the owner are kept as he wrote them; the other words were made with scripts/xnglo-words.mjs (xnglotr + e23).
export const charts: Record<string, Chart> = {
  "charts/xnglo xlphabets": {
    kind: "cards",
    sections: [
      { title: "x", cards: [{ text: "xnar", pic: { svg: "pomegranate" } }, { text: "xmrud", pic: { svg: "guava" } }, { text: "xpple", pic: { emoji: "\u{1F34E}" } }, { text: "xrzun", pic: { emoji: "\u{1F3F9}" } }, { text: "xgxrbtti", pic: { svg: "incense" } }, { text: "xnda", pic: { emoji: "\u{1F95A}" } }, { text: "xmerika", pic: { emoji: "\u{1F5FD}" } }, { text: "xfrika", pic: { emoji: "\u{1F30D}" } }, { text: "xzgr", pic: { emoji: "\u{1F40D}" } }, { text: "xndr", note: "in", pic: { svg: "inside" } }, { text: "xndroid", pic: { emoji: "\u{1F916}" } } ] },
      { title: "a", cards: [{ text: "alu", pic: { emoji: "\u{1F954}" } }, { text: "aam", pic: { emoji: "\u{1F96D}" } }, { text: "aakh", pic: { emoji: "\u{1F441}\uFE0F" } }, { text: "ata", note: "flour", pic: { svg: "flour" } }, { text: "angxn", note: "floor", pic: { svg: "floor" } }, { text: "aina", note: "mirror", pic: { svg: "mirror" } }, { text: "arti", note: "worship with diya", pic: { emoji: "\u{1FA94}" } } ] },
      { title: "e", cards: [{ text: "enxk", pic: { emoji: "\u{1F453}" } }, { text: "erri", note: "xnkle", pic: { emoji: "\u{1F9B6}" } }, { text: "eet", note: "8", pic: { emoji: "8\uFE0F\u20E3" } }, { text: "eliphent", note: "hathi", pic: { emoji: "\u{1F418}" } } ] },
      { title: "i", cards: [{ text: "iit", note: "brick", pic: { emoji: "\u{1F9F1}" } }, { text: "iikh", note: "sugxrken", pic: { svg: "sugarcane" } }, { text: "inzn", pic: { emoji: "\u{1F682}" } }, { text: "imli", pic: { svg: "tamarind" } }, { text: "idli", pic: { svg: "idli" } } ] },
      { title: "u", cards: [{ text: "ullu", pic: { emoji: "\u{1F989}" } }, { text: "uut", pic: { emoji: "\u{1F42B}" } }] },
      { title: "o", cards: [{ text: "ozar", pic: { emoji: "\u{1F6E0}\uFE0F" } }, { text: "oth", pic: { emoji: "\u{1F444}" } }] },
      { title: "h", cards: [{ text: "hath", pic: { emoji: "\u{270B}" } }, { text: "hl", pic: { svg: "plough" } }, { text: "hathi", pic: { emoji: "\u{1F418}" } }] },
      { title: "c", cards: [{ text: "cand", pic: { emoji: "\u{1F319}" } }, { text: "cmmc", pic: { emoji: "\u{1F944}" } }, { text: "ciriya", pic: { emoji: "\u{1F426}" } }] },
      { title: "g", cards: [{ text: "gay", pic: { emoji: "\u{1F404}" } }, { text: "gazr", pic: { emoji: "\u{1F955}" } }, { text: "gend", pic: { emoji: "\u{26BD}" } }] },
      { title: "w", cards: [{ text: "wn", pic: { emoji: "\u{1F332}" } }, { text: "wrsha", pic: { emoji: "\u{1F327}\uFE0F" } }, { text: "wayuyan", pic: { emoji: "\u{2708}\uFE0F" } }] },
      { title: "b", cards: [{ text: "bkri", pic: { emoji: "\u{1F410}" } }, { text: "btkh", pic: { emoji: "\u{1F986}" } }, { text: "bndr", pic: { emoji: "\u{1F412}" } }] },
      { title: "d", cards: [{ text: "diya", pic: { emoji: "\u{1FA94}" } }, { text: "dant", pic: { emoji: "\u{1F9B7}" } }, { text: "dwar", pic: { emoji: "\u{1F6AA}" } }] },
      { title: "f", cards: [{ text: "ful", pic: { emoji: "\u{1F338}" } }, { text: "fl", pic: { emoji: "\u{1F347}" } }] },
      { title: "k", cards: [{ text: "kml", pic: { svg: "lotus" } }, { text: "klm", pic: { emoji: "\u{1F58A}\uFE0F" } }, { text: "kbutr", pic: { emoji: "\u{1F54A}\uFE0F" } }] },
      { title: "l", cards: [{ text: "lomri", pic: { emoji: "\u{1F98A}" } }, { text: "lal", pic: { color: "#e53935" } }] },
      { title: "m", cards: [{ text: "mchli", pic: { emoji: "\u{1F41F}" } }, { text: "mor", pic: { emoji: "\u{1F99A}" } }, { text: "mkan", pic: { emoji: "\u{1F3E0}" } }] },
      { title: "n", cards: [{ text: "nl", pic: { emoji: "\u{1F6B0}" } }, { text: "naw", pic: { emoji: "\u{26F5}" } }, { text: "ndi", pic: { emoji: "\u{1F3DE}\uFE0F" } }] },
      { title: "p", cards: [{ text: "ptng", pic: { emoji: "\u{1FA81}" } }, { text: "ptr", pic: { emoji: "\u{2709}\uFE0F" } }, { text: "pvarr", note: "mounten", pic: { emoji: "\u26F0\uFE0F" } } ] },
      { title: "r", cards: [{ text: "rel", pic: { emoji: "\u{1F686}" } }, { text: "riksha", pic: { emoji: "\u{1F6FA}" } }] },
      { title: "s", cards: [{ text: "samp", pic: { emoji: "\u{1F40D}" } }, { text: "surz", pic: { emoji: "\u{2600}\uFE0F" } }] },
      { title: "t", cards: [{ text: "tara", pic: { emoji: "\u{2B50}" } }, { text: "tota", pic: { emoji: "\u{1F99C}" } }, { text: "tmatr", pic: { emoji: "\u{1F345}" } }] },
      { title: "y", cards: [{ text: "yog", pic: { emoji: "\u{1F9D8}" } }] },
      { title: "z", cards: [{ text: "zl", pic: { emoji: "\u{1F4A7}" } }, { text: "zvaz", note: "ship", pic: { emoji: "\u{1F6A2}" } }, { text: "zebra", pic: { emoji: "\u{1F993}" } }, { text: "zhag", note: "froth", pic: { svg: "froth" } }, { text: "zhrna", pic: { svg: "waterfall" } } ] }
    ],
  },
  "charts/dizits": {
    kind: "cards",
    sections: [{ cards: [{ text: "wn", big: "1" }, { text: "tuu", big: "2" }, { text: "three", big: "3" }, { text: "four", big: "4" }, { text: "faiw", big: "5" }, { text: "siks", big: "6" }, { text: "sewen", big: "7" }, { text: "eet", big: "8" }, { text: "nain", big: "9" }, { text: "ten", big: "10" }] }],
  },
  "charts/deys": {
    kind: "cards",
    sections: [{ cards: [{ text: "sndey", big: "1" }, { text: "mndey", big: "2" }, { text: "tiyusdey", big: "3" }, { text: "wednesday", big: "4" }, { text: "thursday", big: "5" }, { text: "fraidey", big: "6" }, { text: "seterdey", big: "7" }] }],
  },
  "charts/mnth nems": {
    kind: "cards",
    sections: [{ cards: [{ text: "znwri", note: "31", big: "1" }, { text: "frwri", note: "28/29", big: "2" }, { text: "march", note: "31", big: "3" }, { text: "xpril", note: "30", big: "4" }, { text: "myi", note: "31", big: "5" }, { text: "zuun", note: "30", big: "6" }, { text: "zulai", note: "31", big: "7" }, { text: "xgxst", note: "31", big: "8" }, { text: "september", note: "30", big: "9" }, { text: "xktubr", note: "31", big: "10" }, { text: "nwxmbr", note: "30", big: "11" }, { text: "disxmbr", note: "31", big: "12" }] }],
  },
  "charts/color nems": {
    kind: "cards",
    sections: [{ cards: [{ text: "red", note: "lal", pic: { color: "#e53935" } }, { text: "blue", note: "nila", pic: { color: "#1e88e5" } }, { text: "green", note: "hra", pic: { color: "#43a047" } }, { text: "yellow", note: "pila", pic: { color: "#fdd835" } }, { text: "white", note: "sfed", pic: { color: "#ffffff" } }, { text: "black", note: "kala", pic: { color: "#212121" } }, { text: "orange", note: "narngi", pic: { color: "#fb8c00" } }, { text: "pink", note: "gulabi", pic: { color: "#f48fb1" } }, { text: "brown", note: "bhura", pic: { color: "#795548" } }, { text: "purple", note: "baingni", pic: { color: "#8e24aa" } }] }],
  },
  "charts/wowels": {
    kind: "barakhadi",
    // owner: wowels are x a e i u o ye yi xu; consonants are of 3 types: hard, soft, normxl.
    // only the vowel x comes before the consonant (xk); all others come after it (ka ... kxu). soft = hard + h (claude made the list)
    groups: [
      { title: "hard", consonants: ["k", "g", "c", "z", "t", "d", "p", "b", "s", "j", "q"] },
      { title: "soft", consonants: ["kh", "gh", "ch", "zh", "th", "dh", "ph", "bh", "sh", "jh", "qh"] },
      { title: "normxl", consonants: ["n", "m", "l", "y", "r", "w", "h", "v"] },
    ],
    vowels: ["x", "a", "e", "i", "u", "o", "ye", "yi", "xu"],
    caption: "x wowel comes before consonant, rest come after it (kxu)",
  },
  "charts/shrir ke xng": {
    kind: "cards",
    sections: [{ cards: [
      { text: "hath", pic: { emoji: "\u{270B}" } },
      { text: "htheli", pic: { emoji: "\u{1F590}\uFE0F" } },
      { text: "kohni", pic: { svg: "elbow" } },
      { text: "akh", pic: { emoji: "\u{1F441}\uFE0F" } },
      { text: "nak", pic: { emoji: "\u{1F443}" } },
      { text: "kan", pic: { emoji: "\u{1F442}" } },
      { text: "munh", pic: { emoji: "\u{1F444}" } },
      { text: "dant", pic: { emoji: "\u{1F9B7}" } },
      { text: "zibh", pic: { emoji: "\u{1F445}" } },
      { text: "ungli", pic: { emoji: "\u{1F446}" } },
      { text: "xngutha", pic: { emoji: "\u{1F44D}" } },
      { text: "pair", pic: { emoji: "\u{1F9B6}" } },
      { text: "tang", pic: { emoji: "\u{1F9B5}" } },
      { text: "ghutna", pic: { svg: "knee" } },
      { text: "dil", pic: { emoji: "\u{2764}\uFE0F" } },
      { text: "dimag", pic: { emoji: "\u{1F9E0}" } },
      { text: "hddi", pic: { emoji: "\u{1F9B4}" } },
      { text: "bazu", pic: { emoji: "\u{1F4AA}" } },
    ] }],
  },
  "charts/okyupesxns/rozgar": {
    kind: "cards",
    sections: [{ cards: [
      { text: "teylr", note: "drzi", pic: { emoji: "\u{2702}\uFE0F" } },
      { text: "moci", note: "koblr", pic: { emoji: "\u{1F45E}" } },
      { text: "dukandar", note: "shopkeeper", pic: { emoji: "\u{1F3EA}" } },
      { text: "doktr", pic: { emoji: "\u{1FA7A}" } },
      { text: "xdhyapk", note: "teacher", pic: { emoji: "\u{1F4DA}" } },
      { text: "kisan", note: "farmer", pic: { emoji: "\u{1F33E}" } },
      { text: "lohar", note: "blacksmith", pic: { emoji: "\u{1F528}" } },
      { text: "kumhar", note: "potter", pic: { emoji: "\u{1F3FA}" } },
      { text: "nai", note: "barber", pic: { emoji: "\u{1F488}" } },
      { text: "dhobi", note: "washerman", pic: { emoji: "\u{1F9FA}" } },
      { text: "pulis", note: "police", pic: { emoji: "\u{1F46E}" } },
      { text: "sainik", note: "soldier", pic: { emoji: "\u{1F396}\uFE0F" } },
      { text: "rsoyiya", note: "cook", pic: { emoji: "\u{1F373}" } },
      { text: "paylt", note: "pilot", pic: { emoji: "\u{2708}\uFE0F" } },
      { text: "mchuara", note: "fisherman", pic: { emoji: "\u{1F3A3}" } },
      { text: "inziniyr", note: "engineer", pic: { emoji: "\u{2699}\uFE0F" } },
      { text: "nrs", note: "nurse", pic: { emoji: "\u{1F489}" } },
    ] }],
  },
  "kemistry/xnion kxtion chart": { kind: "ions" },
  "charts/word formasn": {
    kind: "cards",
    sections: [
      { title: "2 chr", cards: [{ text: "fl", pic: { emoji: "\u{1F347}" } }, { text: "zl", pic: { emoji: "\u{1F4A7}" } }, { text: "hl", pic: { svg: "plough" } }, { text: "nl", pic: { emoji: "\u{1F6B0}" } }, { text: "wn", pic: { emoji: "\u{1F332}" } }] },
      { title: "3 chr", cards: [{ text: "kml", pic: { svg: "lotus" } }, { text: "klm", pic: { emoji: "\u{1F58A}\uFE0F" } }, { text: "lal", pic: { color: "#e53935" } }, { text: "hra", pic: { color: "#43a047" } }, { text: "ptr", pic: { emoji: "\u{2709}\uFE0F" } }] },
      { title: "4 chr", cards: [{ text: "nila", pic: { color: "#1e88e5" } }, { text: "pila", pic: { color: "#fdd835" } }, { text: "kala", pic: { color: "#212121" } }, { text: "tara", pic: { emoji: "\u{2B50}" } }, { text: "tota", pic: { emoji: "\u{1F99C}" } }, { text: "diya", pic: { emoji: "\u{1FA94}" } }, { text: "badl", pic: { emoji: "\u{2601}\uFE0F" } }] }
    ],
  },
    "xnglohindi/bs_ki_yajra": {
    kind: "cards",
    sections: [
      {
        title: "khtara bs ki yajra",
        cards: [
          { text: "purani khtara bs", note: "puza krne layak", pic: { emoji: "\u{1F68C}" } },
          { text: "kanc tuute hue", note: "khiddkiya khrab", pic: { emoji: "\u{1FA9F}" } },
          { text: "inzn me shor", note: "puuri bs hilne lgi", pic: { emoji: "\u{1F6E0}\uFE0F" } },
          { text: "petol tnki me cheq", note: "balti se petol", pic: { emoji: "\u{26FD}" } },
          { text: "tayr fuss", note: "rasje me ruk gyi", pic: { emoji: "\u{1F6DE}" } },
          { text: "hr perr qushmn", note: "tkraane ka dr", pic: { emoji: "\u{1F333}" } },
        ],
      },
    ],
  },
    "ews/mera_priwar_xur_ghr": {
    kind: "cards",
    sections: [
      {
        title: "mera priwar",
        cards: [
          { text: "mami-papa", note: "mata-pija", pic: { emoji: "\u{1F46B}" } },
          { text: "bhai-bvn", note: "bcche", pic: { emoji: "\u{1F9D2}" } },
          { text: "qaqa-qaqi", note: "bzzurg", pic: { emoji: "\u{1F474}" } },
          { text: "snyukj priwar", note: "bra priwar", pic: { emoji: "\u{1F46A}" } },
        ],
      },
      {
        title: "hmara ghr",
        cards: [
          { text: "ghr", note: "surksha", pic: { emoji: "\u{1F3E0}" } },
          { text: "rsoighr", note: "bhozn", pic: { emoji: "\u{1F373}" } },
          { text: "snanghr", note: "safai", pic: { emoji: "\u{1F6BF}" } },
          { text: "kcreqan", note: "kcra dalen", pic: { emoji: "\u{1F5D1}\uFE0F" } },
        ],
      },
    ],
  },
    "ews/hmara_bhozn_xur_pani": {
    kind: "cards",
    sections: [
      {
        title: "paushjik bhozn",
        cards: [
          { text: "roti-cawl", note: "xnaz", pic: { emoji: "\u{1F35A}" } },
          { text: "fl", note: "aam, seb", pic: { emoji: "\u{1F34E}" } },
          { text: "sbziyan", note: "gazr, alu", pic: { emoji: "\u{1F955}" } },
          { text: "qudh", note: "jakj", pic: { emoji: "\u{1F95B}" } },
        ],
      },
      {
        title: "pani ke sroj",
        cards: [
          { text: "barish", note: "mukhy sroj", pic: { emoji: "\u{1F327}\uFE0F" } },
          { text: "nqi", note: "bvja pani", pic: { emoji: "\u{1F3DE}\uFE0F" } },
          { text: "nl", note: "saf pani", pic: { emoji: "\u{1F6B0}" } },
          { text: "haqv dhona", note: "safai", pic: { emoji: "\u{1F9FC}" } },
        ],
      },
    ],
  },
    "ews/poudhe_xur_zntu": {
    kind: "cards",
    sections: [
      {
        title: "poudhe",
        cards: [
          { text: "perr", note: "aam, nim", pic: { emoji: "\u{1F333}" } },
          { text: "shak", note: "tulsi, ghas", pic: { emoji: "\u{1F33F}" } },
          { text: "zhari", note: "gulab", pic: { emoji: "\u{1F339}" } },
          { text: "ful-fl", note: "bhozn", pic: { emoji: "\u{1F34E}" } },
        ],
      },
      {
        title: "zntu",
        cards: [
          { text: "paltu zntu", note: "gay, bkri", pic: { emoji: "\u{1F404}" } },
          { text: "zngli zntu", note: "sher, hathi", pic: { emoji: "\u{1F981}" } },
          { text: "pkshi", note: "tota, mor", pic: { emoji: "\u{1F99C}" } },
          { text: "mchli", note: "pani me", pic: { emoji: "\u{1F41F}" } },
        ],
      },
    ],
  },
    "ews/hmare_shrir_ke_xng": {
    kind: "cards",
    sections: [
      {
        title: "panc gyanendriyan",
        cards: [
          { text: "aakhen", note: "dekhna", pic: { emoji: "\u{1F441}\uFE0F" } },
          { text: "kan", note: "sunna", pic: { emoji: "\u{1F442}" } },
          { text: "nak", note: "sunghna", pic: { emoji: "\u{1F443}" } },
          { text: "zibh", note: "swad lena", pic: { emoji: "\u{1F445}" } },
          { text: "twca", note: "chukr mhhsus", pic: { emoji: "\u{270B}" } },
        ],
      },
      {
        title: "xndr ke xng",
        cards: [
          { text: "dimag", note: "socna", pic: { emoji: "\u{1F9E0}" } },
          { text: "dil", note: "dhrkna", pic: { emoji: "\u{2764}\uFE0F" } },
          { text: "fefre", note: "sans lena", pic: { emoji: "\u{1FAC1}" } },
          { text: "dant", note: "brsh kren", pic: { emoji: "\u{1F9B7}" } },
        ],
      },
    ],
  },
    "ews/yatayat_xur_sncar_ke_sadhn": {
    kind: "cards",
    sections: [
      {
        title: "yatayat ke sadhn",
        cards: [
          { text: "kar-bs", note: "sthl marg", pic: { emoji: "\u{1F68C}" } },
          { text: "relgadi", note: "ptri pr", pic: { emoji: "\u{1F686}" } },
          { text: "naw-zhhaz", note: "zl marg", pic: { emoji: "\u{1F6A2}" } },
          { text: "hawai zhhaz", note: "wayu marg", pic: { emoji: "\u{2708}\uFE0F" } },
        ],
      },
      {
        title: "sncar ke sadhn",
        cards: [
          { text: "ptr", note: "citthi", pic: { emoji: "\u{2709}\uFE0F" } },
          { text: "mobail fon", note: "turnt bat", pic: { emoji: "\u{1F4F1}" } },
          { text: "teliwizn", note: "tiwi", pic: { emoji: "\u{1F4FA}" } },
          { text: "intarnet", note: "sndesh", pic: { emoji: "\u{1F310}" } },
        ],
      },
    ],
  },
    "ews/hmare_shhayk_xur_tyohar": {
    kind: "cards",
    sections: [
      {
        title: "hmare shhayk",
        cards: [
          { text: "kisan", note: "xnaz ugata h", pic: { emoji: "\u{1F33E}" } },
          { text: "doktr", note: "ilaz krta h", pic: { emoji: "\u{1FA7A}" } },
          { text: "xdhyapk", note: "prhate h", pic: { emoji: "\u{1F4DA}" } },
          { text: "pulis", note: "surksha", pic: { emoji: "\u{1F46E}" } },
        ],
      },
      {
        title: "hmare tyohar",
        cards: [
          { text: "15 xgxst", note: "swtantrta diws", pic: { emoji: "\u{1F1EE}\u{1F1F3}" } },
          { text: "26 znwri", note: "gntntr diws", pic: { emoji: "\u{1F38A}" } },
          { text: "diwali", note: "diye xur roshni", pic: { emoji: "\u{1FA94}" } },
          { text: "holi", note: "rngo ka tyohar", pic: { emoji: "\u{1F3A8}" } },
        ],
      },
    ],
  },
    "ews/pryawrn_xur_swcchta": {
    kind: "cards",
    sections: [
      {
        title: "prdushn ke prkar",
        cards: [
          { text: "wayu prdushn", note: "dhhuan xur gas", pic: { emoji: "\u{1F3ED}" } },
          { text: "zl prdushn", note: "gnda pani", pic: { emoji: "\u{1F3DE}\uFE0F" } },
          { text: "bhhumi prdushn", note: "plastic kcra", pic: { emoji: "\u{1F5D1}\uFE0F" } },
          { text: "dhhwni prdushn", note: "tez shor", pic: { emoji: "\u{1F4E2}" } },
        ],
      },
      {
        title: "swcchta ke upay",
        cards: [
          { text: "perr lgaen", note: "shuddh hwa", pic: { emoji: "\u{1F333}" } },
          { text: "gila kcredan", note: "chilke-bhozn", pic: { emoji: "\u{1F96C}" } },
          { text: "sukha kcredan", note: "kagz-plastic", pic: { emoji: "\u{267B}\uFE0F" } },
          { text: "kpre ka thla", note: "no plastic", pic: { emoji: "\u{1F6CD}\uFE0F" } },
        ],
      },
    ],
  },
    "ews/mosm_xur_ritue": {
    kind: "cards",
    sections: [
      {
        title: "tin mukhy ritue",
        cards: [
          { text: "grishm ritu", note: "tez dhhup xur lu", pic: { emoji: "\u{2600}\uFE0F" } },
          { text: "wrsha ritu", note: "kale badl xur barish", pic: { emoji: "\u{1F327}\uFE0F" } },
          { text: "shit ritu", note: "thnd xur brf", pic: { emoji: "\u{2744}\uFE0F" } },
        ],
      },
      {
        title: "mosm ke xnusar cize",
        cards: [
          { text: "suuti kpre", note: "grmi me", pic: { emoji: "\u{1F455}" } },
          { text: "chata-renkot", note: "barish me", pic: { emoji: "\u{2602}\uFE0F" } },
          { text: "uni swetr", note: "srdi me", pic: { emoji: "\u{1F9E5}" } },
        ],
      },
    ],
  },
    "gnit4/gnit4_pricy": {
    kind: "cards",
    sections: [
      {
        title: "hath ki ungliyan (0-9)",
        cards: [
          { text: "1-4", note: "car ungliyan (ikayi)", big: "4", pic: { emoji: "\u{1F590}\uFE0F" } },
          { text: "5", note: "ek xngutha (pnz)", big: "5", pic: { emoji: "\u{1F44D}" } },
          { text: "6-8", note: "xngutha + 1-3 ungli", big: "8", pic: { emoji: "\u{270B}" } },
          { text: "9", note: "xngutha + 4 ungliyan", big: "9", pic: { emoji: "\u{1F91A}" } },
        ],
      },
      {
        title: "16 prtik (0x30 se continuous)",
        cards: [
          { text: "L = 10", note: "0x3L", big: "L" },
          { text: "Y = 11", note: "0x3Y", big: "Y" },
          { text: "V = 12 (8+4)", note: "0x3V", big: "V" },
          { text: "W = 13", note: "0x3W", big: "W" },
          { text: "P = 14", note: "0x3P", big: "P" },
          { text: "F = 15", note: "0x3F", big: "F" },
        ],
      },
    ],
  },
    "gnit4/gnit4_zodd_xur_ghta": {
    kind: "cards",
    sections: [
      {
        title: "nibble 0-7 (0000 - 0111)",
        cards: [
          { text: "0000", note: "0", big: "0" },
          { text: "0001", note: "1", big: "1" },
          { text: "0010", note: "2", big: "2" },
          { text: "0011", note: "3", big: "3" },
          { text: "0100", note: "4", big: "4" },
          { text: "0101", note: "5", big: "5" },
          { text: "0110", note: "6", big: "6" },
          { text: "0111", note: "7", big: "7" },
        ],
      },
      {
        title: "nibble 8-F (1000 - 1111)",
        cards: [
          { text: "1000", note: "8", big: "8" },
          { text: "1001", note: "9", big: "9" },
          { text: "1010", note: "10", big: "L" },
          { text: "1011", note: "11", big: "Y" },
          { text: "1100", note: "12 (8+4)", big: "V" },
          { text: "1101", note: "13", big: "W" },
          { text: "1110", note: "14", big: "P" },
          { text: "1111", note: "15", big: "F" },
        ],
      },
    ],
  },
    "gnit4/gnit4_sthaniy_maan": {
    kind: "cards",
    sections: [
      {
        title: "adhar 16 sthaniy man",
        cards: [
          { text: "16^0 = 1", note: "ikayi sthan", big: "1" },
          { text: "16^1 = 16", note: "solh-sthan", big: "16" },
          { text: "16^2 = 256", note: "tisra sthan", big: "256" },
          { text: "FF = 255", note: "15x16 + 15", big: "FF" },
        ],
      },
      {
        title: "adhar 10 se gnit4 udahrn",
        cards: [
          { text: "16 -> 10", note: "1x16 + 0", big: "10" },
          { text: "26 -> 1L", note: "1x16 + 10", big: "1L" },
          { text: "30 -> 1P", note: "1x16 + 14", big: "1P" },
          { text: "44 -> 2V", note: "2x16 + 12", big: "2V" },
        ],
      },
    ],
  },
    "gnit4/gnit4_solh_zodd_xur_ghta": {
    kind: "cards",
    sections: [
      {
        title: "solh adhar zodd (carry = 16)",
        cards: [
          { text: "L + 5 = F", note: "10 + 5 = 15", big: "F" },
          { text: "L + 6 = 10", note: "10 + 6 = 16", big: "10" },
          { text: "L + 8 = 12", note: "16 + 2 = 18", big: "12" },
          { text: "F + F = 1P", note: "16 + 14 = 30", big: "1P" },
        ],
      },
      {
        title: "solh adhar ghta (borrow = 16)",
        cards: [
          { text: "10 - 1 = F", note: "16 - 1 = 15", big: "F" },
          { text: "10 - 6 = L", note: "16 - 6 = 10", big: "L" },
          { text: "12 - 8 = L", note: "18 - 8 = 10", big: "L" },
          { text: "14 - 8 = V", note: "20 - 8 = 12", big: "V" },
        ],
      },
    ],
  },
    "gnit4/gnit4_guna_xur_bhag": {
    kind: "cards",
    sections: [
      {
        title: "solh adhar guna (carry = /16)",
        cards: [
          { text: "3 x 5 = F", note: "15 = F", big: "F" },
          { text: "4 x 4 = 10", note: "1x16 + 0", big: "10" },
          { text: "4 x 5 = 14", note: "1x16 + 4 = 20", big: "14" },
          { text: "V x 2 = 18", note: "12x2 = 24", big: "18" },
        ],
      },
      {
        title: "solh adhar bhag",
        cards: [
          { text: "10 / 4 = 4", note: "16 / 4 = 4", big: "4" },
          { text: "18 / 4 = 6", note: "24 / 4 = 6", big: "6" },
          { text: "1P / 2 = F", note: "30 / 2 = 15", big: "F" },
          { text: "20 / 8 = 4", note: "32 / 8 = 4", big: "4" },
        ],
      },
    ],
  },
    "gnit4/gnit4_xur_baynri": {
    kind: "cards",
    sections: [
      {
        title: "8-bit byte = 2 gnit4 xnk",
        cards: [
          { text: "1010 1100", note: "10 xur 12", big: "LV" },
          { text: "1011 1001", note: "11 xur 9", big: "Y9" },
          { text: "1100 1101", note: "12 xur 13", big: "VW" },
          { text: "1111 0101", note: "15 xur 5", big: "F5" },
        ],
      },
      {
        title: "bits se gnit4 size",
        cards: [
          { text: "4 bits", note: "1 nibble", big: "1 xnk" },
          { text: "8 bits", note: "1 byte", big: "2 xnk" },
          { text: "12 bits", note: "PV3", big: "3 xnk" },
          { text: "16 bits", note: "1 word", big: "4 xnk" },
        ],
      },
    ],
  },
    "gnit4/gnit4_bhinn_xur_dshmlw": {
    kind: "cards",
    sections: [
      {
        title: "solh-bindu sthaniy man",
        cards: [
          { text: "16^(-1) = 1/16", note: "0.1 = 0.0625", big: "0.1" },
          { text: "16^(-2) = 1/256", note: "dusra sthan", big: "0.01" },
          { text: "1/2 = 8/16", note: "adha (0.5)", big: "0.8" },
          { text: "1/4 = 4/16", note: "cauthai (0.25)", big: "0.4" },
        ],
      },
      {
        title: "bhinn se gnit4 udahrn",
        cards: [
          { text: "1/8 = 2/16", note: "0.125", big: "0.2" },
          { text: "3/4 = 12/16", note: "0.75 (V = 12)", big: "0.V" },
          { text: "1 + 8/16", note: "1.5", big: "1.8" },
          { text: "2 + 4/16", note: "2.25", big: "2.4" },
        ],
      },
    ],
  },
    "gnit4/gnit4_xur_rng_kod": {
    kind: "cards",
    sections: [
      {
        title: "prathmik rgb rng kod",
        cards: [
          { text: "#FF0000", note: "lal (red)", pic: { color: "#ff0000" } },
          { text: "#00FF00", note: "hra (green)", pic: { color: "#00ff00" } },
          { text: "#0000FF", note: "nila (blue)", pic: { color: "#0000ff" } },
          { text: "#FFFF00", note: "pila (yellow)", pic: { color: "#ffff00" } },
        ],
      },
      {
        title: "sfed, kala xur sleti",
        cards: [
          { text: "#FFFFFF", note: "sfed (255,255,255)", pic: { color: "#ffffff" } },
          { text: "#808080", note: "slati (128,128,128)", pic: { color: "#808080" } },
          { text: "#000000", note: "kala (0,0,0)", pic: { color: "#000000" } },
        ],
      },
    ],
  },
    "gnit4/gnit4_xur_xskii4": {
    kind: "cards",
    sections: [
      {
        title: "xskii4 continuous code points (0x30 - 0x3F)",
        cards: [
          { text: "0x30 - 0x39", note: "0 se 9", big: "0-9" },
          { text: "0x3L = 10", note: "L prtik", big: "L" },
          { text: "0x3Y = 11", note: "Y prtik", big: "Y" },
          { text: "0x3V = 12", note: "V (8+4)", big: "V" },
          { text: "0x3W = 13", note: "W prtik", big: "W" },
          { text: "0x3P = 14", note: "P prtik", big: "P" },
          { text: "0x3F = 15", note: "F prtik", big: "F" },
        ],
      },
      {
        title: "xskii4 encoding niyam",
        cards: [
          { text: ":;<=>? shift", note: "0x41 - 0x5L", big: "0x41" },
          { text: "23 lowercase", note: "no uppercase", big: "xh23" },
        ],
      },
    ],
  },
    "gnit4/gnit4_bitwise_opreshn": {
    kind: "cards",
    sections: [
      {
        title: "bitwise opreshn (L = 1010, V = 1100)",
        cards: [
          { text: "L & V = 8", note: "1010 & 1100 = 1000", big: "8" },
          { text: "L | V = P", note: "1010 | 1100 = 1110", big: "P" },
          { text: "L ^ V = 6", note: "1010 ^ 1100 = 0110", big: "6" },
          { text: "F & 9 = 9", note: "1111 & 1001 = 1001", big: "9" },
        ],
      },
      {
        title: "bitwise not (~x = F - x)",
        cards: [
          { text: "~0 = F", note: "15 - 0 = 15", big: "F" },
          { text: "~L = 5", note: "15 - 10 = 5 (0101)", big: "5" },
          { text: "~V = 3", note: "15 - 12 = 3 (0011)", big: "3" },
          { text: "~F = 0", note: "15 - 15 = 0", big: "0" },
        ],
      },
    ],
  },
    "gnit4/gnit4_bit_shift_xur_mask": {
    kind: "cards",
    sections: [
      {
        title: "bit shift (<< guna, >> bhag)",
        cards: [
          { text: "3 << 1 = 6", note: "0011 -> 0110 (x2)", big: "6" },
          { text: "3 << 2 = V", note: "0011 -> 1100 (x4)", big: "V" },
          { text: "V >> 1 = 6", note: "1100 -> 0110 (/2)", big: "6" },
          { text: "5 << 4 = 50", note: "5 x 16 = 80", big: "50" },
        ],
      },
      {
        title: "nibble masking (Y9 = 1011 1001)",
        cards: [
          { text: "Y9 & 0F = 09", note: "daya nibble", big: "9" },
          { text: "Y9 & F0 = Y0", note: "baya nibble", big: "Y0" },
          { text: "Y9 >> 4 = 0Y", note: "4-bit daye shift", big: "Y" },
          { text: "VW >> 4 = 0V", note: "12 bahar nikala", big: "V" },
        ],
      },
    ],
  },
    "gnit4/gnit4_memori_xdres_xur_data": {
    kind: "cards",
    sections: [
      {
        title: "memori blok xur gnit4 rup",
        cards: [
          { text: "16 bytes (16^1)", note: "0x00 - 0x0F", big: "0x10" },
          { text: "256 bytes (16^2)", note: "0x00 - 0xFF", big: "0x100" },
          { text: "1 kb (1024)", note: "0x000 - 0x3FF", big: "0x400" },
          { text: "4 kb (16^3)", note: "4096 bytes", big: "0x1000" },
        ],
      },
      {
        title: "bri memori ikaiyan",
        cards: [
          { text: "64 kb (16^4)", note: "0x0000 - 0xFFFF", big: "0x10000" },
          { text: "1 mb (16^5)", note: "1048576 bytes", big: "0x100000" },
        ],
      },
    ],
  },
    "gnit4/gnit4_tuus_kompliment": {
    kind: "cards",
    sections: [
      {
        title: "8-bit signed byte shrenni",
        cards: [
          { text: "00 = 0", note: "shuny", big: "00" },
          { text: "7F = +127", note: "sbse bra +", big: "7F" },
          { text: "80 = -128", note: "sbse chhota -", big: "80" },
          { text: "FF = -1", note: "256 - 1", big: "FF" },
        ],
      },
      {
        title: "tuus kompliment udahrn (FF - x + 1)",
        cards: [
          { text: "-2 = FP", note: "256 - 2 = 254", big: "FP" },
          { text: "-5 = FY", note: "256 - 5 = 251", big: "FY" },
          { text: "-10 = F6", note: "256 - 10 = 246", big: "F6" },
          { text: "-16 = F0", note: "256 - 16 = 240", big: "F0" },
        ],
      },
    ],
  },
    "gnit4/gnit4_floting_point": {
    kind: "cards",
    sections: [
      {
        title: "32-bit float sanracna (8 gnit4 xnk)",
        cards: [
          { text: "1 sign bit", note: "0 = +, 1 = -", big: "1 bit" },
          { text: "8 exponent bits", note: "bias = 127 (7F)", big: "8 bits" },
          { text: "23 mantissa bits", note: "sarthk bhag", big: "23 bits" },
        ],
      },
      {
        title: "prsidh float gnit4 kod",
        cards: [
          { text: "+1.0", note: "sign 0, exp 7F", big: "3F800000" },
          { text: "-1.0", note: "sign 1 (3+8=Y)", big: "YF800000" },
          { text: "+2.0", note: "sign 0, exp 80", big: "40000000" },
          { text: "+0.5", note: "sign 0, exp 7P", big: "3F000000" },
        ],
      },
    ],
  },
    "gnit4/gnit4_kriptografi_xur_hesh": {
    kind: "cards",
    sections: [
      {
        title: "hesh xlgoritm xur gnit4 lmbai",
        cards: [
          { text: "md5 (128-bit)", note: "128 / 4 bits", big: "32 xnk" },
          { text: "sha-1 (160-bit)", note: "160 / 4 bits", big: "40 xnk" },
          { text: "sha-256 (256-bit)", note: "256 / 4 bits", big: "64 xnk" },
          { text: "sha-512 (512-bit)", note: "512 / 4 bits", big: "128 xnk" },
        ],
      },
      {
        title: "xor cipher ((M ^ K) ^ K = M)",
        cards: [
          { text: "5L ^ 3P = 64", note: "encrypt", big: "64" },
          { text: "64 ^ 3P = 5L", note: "decrypt", big: "5L" },
          { text: "L5 ^ 5L = FF", note: "1010 ^ 0101 = F", big: "FF" },
          { text: "avalanche", note: "1 bit -> naya hesh", big: "sha-256" },
        ],
      },
    ],
  },
    "gnit4/gnit4_netwrk_xur_ipv6": {
    kind: "cards",
    sections: [
      {
        title: "netwrk xdres xur gnit4 size",
        cards: [
          { text: "mac (48-bit)", note: "00:1L:2Y:3V:4W:5F", big: "12 xnk" },
          { text: "ipv6 (128-bit)", note: "8 smuh x 4 xnk", big: "32 xnk" },
          { text: "ipv6 ek smuh", note: "16 bits", big: "4 xnk" },
        ],
      },
      {
        title: "ipv6 chhota krne ke udahrn",
        cards: [
          { text: "localhost", note: "lokal loopback", big: "::1" },
          { text: "multicast", note: "sbhi nods", big: "FF02::1" },
          { text: "0WY8 + 0000s", note: "shuny htaye", big: "WY8::1" },
        ],
      },
    ],
  },
    "gnit4/gnit4_netwrk_xur_ipv6": {
    kind: "cards",
    sections: [
      {
        title: "netwrk xdres xur gnit4 size",
        cards: [
          { text: "mac (48-bit)", note: "00:1L:2Y:3V:4W:5F", big: "12 xnk" },
          { text: "ipv6 (128-bit)", note: "8 smuh x 4 xnk", big: "32 xnk" },
          { text: "ipv6 ek smuh", note: "16 bits", big: "4 xnk" },
        ],
      },
      {
        title: "ipv6 chhota krne ke udahrn",
        cards: [
          { text: "localhost", note: "lokal loopback", big: "::1" },
          { text: "multicast", note: "sbhi nods", big: "FF02::1" },
          { text: "0WY8 + 0000s", note: "shuny htaye", big: "WY8::1" },
        ],
      },
    ],
  },
};
