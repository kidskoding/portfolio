import type { CollectionEntry } from 'astro:content';

export function byProjectOrderThenDate(a: CollectionEntry<'projects'>, b: CollectionEntry<'projects'>): number {
  const order = (a.data.order ?? Number.POSITIVE_INFINITY) - (b.data.order ?? Number.POSITIVE_INFINITY);
  return order || b.data.date.valueOf() - a.data.date.valueOf();
}

export const isRepoOnly = (project: CollectionEntry<'projects'>) => Boolean(project.body?.includes('Writeup coming'));

export function featuredProjects(projects: CollectionEntry<'projects'>[], count?: number) {
  return projects
    .filter((project) => project.data.order !== undefined)
    .sort(byProjectOrderThenDate)
    .slice(0, count);
}
