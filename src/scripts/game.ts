import { CARDS, HOBBY_WORDS, view, size, type Word, type Lang } from '../data/words';
import { getMode, onModeChange, zhOf } from './mode';
import { bumpStreak } from './streak';
import { store } from './store';

type GLang = 'en' | 'zh' | 'ko' | 'es';
type Q = { level: 1 | 2 | 3; from: GLang; to: GLang; answer: Word; choices: Word[] };

const LEVELS = {
  1: { name: 'easy', sub: 'english → everything' },
  2: { name: 'mixing it up', sub: 'any direction' },
  3: { name: 'bonus vocab', sub: 'words from things i love' },
} as const;
const G_LABEL: Record<GLang, string> = { en: 'English', zh: '中文', ko: '한국어', es: 'Español' };
const CHEERS = ['nice', '好棒', '잘했어', '¡bien!'];
const KEY = 'cz-game';

const shuffle = <T,>(a: T[]) => a.map((x) => [Math.random(), x] as const).sort((p, q) => p[0] - q[0]).map((p) => p[1]);
const gview = (w: Word, l: GLang) => view(w, (l === 'zh' ? zhOf(getMode()) : l) as Lang);

/** saved stats; always valid numbers so old or corrupted data can't produce NaN */
function loadSaved() {
  const raw = store.get<Record<string, unknown>>(KEY) ?? {};
  const num = (x: unknown) => (typeof x === 'number' && Number.isFinite(x) && x >= 0 ? x : 0);
  return { total: num(raw.total), best: num(raw.best), clears: num(raw.clears) };
}

function buildQuestions(): Q[] {
  const langs: GLang[] = ['en', 'zh', 'ko', 'es'];
  const qs: Omit<Q, 'choices'>[] = [];
  const pools = new Map<Word, Word[]>();
  // level 1: english → spanish, chinese, korean (card words)
  const w1 = shuffle(CARDS).slice(0, 3);
  (['es', 'zh', 'ko'] as GLang[]).forEach((to, k) => { qs.push({ level: 1, from: 'en', to, answer: w1[k] }); pools.set(w1[k], CARDS); });
  // level 2: any direction, not starting from english (card words)
  shuffle(CARDS).slice(0, 3).forEach((answer) => {
    const from = shuffle<GLang>(['zh', 'ko', 'es'])[0];
    const to = shuffle(langs.filter((l) => l !== from))[0];
    qs.push({ level: 2, from, to, answer });
    pools.set(answer, CARDS);
  });
  // level 3: four words from the hobbies list
  shuffle(HOBBY_WORDS).slice(0, 4).forEach((answer) => {
    const [from, to] = shuffle(langs);
    qs.push({ level: 3, from, to, answer });
    pools.set(answer, HOBBY_WORDS);
  });
  return qs.map((q) => ({ ...q, choices: shuffle([q.answer, ...shuffle(pools.get(q.answer)!.filter((w) => w !== q.answer)).slice(0, 3)]) }));
}

export function initGame() {
  const root = document.getElementById('game')!;
  const intro = root.innerHTML;
  let saved = loadSaved();
  let qs: Q[] = [];
  let i = 0, combo = 1, pts = 0;
  let results: boolean[] = [];

  const showSaved = () => {
    const el = document.getElementById('alltime');
    if (el && saved.clears) el.textContent = `your all-time: ${saved.total} pts · best combo ×${saved.best} · ${saved.clears} run${saved.clears === 1 ? '' : 's'}`;
  };

  function header() {
    const L = LEVELS[qs[Math.min(i, 9)].level];
    const dots = qs.map((_, j) =>
      `<span class="dot ${results[j] === true ? 'done' : results[j] === false ? 'miss' : j === i ? 'now' : ''} ${j === 3 || j === 6 ? 'gap' : ''}"></span>`).join('');
    return `<div class="gtop">
        <div class="level">level ${qs[Math.min(i, 9)].level} · ${L.name}<span>${L.sub}</span></div>
        <div class="dots" role="img" aria-label="question ${Math.min(i + 1, 10)} of 10">${dots}</div>
      </div>
      <div class="score">
        <span class="pill">⭐ <b>${pts}</b> pts</span>
        <span class="pill">combo <b>×${combo}</b></span>
        <span class="pill">all-time <b>${saved.total}</b></span>
      </div>`;
  }

  function drawQ() {
    const q = qs[i];
    const v = gview(q.answer, q.from);
    root.innerHTML = header() + `
      <div class="q" style="--c:var(--${q.answer.c});--ink:var(--${q.answer.c}-ink)">
        <span class="dir">${G_LABEL[q.from]} → ${G_LABEL[q.to]}</span>
        <div class="word ${v.cls}" style="--size:${size(v)}">${v.word}</div><div class="pron ${v.pcls}">${v.pron}</div>
      </div>
      <div class="opts">${q.choices.map((w, k) => {
        const o = gview(w, q.to);
        return `<button class="opt" data-k="${k}"><span class="w ${o.cls}">${o.word}</span><small class="${o.pcls}">${o.pron}</small></button>`;
      }).join('')}</div>
      <p class="fb" id="fb" aria-live="polite"></p>`;
    root.querySelectorAll<HTMLButtonElement>('.opt').forEach((b) => b.addEventListener('click', () => answer(+b.dataset.k!, b)));
  }

  function answer(k: number, btn: HTMLButtonElement) {
    const q = qs[i];
    const ok = q.choices[k] === q.answer;
    root.querySelectorAll<HTMLButtonElement>('.opt').forEach((b, j) => { b.disabled = true; if (q.choices[j] === q.answer) b.classList.add('right'); });
    const fb = document.getElementById('fb')!;
    if (ok) {
      const gained = 10 * combo;
      pts += gained;
      saved.best = Math.max(saved.best, combo);
      combo++;
      fb.textContent = `+${gained}! ${CHEERS[Math.floor(Math.random() * CHEERS.length)]}`;
      fb.className = 'fb good';
    } else {
      btn.classList.add('wrong');
      combo = 1;
      fb.textContent = `not quite. it's “${gview(q.answer, q.to).word}” (${q.answer.en})`;
      fb.className = 'fb bad';
    }
    results[i] = ok;
    bumpStreak();
    setTimeout(() => {
      i++;
      if (i === 10) return finish();
      if (i === 3 || i === 6) return levelUp();
      drawQ();
    }, ok ? 1000 : 2000);
  }

  function levelUp() {
    const lv = qs[i].level;
    root.innerHTML = header() + `
      <div class="levelup"><div class="big">level ${lv}</div><p>${LEVELS[lv].name}: ${LEVELS[lv].sub}</p><button class="btn" id="go">let's go →</button></div>`;
    document.getElementById('go')!.addEventListener('click', drawQ);
  }

  function finish() {
    const right = results.filter(Boolean).length;
    saved.total += pts;
    saved.clears++;
    store.set(KEY, saved);
    const perfect = right === 10;
    root.innerHTML = `
      <div class="done-card">
        <div class="cheer">${perfect ? '太厉害了！' : '恭喜！'}</div>
        <p class="cheer2">${perfect ? 'perfect run · 완벽해! · ¡perfecto!' : 'you finished all 10 · 축하해! · ¡felicidades!'}</p>
        <p class="final"><b>${right}/10</b> right · <b>${pts}</b> pts</p>
        <p class="cheer2">all-time ${saved.total} pts · best combo ×${saved.best} · ${saved.clears} run${saved.clears === 1 ? '' : 's'} finished</p>
        <button class="btn" id="again">play again</button>
        <button class="btn" id="rules" style="background:transparent;color:var(--muted);font-weight:400">how it works</button>
      </div>`;
    document.getElementById('again')!.addEventListener('click', start);
    document.getElementById('rules')!.addEventListener('click', showIntro);
  }

  function start() {
    saved = loadSaved();
    qs = buildQuestions();
    i = 0; combo = 1; pts = 0; results = [];
    drawQ();
  }

  function showIntro() {
    root.innerHTML = intro;
    showSaved();
    document.getElementById('start')!.addEventListener('click', start);
  }

  showIntro();
  onModeChange(() => { if (qs.length && i < 10 && root.querySelector('.q') && !root.querySelector('.opt:disabled')) drawQ(); });
}
