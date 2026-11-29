import { projects } from './projects';

export const englishSectorSlugs = { saglik: 'health', organizasyon: 'events', otomotiv: 'automotive', mimari: 'interior-design' } as const;

interface EnglishProjectCopy {
  sector: string;
  description: string;
  goal: string;
  design: string;
  features: string[];
  gallery: string[];
  note: string;
}

const copy: Record<string, EnglishProjectCopy> = {
  'eses-tuning': {
    sector: 'Automotive wrapping and protection',
    description: 'An automotive workshop demo that presents vehicle wraps, paint protection film, window tint and ceramic coating.',
    goal: 'Help drivers compare services, see application examples and prepare a quote enquiry.',
    design: 'Black and red, large vehicle photographs and prominent service headings reflect the character of an automotive workshop.',
    features: ['Service guide', 'Application imagery and Instagram links', 'Prepared quote messages with vehicle and service fields'],
    gallery: ['Service categories', 'Vehicle application examples', 'Workshop process and quote interface'],
    note: 'The interface prepares and copies the enquiry. The visitor sends it through their own contact channel.',
  },
  'mihenk-dekorasyon': {
    sector: 'Interior design and decoration',
    description: 'A visual portfolio demo for interior design, renovation, furniture and turnkey implementation.',
    goal: 'Give potential customers a clear view of services, example projects and the process before requesting a consultation.',
    design: 'Warm colours, serif headings and wide interior images are paired with a concise service and discovery flow.',
    features: ['Service presentation', 'Example project portfolio', 'Discovery, design and delivery stages', 'Quote enquiry interface'],
    gallery: ['Brand approach', 'Interior design services', 'Example project portfolio'],
    note: 'Project names and imagery are illustrative demo material.',
  },
  'elit-cafe-events': {
    sector: 'Engagements and boutique events',
    description: 'An event venue demo with dedicated celebration pages, venue presentation and example photo albums.',
    goal: 'Let visitors explore the atmosphere, find their event type and see an example contact screen.',
    design: 'Full-width visual transitions, editorial serif typography and album covers establish the venue concept.',
    features: ['Slideshow', 'Celebration pages', 'Venue presentation', 'Demo photo albums', 'Example contact screen'],
    gallery: ['Event categories', 'Venue details', 'Demo photo albums'],
    note: 'Portfolio demo. Temporary imagery does not represent the actual venue.',
  },
  velora: {
    sector: 'Event design and planning',
    description: 'A website demo combining event services, example concepts and direct contact for celebrations and corporate events.',
    goal: 'Explain the scope of each event service and guide visitors from the relevant concept to an enquiry.',
    design: 'Deep green, warm gold and full-size photography support separate service pages.',
    features: ['Event-specific pages', 'Process and package information', 'Sample portfolio', 'Contact page and WhatsApp link'],
    gallery: ['Event design services', 'Sample event portfolio'],
    note: 'The event presentations are concepts from a demonstration site.',
  },
  'dyt-alperen-kayihan': {
    sector: 'Dietetics and nutrition advice',
    description: 'A personal website with nutrition consulting information, articles, recipes and educational calculators.',
    goal: 'Make professional information, practical resources and contact options accessible from one navigation.',
    design: 'A light background, green accents and visual service blocks help readers find the right section.',
    features: ['Online and in-person service information', 'Blog and recipes', 'BMI and energy calculators', 'WhatsApp, phone and email contact'],
    gallery: ['Consulting options', 'Articles, recipes and calculators', 'Consulting process and FAQs'],
    note: 'The calculators are educational. Consultation enquiries begin through the listed contact channels.',
  },
  'dental-house': {
    sector: 'Dental clinic information',
    description: 'An informational website demo that organises the dental team, clinic, treatment information and directions.',
    goal: 'Make the clinic’s team and service areas easy to find and provide clear contact and travel information.',
    design: 'Navy and turquoise establish a distinct clinic identity, with separate navigation for treatments, team and contact.',
    features: ['Dental team presentation', 'Clinic photography section', 'Treatment directory and information pages', 'Phone, address and directions'],
    gallery: ['Treatment directory', 'Clinic contact and directions'],
    note: 'An informational demo. The live site states that official clinic content approval is pending.',
  },
};

export const projectsEn = projects.map((project) => ({
  ...project,
  english: copy[project.slug],
  galleryImages: project.galleryImages.map((image, index) => ({ ...image, alt: `${project.title} — ${copy[project.slug].gallery[index]}` })),
}));

export type EnglishProject = (typeof projectsEn)[number];
export const featuredProjectsEn = projectsEn
  .filter((project) => project.featured !== undefined)
  .sort((a, b) => (a.featured ?? 0) - (b.featured ?? 0));
