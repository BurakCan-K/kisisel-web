import { routes } from '../i18n/config';
import { whatsappURL } from './site';

export type FAQ = readonly [question: string, answer: string];
export type Availability = 'Dahil' | 'Yok' | 'Ek hizmet' | 'Kapsama bağlı';
export type ComparisonRow = { label: string; values: readonly Availability[] };

const webBasics = [
  'İşletmeye özel tasarım', 'Mobil, tablet ve masaüstü uyumluluğu',
  'Temel kurumsal sayfalar ve hizmet tanıtımı', 'Fotoğraf ve görsel alanları',
  'WhatsApp iletişimi', 'Telefon, e-posta ve sosyal medya bağlantıları',
  'Google Haritalar', 'Temel teknik SEO', 'Performans optimizasyonu',
  'Yayına alma ve alan adı yapılandırması',
] as const;

const webManagement = [
  'Yönetim paneli', 'Görsel ve içerik yönetimi', 'Hizmet yönetimi',
  'Blog ve duyuru yönetimi', 'Dinamik galeri', 'İletişim bilgilerini güncelleme',
  'Veritabanı', 'Yönetim paneli eğitimi',
] as const;

const advancedScope = ['Çoklu dil altyapısı', 'Kullanıcı ve rol yönetimi', 'Sektöre özel modüller'] as const;

export const webPackages = [
  {
    title: 'Temel Tanıtım Web Sitesi', label: 'Temel', price: 10000,
    description: 'İşletmesini ve hizmetlerini profesyonel bir vitrinle tanıtmak isteyenler için.',
    features: webBasics,
    note: 'Yönetim paneli yoktur. İçerik değişiklikleri, ayrıca sunulan destek kapsamında yapılır.',
    recommended: false,
  },
  {
    title: 'Admin Panelli Kurumsal Web Sitesi', label: 'Kurumsal', price: 15000,
    description: 'İçeriklerini kendi ekibiyle güncellemek isteyen küçük ve orta ölçekli işletmeler için önerilir.',
    features: webManagement,
    note: 'Temel pakete ek olarak güvenli bir yönetim paneli ve kullanım eğitimi dahildir.',
    recommended: true,
  },
  {
    title: 'Gelişmiş Kurumsal Web Sitesi', label: 'Gelişmiş', price: 22500,
    description: 'Daha kapsamlı sayfalara ve sektöre özgü işlevlere ihtiyaç duyan ekipler için.',
    features: [
      'Gelişmiş içerik yönetimi ve sayfa yapıları', ...advancedScope, 'Gelişmiş formlar',
      'Gelişmiş SEO yapılandırması', 'İstatistik ve analiz entegrasyonları', 'Genişletilebilir uygulama mimarisi',
    ],
    note: 'Kurumsal paket üzerine eklenir. Çoklu dil, özel modüller ve kullanıcı yetkileri teklif öncesinde kapsamlandırılır.',
    recommended: false,
  },
];

export const webComparison: ComparisonRow[] = [
  ...[webBasics[0], webBasics[1], webBasics[7], webBasics[4], webBasics[6], webBasics[8]].map(
    (label): ComparisonRow => ({ label, values: ['Dahil', 'Dahil', 'Dahil'] }),
  ),
  ...[webManagement[0], webManagement[6], webManagement[2], webManagement[3], webManagement[4], webManagement[1], webManagement[7]].map(
    (label): ComparisonRow => ({ label, values: ['Yok', 'Dahil', 'Dahil'] }),
  ),
  { label: advancedScope[0], values: ['Ek hizmet', 'Ek hizmet', 'Kapsama bağlı'] },
  { label: advancedScope[1], values: ['Yok', 'Ek hizmet', 'Kapsama bağlı'] },
  { label: advancedScope[2], values: ['Ek hizmet', 'Ek hizmet', 'Kapsama bağlı'] },
  { label: 'Özel entegrasyonlar', values: ['Ek hizmet', 'Ek hizmet', 'Ek hizmet'] },
];

const productFeatures = ['Ürün yönetimi', 'Kategori yönetimi', 'Ürün arama ve filtreleme', 'WhatsApp iletişimi'] as const;
const checkoutFeatures = ['Alışveriş sepeti', 'Çevrim içi ödeme', 'Müşteri üyeliği', 'Stok yönetimi', 'Sipariş yönetim sistemi', 'İndirim kuponları'] as const;

export const commerceComparison: ComparisonRow[] = [
  ...productFeatures.map((label): ComparisonRow => ({ label, values: ['Dahil', 'Dahil'] })),
  ...checkoutFeatures.map((label): ComparisonRow => ({
    label, values: [label === checkoutFeatures[3] ? 'Ek hizmet' : 'Yok', 'Dahil'],
  })),
  { label: 'Pazaryeri entegrasyonları', values: ['Yok', 'Ek hizmet'] },
];

export interface Service {
  slug: string;
  category: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  startingPrice: number | null;
  targetAudiences: readonly string[];
  includedFeatures: readonly string[];
  optionalFeatures?: readonly string[];
  excludedFeatures?: readonly string[];
  scope?: string;
  benefit: string;
  relatedProject?: string;
  faq: readonly FAQ[];
  comparison?: 'web' | 'commerce';
}

export const services: Service[] = [
  {
    slug: 'kurumsal-web-sitesi', category: 'Web Siteleri', title: 'Kurumsal Web Sitesi',
    shortDescription: 'Hizmetlerinizi güven veren, hızlı ve mobil uyumlu bir web sitesinde tanıtın.',
    fullDescription: 'İşletmenizi, hizmetlerinizi ve iletişim bilgilerinizi müşterilerinizin kolayca bulabileceği bir sitede bir araya getirin. İhtiyacınıza göre bir tanıtım sitesiyle başlayabilir veya içerikleri ekibinizin güncelleyebildiği bir yapıya geçebilirsiniz.',
    startingPrice: webPackages[0].price,
    targetAudiences: ['Küçük ve orta ölçekli işletmeler', 'Kurumsal firmalar', 'Klinikler ve danışmanlık işletmeleri', 'Kafeler, restoranlar ve organizasyon işletmeleri'],
    includedFeatures: webBasics,
    benefit: 'Potansiyel müşteriler hizmetlerinizi telefonlarından inceleyebilir, konumunuzu bulabilir ve doğrudan size ulaşabilir.',
    relatedProject: 'Hizmet İşletmesi Web Sitesi', comparison: 'web',
    faq: [
      ['Temel site ile yönetim panelli site arasındaki fark nedir?', 'Temel site işletmenizi tanıtır. Yönetim panelli pakette hizmetleri, blogu ve görselleri ekibiniz panelden güncelleyebilir.'],
      ['Web sitem mobil cihazlara uygun olacak mı?', 'Evet. Her üç paket de telefon, tablet ve masaüstü için tasarlanır.'],
      ['Web sitem Google aramalarında görünebilir mi?', 'Teknik SEO, sayfalarınızın arama motorlarınca keşfedilmesini destekler. Görünürlük; içerik, rekabet ve arama motorunun değerlendirmesine bağlıdır.'],
      ['Mevcut sitem yeniden tasarlanabilir mi?', 'Evet. Mevcut siteyi, taşınacak içeriği ve korunması gereken adresleri proje öncesinde değerlendiririz.'],
    ],
  },
  {
    slug: 'dijital-urun-katalogu', category: 'Dijital Katalog', title: 'Dijital Ürün Kataloğu ve WhatsApp Sipariş Sistemi',
    shortDescription: 'Ürünlerinizi çevrim içi sergileyin, satış görüşmelerini WhatsApp üzerinden yürütün.',
    fullDescription: 'Yönetilebilir bir katalogda ürünlerinizi fotoğraf, fiyat ve açıklamalarıyla yayınlayın. Müşteri ilgilendiği ürünü açtığında, ürün bilgileri hazır bir WhatsApp mesajıyla size ulaşabilir.',
    startingPrice: 20000,
    targetAudiences: ['Butikler', 'Mobilyacılar', 'Kuyumcular', 'Toptancılar', 'Hediyelik eşya mağazaları', 'Yerel üreticiler'],
    includedFeatures: [
      'İşletmeye özel mobil uyumlu tasarım', ...productFeatures, 'Ürün yönetim paneli',
      'Ürün detay sayfaları ve fotoğraf galerileri', 'Fiyat ve açıklama yönetimi',
      'Ürün bilgileriyle hazır WhatsApp mesajı', 'Teknik SEO altyapısı',
    ],
    optionalFeatures: [checkoutFeatures[3]],
    excludedFeatures: ['Çevrim içi ödeme ve sepet', 'Otomatik sipariş işleme', 'Müşteri hesapları'],
    benefit: 'Tam kapsamlı mağaza altyapısına ihtiyaç duymadan ürünlerinizi gösterir, satışın detaylarını müşterinizle WhatsApp üzerinden netleştirirsiniz.',
    comparison: 'commerce',
    faq: [
      ['Dijital katalog ile e-ticaret arasındaki fark nedir?', 'Katalog, ürün keşfini ve WhatsApp görüşmesini kolaylaştırır. E-ticarette müşteri sepet oluşturur, ödeme yapar ve siparişi sistem üzerinden iletir.'],
      ['Ürünleri ve fiyatları kendim güncelleyebilir miyim?', 'Evet. Ürün yönetim panelinden kategori, fiyat, açıklama ve görselleri değiştirebilirsiniz.'],
    ],
  },
  {
    slug: 'e-ticaret', category: 'E-Ticaret', title: 'E-Ticaret Çözümleri',
    shortDescription: 'Çevrim içi satışa başlayın. Ürünleri, stokları ve siparişleri tek panelden yönetin.',
    fullDescription: 'İşletmenize özel bir mağazada ürünlerinizi çevrim içi satışa sunun. Müşterileriniz sepet oluşturabilir, gönderim bilgilerini ekleyebilir ve güvenli ödeme sağlayıcısı üzerinden alışverişini tamamlayabilir.',
    startingPrice: 30000,
    targetAudiences: ['Perakende mağazaları', 'Yerel üreticiler', 'Çevrim içi satışa başlayan girişimciler'],
    includedFeatures: [
      'İşletmeye özel mobil uyumlu mağaza', ...productFeatures, ...checkoutFeatures,
      'Temel ürün varyantları', 'Adres yönetimi', 'Bir standart ödeme sağlayıcısı entegrasyonu',
      'Temel kargo ücreti ve gönderim ayarları', 'Sipariş bildirimleri', 'Teknik SEO altyapısı',
    ],
    optionalFeatures: [
      'Trendyol, Hepsiburada, Amazon ve diğer pazaryerleri', 'Otomatik kargo API entegrasyonu',
      'E-fatura ve e-arşiv entegrasyonu', 'Muhasebe ve ERP entegrasyonları', 'Gelişmiş stok senkronizasyonu',
      'Ek ödeme sağlayıcıları ve çoklu para birimi', 'Gelişmiş kampanyalar', 'Bayilik ve B2B',
      'Toplu ürün aktarımı', 'Gelişmiş satış raporları', 'Özel iş akışları',
    ],
    excludedFeatures: ['Tamamen sıfırdan geliştirilen özel e-ticaret yazılımı', 'Kart bilgilerinin mağaza tarafından saklanması'],
    scope: 'Başlangıç fiyatı, güvenilir hazır veya yeniden kullanılabilir bir ticaret altyapısı üzerine kurulan, kapsamı önceden belirlenmiş standart mağazalar için geçerlidir. Ödeme komisyonları, üçüncü taraf lisansları ve ek sunucu kaynakları proje bedelinden bağımsız değerlendirilebilir.',
    benefit: 'Sipariş, ürün ve stok takibi tek panelde olduğunda tekrarlayan işleri azaltabilir, satışın durumunu daha kolay izleyebilirsiniz.',
    relatedProject: 'Online Mağaza Deneyimi', comparison: 'commerce',
    faq: [
      ['Ödeme sistemi nasıl çalışır?', 'Müşteri ödemeyi seçilen ödeme sağlayıcısının güvenli akışında tamamlar. Mağaza siparişin ödeme sonucunu alır. Sağlayıcının komisyonu ve başvuru koşulları ayrı değerlendirilir.'],
      ['Pazaryeri ve e-fatura bağlantısı eklenebilir mi?', 'Evet. Kullanılan platformlar ve iş akışı netleştiğinde entegrasyonlar ayrıca tekliflendirilir.'],
    ],
  },
  {
    slug: 'randevu-uygulamalari', category: 'Randevu Sistemleri', title: 'İşletmeye Özel Randevu Uygulamaları',
    shortDescription: 'Müşterileriniz uygun saatleri görüp randevu oluşturabilsin. Takviminizi tek yerden yönetin.',
    fullDescription: 'Müşterilerinizin hizmet, tarih ve saat seçerek çevrim içi randevu oluşturabildiği bir sistem. Çalışma saatlerinize ve hizmet sürelerinize göre müsaitlik hesaplanır.',
    startingPrice: 25000,
    targetAudiences: ['Diş klinikleri', 'Diyetisyenler', 'Güzellik merkezleri', 'Kuaför ve berberler', 'Danışmanlar', 'Spor ve eğitim merkezleri'],
    includedFeatures: [
      'İşletmeye özel mobil randevu arayüzü', 'Hizmet ve süre yönetimi', 'Çalışma saatleri',
      'Tarih ve saat seçimi', 'Müsaitlik kontrolü ve çakışma önleme', 'Randevu oluşturma',
      'Yönetim paneli ve randevu listesi', 'Onay ve iptal yönetimi', 'Temel takvim görünümü', 'Temel bildirim altyapısı',
    ],
    optionalFeatures: [
      'Çoklu şube', 'Gelişmiş personel planlaması', 'Otomatik SMS ve WhatsApp bildirimleri',
      'Çevrim içi ödeme ve kapora', 'Google Calendar entegrasyonu', 'Paket ve abonelik yönetimi',
      'Müşteri sadakat sistemi', 'Gelişmiş raporlama',
    ],
    excludedFeatures: ['Tıbbi kayıt ve sağlık verisi yönetimi'],
    scope: 'Başlangıç fiyatı tek işletmeye yönelik, önceden belirlenmiş sınırlı proje kapsamı için geçerlidir.',
    benefit: 'Telefonla saat belirleme trafiğini azaltır ve ekibinizin güncel takvimi tek yerden takip etmesini sağlar.',
    relatedProject: 'Randevu Planlama Uygulaması',
    faq: [
      ['Randevu sistemi işletmeme özel geliştirilebilir mi?', 'Evet. Hizmet süreleri, çalışma saatleri ve onay akışı işletmenizin düzenine göre yapılandırılır.'],
      ['Birden fazla şube ve personelle kullanılabilir mi?', 'Şube ve gelişmiş personel planlaması, çalışma düzeninizi inceledikten sonra ek kapsam olarak tekliflendirilir.'],
    ],
  },
  {
    slug: 'ozel-yazilim', category: 'Özel Yazılım', title: 'Özel Yazılım ve Otomasyon Çözümleri',
    shortDescription: 'Tekrarlayan işleri otomatikleştirin, dağınık süreçleri işletmenize özel araçlarda birleştirin.',
    fullDescription: 'Manuel takip, dağınık veriler ve birbirine bağlanmayan sistemler için iş akışınıza uygun yazılım geliştiriyorum. Önce süreci inceliyor, ardından işinize ölçülebilir fayda sağlayacak kapsamı birlikte belirliyoruz.',
    startingPrice: null,
    targetAudiences: ['Operasyon ekipleri', 'Manuel süreçleri olan işletmeler', 'Mevcut yazılımını geliştirmek isteyen firmalar'],
    includedFeatures: [
      'İş süreçlerine özel yazılımlar', 'API geliştirme ve entegrasyon', 'Yönetim sistemleri',
      'İş süreçlerinin otomasyonu', 'Veri işleme ve raporlama', 'İşletme içi dijital araçlar',
      'Mevcut sistemleri geliştirme', 'Özel web uygulamaları',
    ],
    scope: 'Teklif, ihtiyaç analizi, teknik gereksinimler, veri kaynakları ve entegrasyon kapsamı belirlendikten sonra hazırlanır.',
    benefit: 'Ekibiniz aynı bilgileri tekrar tekrar girmek yerine, ortak verilerle ve işletmenize uygun bir iş akışıyla çalışabilir.',
    faq: [
      ['Mevcut yazılımımıza bağlanabilir misiniz?', 'Entegrasyon olanağı mevcut sistemin erişim izinlerine ve sunduğu bağlantılara bağlıdır. Bunları kapsam görüşmesinde inceleriz.'],
      ['Önce küçük bir kapsamla başlayabilir miyiz?', 'Evet. Öncelikli iş akışını belirleyip sonraki modülleri ayrı aşamalar olarak planlayabiliriz.'],
    ],
  },
];

export const servicePath = (slug: string) => `${routes.tr.services}/${slug}`;
const currency = new Intl.NumberFormat('tr-TR');
export const formatPrice = (price: number | null) => price === null ? 'Projeye özel' : `${currency.format(price)} TL`;
export const quoteURL = (title?: string) => `${whatsappURL}?text=${encodeURIComponent(
  title
    ? `Merhaba, web sitenizde yer alan ${title} hakkında bilgi ve işletmem için teklif almak istiyorum.`
    : 'Merhaba, işletmem için bir dijital proje planlıyorum. İhtiyaçlarımızı ve teklif sürecini görüşebilir miyiz?',
)}`;

export const pricingDescription = 'Her işletmenin ihtiyaçları ve hedefleri farklıdır. Belirtilen fiyatlar ilgili hizmetin başlangıç kapsamını ifade eder. Özellikler, tasarım gereksinimleri, özel modüller ve entegrasyon ihtiyaçlarına göre size özel teklif hazırlanır.';
export const pricingTerms = [
  'Ek özellikler ve projeye özel geliştirmeler ayrı fiyatlandırılır.',
  'Üçüncü taraf lisans ve hizmet ücretleri, alan adı, yenileme ve hosting koşulları teklifte açıkça belirtilir.',
  'Yıllık bakım, teknik destek, revizyon kapsamı ve teslimat koşulları proje başlamadan önce netleştirilir.',
];

export const processSteps = [
  ['Tanışma ve ihtiyaç analizi', 'İşletmenizin hedeflerini, mevcut durumunu ve ihtiyaçlarını değerlendiririz.'],
  ['Proje kapsamı ve teklif', 'Özellikleri, fiyatlandırmayı ve teslimat koşullarını belirleriz.'],
  ['Tasarım', 'İşletmenizin kimliğine uygun arayüzü ve kullanım akışını tasarlarız.'],
  ['Yazılım geliştirme', 'Onaylanan tasarımı geliştirir, gerekli sistemleri entegre ederim.'],
  ['Test ve yayın', 'Mobil uyumluluk, işlev, performans ve güvenlik kontrollerinden sonra projeyi yayınlarız.'],
  ['Teslimat ve destek', 'Kullanım bilgilerini paylaşır, kararlaştırılan destek koşullarını devreye alırız.'],
];

export const generalFAQs: FAQ[] = [
  ['Web sitesi fiyatları nasıl belirleniyor?', 'Başlangıç kapsamına ek olarak sayfa yapısı, içerik yönetimi ve entegrasyon ihtiyacına göre teklif hazırlanır.'],
  ['Alan adı ve hosting nasıl sağlanıyor?', 'Mevcut hesaplarınız veya yeni sağlayıcı seçenekleri üzerinden ilerleyebiliriz. Kurulum ve yenileme koşulları teklifte yer alır.'],
  ['Yıllık bakım ücreti var mı?', 'Bakım ve teknik destek, ihtiyaç ve kapsamınıza göre teklifte ayrı olarak belirtilir.'],
  ['Projeye sonradan özellik eklenebilir mi?', 'Evet. Yeni özellikleri mevcut yapıya etkileriyle birlikte değerlendirip ayrı kapsamlandırırız.'],
  ['Web sitemin tamamlanması ne kadar sürer?', 'Süre, sayfa ve özellik sayısına, içeriklerin hazırlığına ve onay sürecine bağlıdır. Teslim planını teklif aşamasında netleştiririz.'],
  ...services.flatMap((service) => service.faq),
];
