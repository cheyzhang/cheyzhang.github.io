import { store } from './store';

// A streak counts the days in a row this visitor flipped a card or played. It lives in their browser only.
type Streak = { count: number; last: string };
const KEY = 'cz-streak';
const today = () => new Date().toLocaleDateString('en-CA');
const dayDiff = (a: string, b: string) => Math.round((new Date(b).getTime() - new Date(a).getTime()) / 864e5);

function load(): Streak | null {
  const st = store.get<Streak>(KEY);
  return st && Number.isFinite(st.count) && typeof st.last === 'string' ? st : null;
}

export function showStreak() {
  const el = document.getElementById('streak');
  const st = load();
  if (!el || !st) return;
  el.hidden = dayDiff(st.last, today()) > 1;
  el.textContent = `🔥 ${st.count} day${st.count === 1 ? '' : 's'}`;
}

export function bumpStreak() {
  let st = load();
  const t = today();
  if (!st || dayDiff(st.last, t) > 1) st = { count: 1, last: t };
  else if (dayDiff(st.last, t) === 1) st = { count: st.count + 1, last: t };
  store.set(KEY, st);
  showStreak();
}
