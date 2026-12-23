import type { CollectionEntry } from 'astro:content';

export function byProjectOrderThenDate(a: CollectionEntry<'projects'>, b: CollectionEntry<'projects'>): number {
  const order = (a.data.order ?? Number.POSITIVE_INFINITY) - (b.data.order ?? Number.POSITIVE_INFINITY);
  return order || b.data.date.valueOf() - a.data.date.valueOf();
}

const FEATURED_MIN_WORDS = 300;
const FEATURED_COUNT = 6;

export const writeupWords = (project: CollectionEntry<'projects'>) =>
  project.body?.split(/\s+/).filter(Boolean).length ?? 0;

export const isRepoOnly = (project: CollectionEntry<'projects'>) => Boolean(project.body?.includes('Writeup coming'));

export function featuredProjects(projects: CollectionEntry<'projects'>[], count = FEATURED_COUNT) {
  return projects
    .filter((project) => writeupWords(project) >= FEATURED_MIN_WORDS)
    .sort((a, b) => writeupWords(b) - writeupWords(a))
    .slice(0, count);
}
