export const sectorSolutions = [
  {
    slug: 'dis-klinikleri',
    label: 'Diş Klinikleri',
    title: 'Kliniğinize özel profesyonel web sitesi çözümleri.',
    description: 'Hekim kadronuzu, tedavi alanlarına ilişkin bilgilendirmeleri ve ulaşım bilgilerini ziyaretçilerinizin kolayca bulabileceği bir sitede toplayın.',
    projectSlugs: ['dental-house'],
    features: [
      ['Hekim ve klinik tanıtımı', 'Hekim kadrosu, mesleki bilgiler ve klinik ortamını düzenli sayfalarda sunun.'],
      ['Bilgilendirme sayfaları', 'Hizmet alanlarını açıklayın. İçeriklerin kapsamını ve kullanım izinlerini yayından önce klinikle değerlendirin.'],
      ['Mobil iletişim ve ulaşım', 'Telefon, adres, çalışma saatleri ve harita bağlantısını kolay bulunur tutun.'],
      ['İçerik yönetimi', 'Yönetim panelli paketle kliniğinize ait bilgileri ve bilgilendirme yazılarını ekibiniz güncelleyebilir.'],
    ],
    quote: 'Merhaba, diş kliniklerine yönelik web sitesi çözümlerinizi inceledim. Kliniğimiz için kapsamı ve fiyat teklifini görüşmek istiyorum.',
    showAppointments: true,
  },
  {
    slug: 'organizasyon-isletmeleri',
    label: 'Organizasyon İşletmeleri',
    title: 'Organizasyonlarınızı dijital dünyada etkileyici bir şekilde sergileyin.',
    description: 'Mekânınızı, konseptlerinizi ve etkinlik albümlerinizi mobilde kolay gezilen bir sitede sunun. Ziyaretçiler ilgili organizasyon türünden bilgi veya teklif talebine geçebilsin.',
    projectSlugs: ['elit-cafe-events', 'velora'],
    features: [
      ['Organizasyon türleri', 'Kına, nişan, düğün ve kurumsal etkinlikler gibi hizmetlerinizi kendi sayfalarında anlatın.'],
      ['Mekân ve konsept sunumları', 'Salon, masa düzeni ve konseptleri görsel ağırlıklı bir akışta gösterin.'],
      ['Etkinlik fotoğraf albümleri', 'Yayın hakkı olan görsellerinizi albümler halinde düzenleyin. Yönetim panelli paketle içeriği güncelleyebilirsiniz.'],
      ['Mobil iletişim ve teklif', 'Ziyaretçiyi ilgili konseptten WhatsApp bağlantısına veya bilgi ve teklif talebi arayüzüne yönlendirin.'],
    ],
    quote: 'Merhaba, organizasyon işletmeleri için hazırladığınız örnek web sitelerini inceledim. İşletmemiz için benzer bir web sitesi hakkında görüşmek istiyorum.',
    showAppointments: false,
  },
];

export const solutionPath = (slug: string) => `/cozumler/${slug}`;
