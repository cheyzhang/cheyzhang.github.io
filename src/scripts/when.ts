import { WHEN, WHEN_MIX, view, type Mode } from '../data/words';
import { getMode, onModeChange } from './mode';

function word(mode: Mode) {
  const lang = mode === 'mix' ? WHEN_MIX : mode;
  const v = view(WHEN, lang);
  const w = document.getElementById('when-word')!;
  w.className = `ww ${v.cls}`;
  w.textContent = v.word;
  const p = document.getElementById('when-pron')!;
  p.className = v.pcls;
  p.textContent = v.pron;
  document.getElementById('when-gloss')!.hidden = lang === 'en';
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
