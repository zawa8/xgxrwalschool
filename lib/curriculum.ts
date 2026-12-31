// classes > subjects > chapters > lessons (the 4 select boxes).
// names are written in xnglo spelling, exactly as they are shown on the site.
// a lesson has text (`lesson`), a picture chart (`chart`), a quiz (`quiz` = mck), links (`links`: widios, albums) or a single `url`.
// content is found by the key "<subject>/<lesson title>" in lib/lessons.generated.ts (text, quiz), lib/charts.ts (charts) and lib/links.ts (urls).
// most subjects are still empty (owner adds them slowly).
import type { Chart } from "./chart-types";
import { charts } from "./charts";
import { lessons, quizzes, titles, type QuizItem } from "./lessons.generated";
import { links, type ChapterLink } from "./links";

export type Lesson = { title: string; url?: string; lesson?: string; chart?: Chart; quiz?: QuizItem[]; links?: ChapterLink[] };
export type Chapter = { title: string; lessons: Lesson[] };
export type Subject = { title: string; chapters: Chapter[] };
export type SchoolClass = { title: string; subjects: Subject[] };

const lesson = (subj: string, slug: string): Lesson => {
  const key = `${subj}/${slug}`;
  const raw = lessons[key];
  return {
    title: titles[key] ?? slug,
    lesson: raw ? raw.replace(/^[^\n]*\n+/, "") : undefined,
    chart: charts[key],
    quiz: quizzes[key],
    links: links[key],
  };
};
const chapter = (subj: string, title: string, lessonTitles: string[]): Chapter => ({
  title,
  lessons: lessonTitles.map((l) => lesson(subj, l)),
});
const subject = (title: string, chapterList: Chapter[] = []): Subject => ({ title, chapters: chapterList });

// one chapter whose lessons are the text files of the folder content/hindi/<subj>/ (title = first line of the file), e.g. the stories
const fromFiles = (subj: string, chapterTitle: string): Chapter => ({
  title: chapterTitle,
  lessons: Object.keys(lessons)
    .filter((k) => k.startsWith(`${subj}/`))
    .sort()
    .map((k) => ({ title: titles[k], lesson: lessons[k].replace(/^[^\n]*\n+/, ""), quiz: quizzes[k], links: links[k] })),
});

// xnglohindi: class-wise reader (paathmala) for class 1-12 + chapter wyakrn (hindi grammar) for class 1-10
const GRAMMAR = ["sngya", "srwnam", "wisheshn", "karxk", "praywaci", "muhawre"];
const READER_BY_CLASS: Record<number, string[]> = {
  1: ["pyasa_kxua", "kchua_xur_khrgosh"],
  2: ["cjur_lomddi", "sher_xur_cuha"],
  3: ["qo_billiya_xur_bnqr", "lalci_kutta"],
  4: ["bnqr_xur_lkddi_ka_khuta", "siyar_xur_dhol"],
  5: ["birbl_ki_khicddi", "kisan_xur_caar_alsi_bete"],
  6: ["iqgah", "har_ki_ziij"],
  7: ["2_byelo_ki_kvani", "himaly_ki_betiya"],
  8: ["laakh_ki_cuddiya", "bs_ki_yajra"],
  9: ["kbiir_ki_sakhiya", "prem_ke_phte_zuje"],
  10: ["nejazi_ka_csma", "balgobin_bhgj"],
  11: ["nmk_ka_qroga", "miya_nsiruqqin"],
  12: ["bhkjin", "bazar_qrshn"],
};
const EWS_BY_CLASS: Record<number, string[]> = {
  1: ["mera_priwar_xur_ghr", "hmara_bhozn_xur_pani"],
  2: ["poudhe_xur_zntu", "hmare_shrir_ke_xng"],
  3: ["yatayat_xur_sncar_ke_sadhn", "hmare_shhayk_xur_tyohar"],
  4: ["pryawrn_xur_swcchta", "mosm_xur_ritue"],
};
const SCIENCE_BY_CLASS: Record<number, string[]> = {
  5: ["paudho_me_poshn", "bhozn_ke_ghtk"],
  6: ["pqarjh_ka_prthkkrn", "hmare_caro_xor_ke_priwrjn"],
  7: ["xmxl_kshrk_xur_lwn", "ushma_xur_japman"],
  8: ["bl_xur_qab", "prkash_xur_parawrjn"],
};
const PHYSICS_BY_CLASS: Record<number, string[]> = {
  9: ["gti_xur_cal", "nyutn_ke_gti_ke_niym"],
  10: ["widhyut_dhara_xur_om_ka_niym", "prkash_ka_xpwrjn_xur_lens"],
  11: ["sdish_xur_xdish_rashiya", "kary_urza_xur_shkji"],
  12: ["kulam_ka_niym_xur_widhyut_kshejr", "cumbkjw_xur_widhyut_cumbkiy_prern"],
};
const CHEMISTRY_BY_CLASS: Record<number, string[]> = {
  9: ["pqarjh_ki_xwsjhae", "prmanu_xur_xnu"],
  10: ["rsaynik_xbhikriyae", "qhaju_xur_xqhaju"],
  11: ["mol_snklpna_xur_molar_qrwyaman", "rsaynik_abnqhn_xur_anwik_snrcna"],
  12: ["wilyn_xur_sanqrja", "widhyut_rsayn_xur_sel"],
};
const SOCIAL_BY_CLASS: Record<number, string[]> = {
  5: ["hmari_prjhwi_xur_mhaqwip", "hmara_qesh_bharj"],
  6: ["saurmnql_me_prjhwi", "prachin_bharj_xur_sinqhu_sbhyja"],
  7: ["hmarre_pryawrn_ke_ghtk", "mughl_samrazy_xur_sjhapjy"],
  8: ["1857_ka_swjnjrja_sngram", "bharjiy_snwiqhan_xur_maulik_xqhikar"],
  9: ["fransisi_kranji_xur_lokjnjr", "bharj_ka_bhautik_swrup"],
  10: ["bharj_me_rashtrwaq_xur_ganqhi_yug", "snsaqhn_xur_wikas"],
};
const BIOLOGY_BY_CLASS: Record<number, string[]> = {
  9: ["koshika_ziwn_ki_ikai", "ujk_xur_unke_prkar"],
  10: ["zaiw_prkrm_xur_pacn", "shwsn_xur_priwhn_jnjr"],
  11: ["paqp_zgt_ka_wrgikrn", "prkash_snshleshn_xur_shwsn"],
  12: ["xnuwanshiki_xur_mendel_ke_niym", "parisjhijiki_xur_zaiw_wiwiqhja"],
};
const MATHS_BY_CLASS: Record<number, string[]> = {
  5: ["bhinn_xur_qshmlw", "kshetrfl_xur_primap"],
  6: ["purnank", "xnupaj_xur_smanupaj"],
  7: ["primiy_snkhyaen", "ghajank_xur_ghaj"],
  8: ["ek_cr_wale_rkhik_smikrn", "wrg_xur_wrgmul"],
  9: ["snkhya_pqqhji", "bvupq"],
  10: ["qwighaj_smikrn", "smanjr_shreniya"],
  11: ["smuccy_xur_fln", "jrikonmiji_fln"],
  12: ["xwklz_xur_smakln", "awiyuh_xur_sarnik"],
};
const GNIT4_BY_CLASS: Record<number, string[]> = {
  5: ["gnit4_pricy", "gnit4_zodd_xur_ghta"],
  6: ["gnit4_sthaniy_maan", "gnit4_solh_zodd_xur_ghta"],
  7: ["gnit4_guna_xur_bhag", "gnit4_xur_baynri"],
  8: ["gnit4_bhinn_xur_dshmlw", "gnit4_xur_rng_kod"],
  9: ["gnit4_xur_xskii4", "gnit4_bitwise_opreshn"],
  10: ["gnit4_bit_shift_xur_mask", "gnit4_memori_xdres_xur_data"],
  11: ["gnit4_tuus_kompliment", "gnit4_floting_point"],
  12: ["gnit4_kriptografi_xur_hesh", "gnit4_netwrk_xur_ipv6"],
};
const PYTHON_BY_CLASS: Record<number, string[]> = {
  11: ["python_pricy_xur_weriebl", "python_if_else_xur_lup"],
  12: ["python_list_tuple_xur_dict", "python_fnkshn_xur_modiyul"],
};
const AI_BY_CLASS: Record<number, string[]> = {
  11: ["ai_pricy_xur_prkar", "ai_mshin_lrning_xur_data"],
  12: ["ai_niyurl_netwrk_xur_nlp", "ai_kmpyutr_wizn_xur_nyetikta"],
};
const hindi = (withGrammar: boolean, classNum?: number) => {
  const readerLessons = classNum ? READER_BY_CLASS[classNum] : undefined;
  const chapters: Chapter[] = [];
  if (readerLessons?.length) chapters.push(chapter("xnglohindi", "paathmala", readerLessons));
  if (withGrammar) chapters.push(chapter("xnglohindi", "wyakrn", GRAMMAR));
  return subject("xnglohindi", chapters);
};

// class 1-8: puza, prayers, patriotic songs and stories (titles as the owner wrote them; the texts are pasted by the owner into content/hindi/<subject>/<lesson>.txt)
const values = () => [
  subject("puza", [chapter("puza", "calisa", ["hnuman calisa"]), chapter("puza", "arti", ["om zy zgdish hre", "zy Lakshmi mata"])]),
  subject("prarthna", [chapter("prarthna", "prarthna", ["itni shkti hme dena data", "dya kr daan widhya ka"])]),
  subject("patriotic", [chapter("patriotic", "rashtr geet", ["zn gn mn", "wnde ma trxm"])]),
  subject("kvani", [fromFiles("kvani", "pnctntra")]),
];

// subject "charts": the chart lessons of a class are put into 3 chapters (see lib/charts.ts)
const ALPHA = "xnglo xlphabets", DIGITS = "dizits", DAYS = "deys", MONTHS = "mnth nems", COLORS = "color nems";
const VOWELS = "wowels", WORDS = "word formasn", BODY = "shrir ke xng", JOBS = "okyupesxns/rozgar";
const CHART_CHAPTERS = [
  { title: "letters", lessons: [ALPHA, VOWELS, WORDS] },
  { title: "numbers and time", lessons: [DIGITS, DAYS, MONTHS] },
  { title: "my world", lessons: [COLORS, BODY, JOBS] },
];
const chartsSubject = (list: string[]) =>
  subject(
    "charts",
    CHART_CHAPTERS.map((g) => ({ title: g.title, lessons: g.lessons.filter((l) => list.includes(l)) }))
      .filter((g) => g.lessons.length > 0)
      .map((g) => chapter("charts", g.title, g.lessons))
  );

// nursery, lkg, ukg, class 1-4
const little = (grammar: boolean, chartList: string[], classNum?: number) => [
  chartsSubject(chartList),
  subject("mxths"),
  subject("poems"),
  subject("ews", classNum && EWS_BY_CLASS[classNum]?.length ? [chapter("ews", "pryawrn xdhyyn", EWS_BY_CLASS[classNum])] : []),
  hindi(grammar, classNum),
];
// class 5-10 (class 9-10: science is split into physics / kemistry / biology; class 9 kemistry has the xnion kxtion chart)
const middle = (n: number) => [
  subject("mxths5", MATHS_BY_CLASS[n]?.length ? [chapter("mxths5", "gnij", MATHS_BY_CLASS[n])] : []),
  subject("gnit4", GNIT4_BY_CLASS[n]?.length ? [chapter("gnit4", "gnit4", GNIT4_BY_CLASS[n])] : []),
  ...(n >= 9
    ? [
        subject("physics", PHYSICS_BY_CLASS[n]?.length ? [chapter("physics", "bhautiki", PHYSICS_BY_CLASS[n])] : []),
        subject("kemistry", [
          ...(n === 9 ? [chapter("kemistry", "xnion kxtion", ["xnion kxtion chart"])] : []),
          ...(CHEMISTRY_BY_CLASS[n]?.length ? [chapter("kemistry", "rsayn", CHEMISTRY_BY_CLASS[n])] : []),
        ]),
        subject("biology", BIOLOGY_BY_CLASS[n]?.length ? [chapter("biology", "ziw wigyan", BIOLOGY_BY_CLASS[n])] : []),
      ]
      : [
        subject("science", SCIENCE_BY_CLASS[n]?.length ? [chapter("science", "wigyan", SCIENCE_BY_CLASS[n])] : [])]),
        subject("social-science", SOCIAL_BY_CLASS[n]?.length ? [chapter("social-science", "samazik wigyan", SOCIAL_BY_CLASS[n])] : []),
        hindi(true, n),
];
// class 11-12
const senior = (n: number) => [
  ...["xccountxncy", "economics"].map((t) => subject(t)),
  subject("mxths5", MATHS_BY_CLASS[n]?.length ? [chapter("mxths5", "gnij", MATHS_BY_CLASS[n])] : []),
  subject("gnit4", GNIT4_BY_CLASS[n]?.length ? [chapter("gnit4", "gnit4", GNIT4_BY_CLASS[n])] : []),
  subject("python", PYTHON_BY_CLASS[n]?.length ? [chapter("python", "python", PYTHON_BY_CLASS[n])] : []),
  subject("ai", AI_BY_CLASS[n]?.length ? [chapter("ai", "ai", AI_BY_CLASS[n])] : []),
  subject("computer"),
  subject("physics", PHYSICS_BY_CLASS[n]?.length ? [chapter("physics", "bhautiki", PHYSICS_BY_CLASS[n])] : []),
  subject("chemistry", CHEMISTRY_BY_CLASS[n]?.length ? [chapter("chemistry", "rsayn", CHEMISTRY_BY_CLASS[n])] : []),
  subject("biology", BIOLOGY_BY_CLASS[n]?.length ? [chapter("biology", "ziw wigyan", BIOLOGY_BY_CLASS[n])] : []),
  hindi(false, n),
];

const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i);

export const curriculum: SchoolClass[] = [
  { title: "nursery", subjects: little(false, [ALPHA, DIGITS, COLORS, BODY]) },
  { title: "lkg", subjects: little(false, [ALPHA, DIGITS, DAYS, COLORS, BODY]) },
  { title: "ukg", subjects: little(false, [ALPHA, DIGITS, DAYS, MONTHS, COLORS, BODY, JOBS]) },
  { title: "class 1", subjects: [...little(true, [ALPHA, DIGITS, DAYS, MONTHS, COLORS, VOWELS, BODY, JOBS], 1), ...values()] },
  { title: "class 2", subjects: [...little(true, [ALPHA, DIGITS, DAYS, MONTHS, COLORS, VOWELS, WORDS, BODY, JOBS], 2), ...values()] },
  { title: "class 3", subjects: [...little(true, [DAYS, MONTHS, VOWELS, WORDS, JOBS], 3), ...values()] },
  { title: "class 4", subjects: [...little(true, [DAYS, MONTHS, VOWELS, WORDS], 4), ...values()] },
  ...range(5, 10).map((n) => ({ title: `class ${n}`, subjects: [...middle(n), ...(n <= 8 ? values() : [])] })),
  ...range(11, 12).map((n) => ({ title: `class ${n}`, subjects: senior(n) })),
  // subjects of these are not decided yet
  ...["commerce", "it", "zudicial", "pharmesi", "nursing", "medisin", "bsc-mlt"].map((title) => ({ title, subjects: [] as Subject[] })),
];
