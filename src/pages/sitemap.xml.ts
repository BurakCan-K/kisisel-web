import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { servicePath, services } from '../data/services';
import { siteOrigin } from '../data/site';
import { routes } from '../i18n/config';

export const GET: APIRoute = async () => {
  const posts = await getCollection('blog');
  const paths = [
    ...Object.values(routes.tr),
    ...Object.values(routes.en),
    '/kart',
    ...services.map(({ slug }) => servicePath(slug)),
    ...posts.map(({ id, data }) => {
      const slug = id.replace(/^(tr|en)\//, '').split('/').map(encodeURIComponent).join('/');
      return `${routes[data.lang].blog}/${slug}/`;
    }),
  ];
  const urls = paths.map((path) => `  <url><loc>${siteOrigin}${path}</loc></url>`).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
