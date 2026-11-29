import type { CollectionEntry } from 'astro:content';
import { routes } from '../i18n/config';

export type BlogPost = CollectionEntry<'blog'>;

export function blogSlug({ id, data }: BlogPost) {
  return data.slug ?? id.replace(/^(tr|en)\//, '');
}

export function blogPath(post: BlogPost) {
  return `${routes[post.data.lang].blog}/${blogSlug(post)}/`;
}

export function blogOrder(a: BlogPost, b: BlogPost) {
  const relevantDate = ({ data }: BlogPost) => (data.pubDate ?? data.updatedAt)?.getTime() ?? 0;
  return relevantDate(b) - relevantDate(a)
    || (a.data.cover ?? '').localeCompare(b.data.cover ?? '')
    || a.id.localeCompare(b.id);
}

export function readingMinutes(post: BlogPost) {
  const text = (post.body ?? '')
    .split(/^## (?:Kaynakça|References)\s*$/m)[0]
    .replace(/<details\b[\s\S]*?<\/details>/g, '')
    .replace(/!\[[^\]]*\]\([^)]+\)/g, '')
    .replace(/\]\([^)]+\)/g, ']')
    .replace(/<[^>]+>/g, ' ');
  const words = Array.from(new Intl.Segmenter(post.data.lang, { granularity: 'word' }).segment(text))
    .filter((token) => token.isWordLike).length;
  return Math.max(1, Math.ceil(words / 220));
}

export const blogDescription = ({ data }: BlogPost) => data.excerpt ?? data.description ?? '';
export const blogShareImage = ({ data }: BlogPost) => data.cover?.replace(/\.svg$/, '-og.png');
