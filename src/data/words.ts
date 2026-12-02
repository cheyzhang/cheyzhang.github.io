// Every word appears in five scripts:
// en + IPA, simplified + pinyin, traditional + zhuyin, korean + romanization, spanish + IPA.
export type Color = 'sky' | 'sage' | 'clay' | 'mauve';
export type Word = {
  c: Color;
  en: string; ipa: string;
  s: string; py: string;
  t: string; zy: string;
  ko: string; rr: string;
  es: string; esIpa: string;
};
export type Mode = 'mix' | 'en' | 's' | 't' | 'ko' | 'es';
export type Lang = Exclude<Mode, 'mix'>;

export const MODES: { m: Mode; label: string; tip?: string }[] = [
  { m: 'mix', label: 'vCZ', tip: "cz's version" },
  { m: 'en', label: 'EN' },
  { m: 's', label: '简' },
  { m: 't', label: '繁' },
  { m: 'ko', label: '한' },
  { m: 'es', label: 'ES' },
];

/** which language each card shows in vCZ mode */
export const MIX: Lang[] = ['en', 's', 'ko', 'es'];
export const LANG_LABEL: Record<Lang, string> = { en: 'EN', s: '中文', t: '中文', ko: '한국어', es: 'ES' };

/** the four flashcards */
export const CARDS: (Word & { pos: string })[] = [
  { c: 'sky', en: 'who', ipa: '/huː/', s: '谁', py: 'shéi', t: '誰', zy: 'ㄕㄟˊ', ko: '누구', rr: 'nu·gu', es: 'quién', esIpa: '/kjen/', pos: 'pron.' },
  { c: 'sage', en: 'what', ipa: '/wʌt/', s: '什么', py: 'shén·me', t: '什麼', zy: 'ㄕㄣˊ ˙ㄇㄜ', ko: '무엇', rr: 'mu·eot', es: 'qué', esIpa: '/ke/', pos: 'pron.' },
  { c: 'clay', en: 'where', ipa: '/wɛər/', s: '哪里', py: 'nǎ·lǐ', t: '哪裡', zy: 'ㄋㄚˇ ˙ㄌㄧ', ko: '어디', rr: 'eo·di', es: 'dónde', esIpa: '/ˈdon.de/', pos: 'adv.' },
  { c: 'mauve', en: 'why', ipa: '/waɪ/', s: '为什么', py: 'wèi·shén·me', t: '為什麼', zy: 'ㄨㄟˋ ㄕㄣˊ ˙ㄇㄜ', ko: '왜', rr: 'wae', es: 'por qué', esIpa: '/poɾ ˈke/', pos: 'adv.' },
];

/** the "when" line under the cards. in vCZ mode it shows 何時 */
export const WHEN: Word = { c: 'clay', en: 'when', ipa: '/wɛn/', s: '何时', py: 'hé shí', t: '何時', zy: 'ㄏㄜˊ ㄕˊ', ko: '언제', rr: 'eon·je', es: 'cuándo', esIpa: '/ˈkwan.do/' };
export const WHEN_MIX: Lang = 't';
export const WHEN_CITIES = [
  { name: 'seattle', tz: 'America/Los_Angeles' },
  { name: 'new york / new jersey', tz: 'America/New_York' },
  { name: 'taipei / shanghai', tz: 'Asia/Taipei' },
];

/** level-3 game vocab: things from the "why" list that aren't on the cards */
export const HOBBY_WORDS: Word[] = [
  { c: 'mauve', en: 'film', ipa: '/fɪlm/', s: '电影', py: 'diàn·yǐng', t: '電影', zy: 'ㄉㄧㄢˋ ㄧㄥˇ', ko: '영화', rr: 'yeong·hwa', es: 'película', esIpa: '/peˈli.ku.la/' },
  { c: 'clay', en: 'travel', ipa: '/ˈtræv.əl/', s: '旅行', py: 'lǚ·xíng', t: '旅行', zy: 'ㄌㄩˇ ㄒㄧㄥˊ', ko: '여행', rr: 'yeo·haeng', es: 'viaje', esIpa: '/ˈbja.xe/' },
  { c: 'sage', en: 'language', ipa: '/ˈlæŋ.ɡwɪdʒ/', s: '语言', py: 'yǔ·yán', t: '語言', zy: 'ㄩˇ ㄧㄢˊ', ko: '언어', rr: 'eon·eo', es: 'idioma', esIpa: '/iˈðjo.ma/' },
  { c: 'sky', en: 'book', ipa: '/bʊk/', s: '书', py: 'shū', t: '書', zy: 'ㄕㄨ', ko: '책', rr: 'chaek', es: 'libro', esIpa: '/ˈli.βɾo/' },
  { c: 'clay', en: 'food', ipa: '/fuːd/', s: '食物', py: 'shí·wù', t: '食物', zy: 'ㄕˊ ㄨˋ', ko: '음식', rr: 'eum·sik', es: 'comida', esIpa: '/koˈmi.ða/' },
  { c: 'mauve', en: 'delicious', ipa: '/dɪˈlɪʃ.əs/', s: '好吃', py: 'hǎo·chī', t: '好吃', zy: 'ㄏㄠˇ ㄔ', ko: '맛있다', rr: 'ma·sit·da', es: 'delicioso', esIpa: '/de.liˈsjo.so/' },
  { c: 'sky', en: 'story', ipa: '/ˈstɔːr.i/', s: '故事', py: 'gù·shi', t: '故事', zy: 'ㄍㄨˋ ˙ㄕ', ko: '이야기', rr: 'i·ya·gi', es: 'historia', esIpa: '/isˈto.ɾja/' },
  { c: 'sage', en: 'exercise', ipa: '/ˈek.sɚ.saɪz/', s: '运动', py: 'yùn·dòng', t: '運動', zy: 'ㄩㄣˋ ㄉㄨㄥˋ', ko: '운동', rr: 'un·dong', es: 'ejercicio', esIpa: '/e.xeɾˈsi.sjo/' },
  { c: 'clay', en: 'photo', ipa: '/ˈfoʊ.toʊ/', s: '照片', py: 'zhào·piàn', t: '照片', zy: 'ㄓㄠˋ ㄆㄧㄢˋ', ko: '사진', rr: 'sa·jin', es: 'foto', esIpa: '/ˈfo.to/' },
  { c: 'sky', en: 'plan', ipa: '/plæn/', s: '计划', py: 'jì·huà', t: '計劃', zy: 'ㄐㄧˋ ㄏㄨㄚˋ', ko: '계획', rr: 'gye·hoek', es: 'plan', esIpa: '/plan/' },
  { c: 'mauve', en: 'family', ipa: '/ˈfæm.əl.i/', s: '家人', py: 'jiā·rén', t: '家人', zy: 'ㄐㄧㄚ ㄖㄣˊ', ko: '가족', rr: 'ga·jok', es: 'familia', esIpa: '/faˈmi.lja/' },
  { c: 'sage', en: 'life', ipa: '/laɪf/', s: '生活', py: 'shēng·huó', t: '生活', zy: 'ㄕㄥ ㄏㄨㄛˊ', ko: '삶', rr: 'sam', es: 'vida', esIpa: '/ˈbi.ða/' },
];

export function view(w: Word, lang: Lang) {
  switch (lang) {
    case 'en': return { word: w.en, pron: w.ipa, cls: 'lat', pcls: '' };
    case 's': return { word: w.s, pron: w.py, cls: 'zh-s', pcls: '' };
    case 't': return { word: w.t, pron: w.zy, cls: 'zh-t', pcls: 'zy' };
    case 'ko': return { word: w.ko, pron: w.rr, cls: 'ko', pcls: '' };
    case 'es': return { word: w.es, pron: w.esIpa, cls: 'lat', pcls: '' };
  }
}

/** font size that keeps a word inside a card */
export function size(v: { word: string; cls: string }) {
  const n = [...v.word].length;
  if (v.cls === 'lat') return n <= 3 ? '84px' : n <= 5 ? '70px' : n <= 7 ? '56px' : n <= 9 ? '46px' : '38px';
  return n === 1 ? '96px' : n === 2 ? '80px' : n === 3 ? '66px' : '54px';
}
