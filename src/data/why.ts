// The "why" card: each pill opens a popup. Edit freely.
import type { ImageMetadata } from 'astro';
import laBolaNegra from '../assets/covers/la-bola-negra.jpg';
import paperTiger from '../assets/covers/paper-tiger.jpg';
import campMiasma from '../assets/covers/camp-miasma.jpg';
import americanHagwon from '../assets/covers/american-hagwon.jpg';
import soundsOfTheRiver from '../assets/covers/sounds-of-the-river.jpg';
import chipWar from '../assets/covers/chip-war.jpg';
import underneathTheTree from '../assets/covers/underneath-the-tree.jpg';
import dropDead from '../assets/covers/drop-dead.jpg';
import aiNi from '../assets/covers/ai-ni-dan-shuo-bu-chu-kou.jpg';

/** an optional link at the bottom of a popup */
export type Go = { href: string; label: string };

export type Popup =
  | { kind: 'note'; kicker: string; note: string; soft?: boolean; go?: Go }
  | { kind: 'list'; kicker: string; items: { t: string; label?: string; labelClass?: string; sub?: string }[]; go?: Go }
  | { kind: 'films'; kicker: string; items: { t: string; stars: number; img: ImageMetadata; take: string }[] }
  | { kind: 'songs'; kicker: string; items: { t: string; by: string; img: ImageMetadata; note?: string }[] }
  | { kind: 'books'; kicker: string; items: { t: string; by: string; how: string; pct: number; img: ImageMetadata }[] };

/** set this whenever you update the popups */
export const UPDATED = 'dec 2026';

const soon: Popup = { kind: 'note', kicker: '敬请期待 · coming soon', note: 'more to come…', soft: true };

export const WHY: { pill: string; popup: Popup }[] = [
  {
    pill: 'build random apps',
    popup: { kind: 'list', kicker: '在做 · building', go: { href: '/projects?f=tech', label: 'see my tech projects →' }, items: [
      { t: 'this website!', sub: "you're on it" },
      { t: 'polyglot', sub: 'a multilanguage translation app' },
      { t: 'loop & learn', sub: 'a dance video practice app' },
      { t: 'unblocked', sub: "a tracker for the artist's way by julia cameron" },
    ] },
  },
  {
    pill: 'watch arthouse films',
    popup: {
      kind: 'films', kicker: '最近看的 · recently watched', items: [
        { t: 'la bola negra', stars: 5, img: laBolaNegra, take: 'beautiful and moving interwoven stories across decades of recent spanish history' },
        { t: 'paper tiger', stars: 2.5, img: paperTiger, take: 'adam, miles, and scarlett doing their best to save a poorly paced film' },
        { t: 'teenage sex and death at camp miasma', stars: 3.5, img: campMiasma, take: 'a twist on a classic slasher, well-made but a bit too gory for me' },
      ],
    },
  },
  {
    pill: 'read books (or listen to their audio counterparts)',
    popup: {
      kind: 'books', kicker: '在读 · in progress', items: [
        { t: 'american hagwon', by: 'min jin lee', how: '🎧 listening', pct: 73, img: americanHagwon },
        { t: 'sounds of the river', by: 'da chen', how: '📖 reading', pct: 31, img: soundsOfTheRiver },
        { t: 'chip war', by: 'chris miller', how: '📖 reading', pct: 5, img: chipWar },
      ],
    },
  },
  { pill: 'log everything i do', popup: { kind: 'note', kicker: '害羞 · a little shy', note: 'ask me about my letterboxd, beli, goodreads…' } },
  {
    pill: 'tell stories through visual media',
    popup: { kind: 'list', kicker: '故事 · stories', go: { href: '/projects?f=visual', label: 'see my visual projects →' }, items: [
      { t: 'untitled', label: 'in development', sub: "a documentary on taiwan's military family villages (眷村)" },
      { t: 'dinnertime', label: 'spring 2020', sub: "a short documentary on food and migration in two families' covid experiences" },
    ] },
  },
  {
    pill: 'plan travel',
    popup: { kind: 'list', kicker: '下一站 · up next', items: [
      { t: 'china', label: '中国', labelClass: 'zh-s' },
      { t: 'philippines', label: '菲律宾', labelClass: 'zh-s' },
      { t: 'korea', label: '韩国', labelClass: 'zh-s' },
    ] },
  },
  {
    pill: 'learn (natural) languages',
    popup: { kind: 'list', kicker: '在学 · currently learning', go: { href: '/play', label: 'practice with me in 玩 play →' }, items: [
      { t: 'taiwanese mandarin', sub: 'practicing with locals in taipei' },
      { t: 'korean', sub: 'listening to krnb' },
      { t: 'asl', sub: 'secretly fingerspelling signs on the street' },
    ] },
  },
  {
    pill: 'spotifywrappedmaxx',
    popup: { kind: 'songs', kicker: '循环中 · on repeat', items: [
      { t: 'underneath the tree', by: 'kelly clarkson', img: underneathTheTree, note: 'xmas szn!' },
      { t: 'drop dead', by: 'olivia rodrigo', img: dropDead },
      { t: '愛你但說不出口', by: 'karencici', img: aiNi },
    ] },
  },
  { pill: 'ponder and then write about the meaning of life', popup: { kind: 'note', kicker: '害羞 · a little shy', note: "i'm shy, but ask me about my secret substack!" } },
  { pill: 'spend time with loved ones', popup: soon },
  { pill: 'eat food with good texture', popup: soon },
  { pill: 'document life', popup: { kind: 'note', kicker: '照片 · photos', note: 'check out some of my favorite shots', go: { href: '/gallery', label: 'open the gallery →' } } },
  {
    pill: 'be active',
    popup: { kind: 'list', kicker: '现在 · current rotation', items: [
      { t: 'mat pilates' }, { t: 'hip hop dance classes' }, { t: 'hiking' }, { t: 'pickleball' }, { t: 'tennis' },
      { t: 'the occasional youbike ride' },
    ] },
  },
];
