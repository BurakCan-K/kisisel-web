import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { servicePath, services } from '../data/services';
import { siteOrigin } from '../data/site';
import { routes } from '../i18n/config';
import { projectPath, projects } from '../data/projects';
import { sectorSolutions, solutionPath } from '../data/sector-solutions';
import { blogPath } from '../data/blog';
import { cardPath, localizedProjectPath, localizedServicePath, localizedSolutionPath } from '../i18n/detail-routes';

export const GET: APIRoute = async () => {
  const posts = await getCollection('blog');
  const postDates = new Map(posts.map((post) => [blogPath(post), (post.data.updatedAt ?? post.data.pubDate)?.toISOString().slice(0, 10)]));
  const paths = [
    ...Object.values(routes.tr),
    ...Object.values(routes.en),
    cardPath('tr'), cardPath('en'),
    ...services.map(({ slug }) => servicePath(slug)),
    ...projects.map(({ slug }) => projectPath(slug)),
    ...sectorSolutions.map(({ slug }) => solutionPath(slug)),
    ...services.map(({ slug }) => localizedServicePath(slug, 'en')),
    ...projects.map(({ slug }) => localizedProjectPath(slug, 'en')),
    ...sectorSolutions.map(({ slug }) => localizedSolutionPath(slug, 'en')),
    ...posts.map(blogPath),
  ];
  const xml = (text: string) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  const urls = [...new Set(paths)].map((path) => {
    const date = postDates.get(path);
    return `  <url><loc>${xml(siteOrigin + path)}</loc>${date ? `<lastmod>${date}</lastmod>` : ''}</url>`;
  }).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
