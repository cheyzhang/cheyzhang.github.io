import { CARDS, MIX, LANG_LABEL, view, size, type Mode } from '../data/words';
import { getMode, onModeChange, zhOf } from './mode';
import { bumpStreak } from './streak';

function apply(mode: Mode) {
  document.querySelectorAll<HTMLElement>('.card:not(.when-card)').forEach((el, i) => {
    const lang = mode === 'mix' ? MIX[i] : mode;
    const v = view(CARDS[i], lang);
    el.querySelectorAll('.chip').forEach((c) => (c.textContent = LANG_LABEL[lang]));
    const w = el.querySelector<HTMLElement>('.front .word')!;
    w.className = `word ${v.cls}`;
    w.textContent = v.word;
    w.style.setProperty('--size', size(v));
    const p = el.querySelector<HTMLElement>('.front .pron')!;
    p.className = `pron ${v.pcls}`;
    p.textContent = v.pron;
    const ew = el.querySelector<HTMLElement>('.entry .w')!;
    ew.className = `w ${v.cls}`;
    ew.textContent = v.word;
    const ep = el.querySelector<HTMLElement>('.entry .p')!;
    ep.className = `p ${v.pcls}`;
    ep.textContent = v.pron;
    el.querySelector<HTMLElement>('.entry .gloss')!.hidden = lang === 'en';
    el.setAttribute('aria-label', `${CARDS[i].en} card, showing ${v.word}`);
  });
  document.querySelectorAll<HTMLElement>('[data-zh-s]').forEach((el) => {
    const z = zhOf(mode);
    el.textContent = z === 't' ? el.dataset.zhT! : el.dataset.zhS!;
    el.className = `zh-${z}`;
  });
}

export function initCards() {
  const seen = new Set<string>();
  const stat = document.getElementById('stat');
  const hint = document.getElementById('hint');
  const flip = (card: HTMLElement) => {
    card.classList.toggle('flipped');
    card.setAttribute('aria-pressed', String(card.classList.contains('flipped')));
    seen.add(card.dataset.i!);
    bumpStreak();
    if (stat) stat.textContent = `5 cards · ${seen.size} reviewed`;
    if (hint && seen.size === 5) hint.textContent = 'all reviewed! 加油 · 화이팅! · ¡ánimo! 🎉';
  };
  document.querySelectorAll<HTMLElement>('.card').forEach((card) => {
    card.addEventListener('click', (e) => {
      if ((e.target as HTMLElement).closest('a, button, [data-popup]')) return;
      flip(card);
    });
    card.addEventListener('keydown', (e) => {
      if (e.target !== card || (e.key !== 'Enter' && e.key !== ' ')) return;
      e.preventDefault();
      flip(card);
    });
  });
  const m = getMode();
  if (m !== 'mix') apply(m);
  onModeChange(apply);
}
