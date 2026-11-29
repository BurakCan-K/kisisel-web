import { routes, type Lang } from './config';

export const serviceSlugs = {
  'kurumsal-web-sitesi': 'business-websites',
  'dijital-urun-katalogu': 'digital-product-catalogue',
  'e-ticaret': 'ecommerce',
  'randevu-uygulamalari': 'appointment-booking',
  'ozel-yazilim': 'custom-software',
} as const;

export const solutionSlugs = {
  'dis-klinikleri': 'dental-clinics',
  'organizasyon-isletmeleri': 'event-businesses',
} as const;

const bases = {
  tr: { services: routes.tr.services, projects: routes.tr.projects, solutions: '/cozumler', card: '/kart' },
  en: { services: routes.en.services, projects: routes.en.projects, solutions: '/en/solutions', card: '/en/card' },
};

export function englishServiceSlug(slug: string) {
  return serviceSlugs[slug as keyof typeof serviceSlugs] ?? slug;
}

export function englishSolutionSlug(slug: string) {
  return solutionSlugs[slug as keyof typeof solutionSlugs] ?? slug;
}

export const localizedServicePath = (slug: string, lang: Lang) =>
  `${bases[lang].services}/${lang === 'en' ? englishServiceSlug(slug) : slug}`;
export const localizedProjectPath = (slug: string, lang: Lang) => `${bases[lang].projects}/${slug}`;
export const localizedSolutionPath = (slug: string, lang: Lang) =>
  `${bases[lang].solutions}/${lang === 'en' ? englishSolutionSlug(slug) : slug}`;
export const cardPath = (lang: Lang) => bases[lang].card;
