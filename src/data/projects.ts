import { routes } from '../i18n/config';
import { whatsappURL } from './site';

export const projectSectors = {
  saglik: 'Sağlık',
  organizasyon: 'Organizasyon',
  otomotiv: 'Otomotiv',
  mimari: 'Mimari ve Dekorasyon',
} as const;

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  thumbnail?: string;
}

interface ProjectEntry {
  slug: string;
  title: string;
  sectorKey: keyof typeof projectSectors;
  sector: string;
  projectType: string;
  shortDescription: string;
  fullDescription: string;
  projectGoal: string;
  designApproach: string;
  features: string[];
  liveUrl: string;
  gallery: string[];
  note: string;
  featured?: number;
  fullCapture?: boolean;
  relatedServices?: readonly string[];
  contactMessage?: string;
}

export interface Project extends Omit<ProjectEntry, 'gallery'> {
  displayOrder: number;
  desktopImage: ProjectImage;
  mobileImage: ProjectImage;
  galleryImages: ProjectImage[];
  socialImage: string;
  fullImage?: string;
  relatedServices: readonly string[];
}

export const corporateService = 'kurumsal-web-sitesi';

const entries: ProjectEntry[] = [
  {
    slug: 'eses-tuning', title: 'Eses Tuning', sectorKey: 'otomotiv', sector: 'Otomotiv, araç kaplama ve koruma',
    projectType: 'Sektöre özel örnek web sitesi',
    shortDescription: 'Araç koruma ve kaplama hizmetlerini uygulama örnekleriyle anlatan bir atölye sitesi.',
    fullDescription: 'PPF boya koruma, cam filmi, renkli kaplama ve seramik kaplama seçeneklerini tek bir hizmet rehberinde sunan örnek otomotiv sitesi.',
    projectGoal: 'Araç sahiplerine kaplama seçeneklerini karşılaştırabilecekleri bir rehber ve görüşmeye başlamadan önce ihtiyaçlarını özetleyebilecekleri bir teklif arayüzü sağlamak.',
    designApproach: 'Siyah ve kırmızı palet, geniş araç fotoğrafları ve belirgin servis başlıkları atölyenin uygulamalarını öne çıkarıyor.',
    features: ['Uygulama bazlı hizmet rehberi', 'Araç uygulama görselleri', 'Instagram gönderi ve video bağlantıları', 'Araç bilgisi ve hizmet seçimiyle teklif mesajı hazırlama ve kopyalama'],
    liveUrl: 'https://eses-tuningweb.vercel.app/',
    gallery: ['Hizmet türleri', 'Araç uygulama örnekleri', 'Uygulama süreci ve teklif mesajı arayüzü'], fullCapture: true,
    note: 'Örnek çalışma. Teklif arayüzü mesajı hazırlar ve kopyalar. Mesajı ziyaretçi kendi iletişim kanalından gönderir.',
  },
  {
    slug: 'mihenk-dekorasyon', title: 'Mihenk Dekorasyon', sectorKey: 'mimari', sector: 'İç mimari ve dekorasyon',
    projectType: 'Sektöre özel örnek web sitesi',
    shortDescription: 'İç mimari hizmetleri, proje sunumlarını ve keşiften teslime çalışma sürecini bir araya getiren site.',
    fullDescription: 'Dekorasyon, yenileme, özel mobilya ve anahtar teslim uygulama hizmetleri için hazırlanan görsel ağırlıklı bir web sitesi örneği.',
    projectGoal: 'Potansiyel müşterinin hizmet türlerini, yaklaşımı ve bir keşif görüşmesinden neler bekleyebileceğini tek sayfada anlamasını sağlamak.',
    designApproach: 'Sıcak tonlar, serif başlıklar ve geniş mekân görselleri tasarım kimliğini destekliyor. Süreç ve talep alanları görsel akışı tamamlıyor.',
    features: ['İç mimari ve yenileme hizmetleri', 'Örnek proje portföyü', 'Keşif, tasarım ve uygulama adımları', 'Proje türü seçilebilen keşif ve teklif arayüzü'],
    liveUrl: 'https://dekorasyon-web.vercel.app/',
    gallery: ['Marka yaklaşımı', 'İç mimari hizmetleri', 'Örnek proje portföyü'], fullCapture: true,
    note: 'Proje adları ve mekân görselleri örnek sunumun parçasıdır. Tamamlanmış müşteri işi olarak sunulmaz.',
  },
  {
    slug: 'elit-cafe-events', title: 'Elit Cafe & Events', sectorKey: 'organizasyon', sector: 'Kına, nişan, söz ve butik davetler',
    projectType: 'Sektöre özel örnek web sitesi', featured: 2,
    shortDescription: 'Butik davetleri, mekân atmosferini ve etkinlik albümlerini bir araya getiren organizasyon demosu.',
    fullDescription: 'Kına, nişan, söz ve isteme organizasyonları için ayrı içerikler, mekân tanıtımı, galeri ve örnek iletişim ekranı sunan portföy demosu.',
    projectGoal: 'Etkinlik arayan ziyaretçinin önce mekânı ve konseptleri keşfetmesini, ardından ilgili organizasyon türünün ayrıntılarına ulaşmasını sağlamak.',
    designApproach: 'Tam genişlikte geçişli görseller, serif başlıklar ve albüm kapakları davet atmosferini öne çıkarıyor.',
    features: ['Geçişli ana sayfa görselleri', 'Kına, nişan, söz ve isteme detay sayfaları', 'Mekân tanıtımı', 'Görsel galeri ve demo albümler', 'Örnek iletişim ekranı'],
    liveUrl: 'https://elit-web-indol.vercel.app/',
    gallery: ['Organizasyon kategorileri', 'Salon ve detaylar', 'Demo etkinlik albümleri'], fullCapture: true,
    note: 'Kişisel portföy demosu. Geçici görseller gerçek mekânı temsil etmez. Albümler ve iletişim ekranı örnek içeriktir.',
  },
  {
    slug: 'velora', title: 'Velora İstanbul', sectorKey: 'organizasyon', sector: 'Organizasyon ve etkinlik tasarımı',
    projectType: 'Sektöre özel örnek web sitesi', featured: 3,
    shortDescription: 'Düğünlerden kurumsal davetlere, organizasyon kapsamını ve etkinlik konseptlerini gösteren demo.',
    fullDescription: 'Organizasyon türleri, hizmet detayları, örnek etkinlik portföyü ve WhatsApp bağlantısı içeren bir etkinlik tasarımı sitesi demosu.',
    projectGoal: 'Farklı etkinlik türleri için kapsamı anlaşılır biçimde ayırmak ve ziyaretçiyi ilgili konseptten iletişim adımına götürmek.',
    designApproach: 'Koyu yeşil ve sıcak altın tonları, fotoğraf ağırlıklı bir açılış ve ayrı hizmet sayfalarıyla birleşiyor.',
    features: ['Organizasyon türlerine özel sayfalar', 'Süreç ve paket içeriği sunumu', 'Örnek etkinlik portföyü', 'İletişim sayfası ve WhatsApp bağlantısı'],
    liveUrl: 'https://veloraorg-ornek-web.vercel.app/',
    gallery: ['Organizasyon hizmetleri', 'Örnek etkinlik portföyü'],
    note: 'Demo tanıtım sitesi. Etkinlik sunumları konsept örneğidir.',
  },
  {
    slug: 'dyt-alperen-kayihan', title: 'Dyt. Alperen Kayıhan', sectorKey: 'saglik', sector: 'Diyetisyenlik ve beslenme danışmanlığı',
    projectType: 'Kişiye özel web sitesi projesi', featured: 4,
    shortDescription: 'Danışmanlık, blog, tarifler ve beslenme hesaplayıcılarını bir araya getiren kişisel site.',
    fullDescription: 'Danışmanlık hizmetlerinin, bilgilendirici yazı ve tariflerin, VKİ ve enerji gibi hesaplama araçlarının ayrı sayfalarda sunulduğu kişiye özel site.',
    projectGoal: 'Ziyaretçinin danışmanlık seçeneklerine, günlük beslenme içeriklerine ve bilgilendirme araçlarına tek bir menüden ulaşmasını sağlamak.',
    designApproach: 'Açık zemin, yeşil vurgular ve hizmetleri ayıran görselli bloklar; hazırlanan kaynakları ve danışmanlık iletişimini görünür tutuyor.',
    features: ['Çevrim içi ve yüz yüze danışmanlık tanıtımı', 'Blog ve tarifler', 'VKİ, enerji ve diğer beslenme hesaplayıcıları', 'WhatsApp, telefon ve e-posta odaklı iletişim sayfası'],
    liveUrl: 'https://dytalperenkayihan.site/',
    gallery: ['Danışmanlık seçenekleri', 'Blog, tarif ve hesaplama araçları', 'Danışmanlık süreci ve sıkça sorulan sorular'], fullCapture: true,
    note: 'Hesaplayıcılar bilgilendirme amaçlıdır. Danışmanlık talebi iletişim kanallarından başlar.',
  },
  {
    slug: 'dental-house', title: 'Dental House Elazığ', sectorKey: 'saglik', sector: 'Ağız ve diş sağlığı',
    projectType: 'Diş kliniklerine yönelik örnek web sitesi', featured: 1,
    shortDescription: 'Hekim, klinik, tedavi alanları ve ulaşım bilgilerini düzenleyen bir klinik sitesi demosu.',
    fullDescription: 'Bir diş kliniğinin hekim kadrosunu, klinik ortamını, bilgilendirici tedavi sayfalarını ve iletişim kanallarını erişilebilir bir yapıda bir araya getiren tasarım örneği.',
    projectGoal: 'Ziyaretçinin kliniği ve hekim kadrosunu tanımasını, hizmet alanlarına ve ulaşım bilgilerine kolayca erişmesini sağlamak.',
    designApproach: 'Koyu lacivert ve turkuaz tonları klinik kimliğini öne çıkarıyor. Hekim, tedavi ve iletişim yolları menüde açıkça ayrılıyor.',
    features: ['Hekim ekibi tanıtımı', 'Klinik fotoğraf alanı', 'Tedavi alanları dizini ve bilgilendirme sayfaları', 'Telefon, adres ve yol tarifi', 'Mobil gezinme'],
    liveUrl: 'https://overjoyed-lightskyblue-dolphin-65.hostingersite.com/',
    gallery: ['Tedavi alanları dizini', 'Klinik iletişim ve ulaşım bölümü'],
    note: 'Kurumsal bilgilendirme demosu. Site, resmî klinik içeriği onayının beklendiğini belirtir.',
    contactMessage: 'Merhaba, web sitenizdeki Dental House örnek çalışmasını inceledim. Kliniğimiz için benzer bir web sitesi geliştirilmesi hakkında bilgi ve fiyat teklifi almak istiyorum.',
  },
];

export const projects: Project[] = entries.map(({ gallery, fullCapture, relatedServices = [corporateService], ...entry }, index) => {
  const base = `/images/projects/${entry.slug}`;
  return {
    ...entry,
    displayOrder: index + 1,
    desktopImage: { src: `${base}/desktop.webp`, alt: `${entry.title} ana sayfasının masaüstü görünümü`, width: 1440, height: 1000, thumbnail: `${base}/preview.webp` },
    mobileImage: { src: `${base}/mobile.webp`, alt: `${entry.title} ana sayfasının mobil görünümü`, width: 390, height: 844 },
    galleryImages: gallery.map((label, i) => ({
      src: `${base}/section-${i + 1}.webp`, alt: `${entry.title} — ${label}`, width: 1440, height: 1000,
    })),
    socialImage: `${base}/og.webp`,
    fullImage: fullCapture ? `${base}/full.webp` : undefined,
    relatedServices,
  };
});

export const featuredProjects = projects
  .filter((project) => project.featured !== undefined)
  .sort((a, b) => (a.featured ?? 0) - (b.featured ?? 0));

export const projectPath = (slug: string) => `${routes.tr.projects}/${slug}`;
export const whatsappMessageURL = (message: string) => `${whatsappURL}?text=${encodeURIComponent(message)}`;
export const projectQuoteURL = (project: Project) => whatsappMessageURL(
  project.contactMessage ?? `Merhaba, ${project.title} projenizi inceledim. İşletmemiz için benzer bir web sitesi hakkında bilgi ve teklif almak istiyorum.`,
);
