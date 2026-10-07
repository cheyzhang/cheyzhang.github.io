export const SITE_TITLE = 'cheyenne zhang';
export const SITE_DESCRIPTION =
  'my little corner of the internet — career, tech, travel, food, film, and whatever else crosses my mind.';

export const NAV = [
  { href: '/', label: 'home' },
  { href: '/now', label: 'now' },
  { href: '/writing', label: 'writing' },
  { href: '/projects', label: 'projects' },
  { href: '/experience', label: 'experience' },
];

export type Color = 'blue' | 'green' | 'yellow' | 'lavender' | 'pink' | 'peach';

/**
 * Your interests. Each one gets its own /topics/<slug> page that collects any
 * writing and projects tagged with that slug. Add, remove, or reorder freely.
 * `elsewhere` is an optional link for interests that mostly live off-site.
 */
export const TOPICS: {
  slug: string;
  label: string;
  emoji: string;
  color: Color;
  blurb: string;
  elsewhere?: { label: string; href: string };
}[] = [
  { slug: 'tech', label: 'tech & cs', emoji: '💻', color: 'blue', blurb: 'things i’ve built, research, and nerdy musings.' },
  { slug: 'career', label: 'career', emoji: '💼', color: 'lavender', blurb: 'consulting, growth, and figuring it all out.' },
  { slug: 'languages', label: 'languages', emoji: '🗣️', color: 'green', blurb: 'bilingualism, linguistics, and my duolingo streak.' },
  { slug: 'travel', label: 'travel', emoji: '🌎', color: 'yellow', blurb: 'places i’ve been and places i’m dreaming of.', elsewhere: { label: 'instagram', href: 'https://instagram.com/cheyeatsfood' } },
  { slug: 'food', label: 'food', emoji: '🍜', color: 'peach', blurb: 'eating my way around the world.', elsewhere: { label: 'instagram', href: 'https://instagram.com/cheyeatsfood' } },
  { slug: 'film', label: 'film', emoji: '🎬', color: 'pink', blurb: 'movies i love (and have opinions about).', elsewhere: { label: 'letterboxd', href: 'https://letterboxd.com/chey13/' } },
  { slug: 'books', label: 'books', emoji: '📚', color: 'green', blurb: 'what i’m reading and what stuck with me.' },
  { slug: 'life', label: 'life', emoji: '🌱', color: 'blue', blurb: 'self-improvement, health, the asian-american experience, kpop, and everything else.' },
];

export const LINKS = {
  email: 'mailto:cheyz1318@gmail.com',
  linkedin: 'https://www.linkedin.com/in/cheyenne-zhang/',
  github: 'https://github.com/cheyzhang',
  instagram: 'https://instagram.com/cheyeatsfood',
  letterboxd: 'https://letterboxd.com/chey13/',
};

/** Drop a PDF at public/resume.pdf and set this to '/resume.pdf' to show the download button. */
export const RESUME_URL: string | null = null;
