import { WHEN, WHEN_MIX, LANG_LABEL, view, size, type Mode } from '../data/words';
import { getMode, onModeChange } from './mode';

// the 5th card: 何時 on the front, live times on the back
function word(mode: Mode) {
  const lang = mode === 'mix' ? WHEN_MIX : mode;
  const v = view(WHEN, lang);
  document.querySelectorAll<HTMLElement>('[data-when-word]').forEach((w) => {
    w.className = `${w.classList.contains('word') ? 'word' : 'w'} ${v.cls}`;
    w.textContent = v.word;
    if (w.classList.contains('word')) w.style.setProperty('--size', size(v));
  });
  document.querySelectorAll<HTMLElement>('[data-when-pron]').forEach((p) => {
    p.className = `${p.classList.contains('pron') ? 'pron' : 'p'} ${v.pcls}`;
    p.textContent = v.pron;
  });
  document.querySelectorAll<HTMLElement>('[data-when-chip]').forEach((c) => (c.textContent = LANG_LABEL[lang]));
  document.querySelectorAll<HTMLElement>('[data-when-gloss]').forEach((g) => (g.hidden = lang === 'en'));
  document.querySelector('.when-card')?.setAttribute('aria-label', `when card, showing ${v.word}`);
}

function tick() {
  document.querySelectorAll<HTMLElement>('[data-tz]').forEach((el) => {
    el.textContent = new Intl.DateTimeFormat('en-US', { timeZone: el.dataset.tz, hour: 'numeric', minute: '2-digit' })
      .format(new Date()).toLowerCase().replace(' ', '');
  });
}

export function initWhen() {
  word(getMode());
  onModeChange(word);
  tick();
  // update right after each minute turns over, then every minute
  setTimeout(() => { tick(); setInterval(tick, 60_000); }, 60_000 - (Date.now() % 60_000) + 50);
}
