import { MODES, type Mode } from '../data/words';
import { store } from './store';

const KEY = 'cz-lang';

export function getMode(): Mode {
  const m = store.get<Mode>(KEY);
  return m && MODES.some((x) => x.m === m) ? m : 'mix';
}

/** simplified or traditional, for anything chinese */
export const zhOf = (m: Mode) => (m === 't' ? 't' : 's');

function sync(m: Mode) {
  document.querySelectorAll<HTMLButtonElement>('[data-m]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.m === m)));
}

export function onModeChange(fn: (m: Mode) => void) {
  document.addEventListener('cz:mode', (e) => fn((e as CustomEvent<Mode>).detail));
}

export function initModeSwitch() {
  sync(getMode());
  document.querySelectorAll<HTMLButtonElement>('[data-m]').forEach((b) =>
    b.addEventListener('click', () => {
      const m = b.dataset.m as Mode;
      store.set(KEY, m);
      sync(m);
      document.dispatchEvent(new CustomEvent('cz:mode', { detail: m }));
    }),
  );
}
