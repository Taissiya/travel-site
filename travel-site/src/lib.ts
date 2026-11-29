import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

/** Ссылка с учётом base-пути GitHub Pages */
export const url = (path = '') => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.replace(/^\//, '');
  return `${base}/${clean}`.replace(/\/?$/, clean.includes('.') ? '' : '/');
};

/** Адрес статьи: папка "2026-10-lisbon" → /posts/2026-10-lisbon/ */
export const postUrl = (p: Post) => url(`posts/${p.id.replace(/\/index$/, '')}`);
export const postSlug = (p: Post) => p.id.replace(/\/index$/, '');

export const slugify = (s: string) =>
  s.toLowerCase().trim().replace(/\s+/g, '-');

export async function getPosts() {
  const all = await getCollection('posts', ({ data }) => !data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const formatDate = (d: Date) =>
  d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });

export const readingTime = (body = '') =>
  Math.max(1, Math.round(body.split(/\s+/).length / 200));
