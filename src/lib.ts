import { getCollection } from 'astro:content';
import { TOPICS } from './consts';

export async function getPosts() {
  const posts = await getCollection('writing', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getProjects() {
  const projects = await getCollection('projects');
  return projects.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getFilms() {
  const films = await getCollection('films', ({ data }) => import.meta.env.DEV || !data.draft);
  return films.sort(
    (a, b) => Number(b.data.favorite) - Number(a.data.favorite) || (b.data.watched?.valueOf() ?? 0) - (a.data.watched?.valueOf() ?? 0),
  );
}

export function topic(slug: string) {
  return TOPICS.find((t) => t.slug === slug);
}

export function formatDate(d: Date | string, opts: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric', year: 'numeric' }) {
  return new Date(d).toLocaleDateString('en-US', { timeZone: 'UTC', ...opts }).toLowerCase();
}
