import { services, webPackages, webComparison, commerceComparison, type FAQ, type ComparisonRow } from './services';
import { whatsappMessageURL } from './projects';

interface ServiceCopy {
  category: string;
  title: string;
  description: string;
  audience: string;
  features: string[];
  extras?: string[];
  exclusions?: string;
  scope?: string;
  faq: FAQ[];
}

const copyBySlug: Record<string, ServiceCopy> = {
  'kurumsal-web-sitesi': {
    category: 'Business websites', title: 'Business Website Design',
    description: 'Give customers one place to understand your services, find your location and contact your team. Choose an information site or a package your team can update.',
    audience: 'Small and medium-sized businesses, professional firms, clinics, hospitality and event businesses.',
    features: ['Business-specific design', 'Responsive pages', 'Service and company pages', 'Contact and map links', 'Technical SEO and performance setup'],
    faq: [['Can my team edit the website?', 'Yes, with the managed or advanced package. The basic package has no content management panel.'], ['Can you redesign our existing website?', 'Yes. We review the content, functionality and URLs that need to be retained before defining the scope.']],
  },
  'dijital-urun-katalogu': {
    category: 'Digital catalogue', title: 'Digital Product Catalogue with WhatsApp Enquiries',
    description: 'Present products, photos, descriptions and prices in a catalogue you can update. Customers can send a WhatsApp enquiry with the product information already filled in.',
    audience: 'Boutiques, furniture and jewellery shops, wholesalers, gift shops and local producers.',
    features: ['Responsive catalogue and product detail pages', 'Product and category management', 'Photo galleries, search and basic filters', 'Price and description editing', 'Pre-filled product enquiry on WhatsApp', 'Technical SEO setup'],
    extras: ['Stock management'],
    exclusions: 'The standard catalogue does not include checkout, online payments, customer accounts or automated order processing.',
    faq: [['Can I edit the products myself?', 'Yes. The catalogue includes management tools for product information, prices, categories and images.'], ['When is an online store a better choice?', 'Choose a store if customers need a cart and online checkout rather than a conversation about each order.']],
  },
  'e-ticaret': {
    category: 'E-commerce', title: 'E-commerce Website Development',
    description: 'Sell online with a dedicated storefront and manage products, inventory and orders in one place. Checkout uses an integrated payment provider.',
    audience: 'Retailers, local producers and businesses starting to sell online.',
    features: ['Responsive storefront and product management', 'Categories, variants, stock, product search and filters', 'Cart, customer accounts and address management', 'Order dashboard and notifications', 'One standard payment provider integration', 'Basic shipping configuration and discount codes', 'Technical SEO and WhatsApp contact'],
    extras: ['Marketplace integrations such as Trendyol, Hepsiburada and Amazon', 'Automated shipping, invoicing, accounting and ERP', 'Extra payment providers and multiple currencies', 'Advanced stock sync, campaigns and reports', 'Wholesale, bulk imports and custom workflows'],
    scope: 'The starting price applies to a standard store built on an established or reusable commerce platform with an agreed scope. Payment commissions, software licences and extra hosting resources can cost separately.',
    exclusions: 'A completely bespoke commerce engine is quoted separately. The store does not promise direct storage of payment-card details.',
    faq: [['How are payments handled?', 'The chosen payment provider processes payments and returns the payment result to the store. Provider fees and onboarding terms are separate.'], ['Can you connect a marketplace?', 'Yes, when supported by the platform and agreed in the project scope. Marketplace work is priced separately.']],
  },
  'randevu-uygulamalari': {
    category: 'Appointment booking', title: 'Custom Appointment Booking Applications',
    description: 'Let customers choose a service, date and available time. See appointments in one place, avoid overlapping bookings and manage approvals or cancellations.',
    audience: 'Dental clinics, dietitians, beauty and wellness businesses, salons, advisers and training centres.',
    features: ['Responsive booking interface', 'Services, durations and working hours', 'Availability checks and conflict prevention', 'Booking dashboard and calendar', 'Approvals, cancellations and basic notifications'],
    extras: ['Multiple branches and advanced staff scheduling', 'Automated SMS and WhatsApp', 'Online payments and deposits', 'Google Calendar, subscriptions and loyalty features', 'Advanced reporting'],
    scope: 'The starting price applies to an agreed scope for one business.',
    exclusions: 'Medical records and health-data management are outside the standard booking scope.',
    faq: [['Can it follow our working hours?', 'Yes. The standard scope includes working hours, service durations and the booking approval flow.'], ['Can I manage multiple branches?', 'Multi-branch scheduling is scoped and priced separately.']],
  },
  'ozel-yazilim': {
    category: 'Custom software', title: 'Custom Software and Automation',
    description: 'Build tools around your business processes, connect existing systems and reduce repetitive work through automation.',
    audience: 'Operations teams and businesses with manual workflows or existing software to extend.',
    features: ['Custom web and internal applications', 'API development and integrations', 'Workflow automation and management systems', 'Data processing and reporting', 'Extensions to existing systems'],
    scope: 'The quote is based on your workflows, technical requirements, data sources and integration scope.',
    faq: [['Can you connect our existing system?', 'That depends on the access and interfaces it provides. We review those during discovery.'], ['Can we start with a smaller scope?', 'Yes. We can define an initial workflow and plan later modules separately.']],
  },
};

export const servicesEn = services.map((service) => ({
  slug: service.slug, price: service.startingPrice, ...copyBySlug[service.slug],
}));

const packageCopy = [
  {
    title: 'Basic Business Website', label: 'Basic',
    description: 'A professional site for introducing your business and services.',
    features: ['Custom responsive design', 'Business and service pages', 'Photo sections, WhatsApp, telephone, email and social links', 'Google Maps, technical SEO, performance setup, deployment and domain configuration'],
    note: 'No management panel. Content changes can be arranged through a separate support agreement.',
  },
  {
    title: 'Business Website with a Management Panel', label: 'Managed',
    description: 'Recommended for small and medium-sized businesses that update their own content.',
    features: ['Everything in Basic', 'Secure management panel', 'Service, blog, announcement and gallery management', 'Media and contact editing, database and training'],
    note: 'Suitable when your team needs to publish updates independently.',
  },
  {
    title: 'Advanced Business Website', label: 'Advanced',
    description: 'For businesses that need more extensive pages and industry-specific functionality.',
    features: ['Everything in Managed', 'Advanced content management, forms and technical SEO', 'Analytics integrations and extensible architecture', 'Multilingual setup, roles and custom modules subject to scope'],
    note: 'Languages, custom modules and permission requirements are agreed before quoting.',
  },
];
export const webPackagesEn = webPackages.map(({ price, recommended }, index) => ({ ...packageCopy[index], price, recommended }));

const webLabels = [
  'Custom design', 'Responsive layout', 'Technical SEO', 'WhatsApp contact', 'Google Maps',
  'Performance optimisation', 'Management panel', 'Database', 'Service management',
  'Blog and announcements', 'Dynamic gallery', 'Media and content management', 'Management panel training',
  'Multilingual setup', 'Users and roles', 'Industry-specific modules', 'Custom integrations',
];
const commerceLabels = [
  'Product management', 'Category management', 'Product search and filtering', 'WhatsApp contact',
  'Shopping cart', 'Online payment', 'Customer accounts', 'Stock management', 'Order management', 'Discount codes', 'Marketplace integrations',
];
const localize = (rows: ComparisonRow[], labels: string[]) => rows.map((row, i) => ({ ...row, label: labels[i] }));
export const webComparisonEn = localize(webComparison, webLabels);
export const commerceComparisonEn = localize(commerceComparison, commerceLabels);
export const englishQuoteURL = (title: string) => whatsappMessageURL(
  `Hello, I am interested in ${title}. Could we discuss the project scope and a quote for my business?`,
);
