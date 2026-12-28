export { site, whatsappLink } from './site'
export const mainNav = [
  { label: 'Ana Sayfa', href: '/' },
  { label: 'Hakkımızda', href: '/hakkimizda' },
  { label: 'Ürün Grupları', href: '/urun-gruplari' },
  { label: 'Markalar', href: '/markalar' },
  { label: 'İletişim', href: '/iletisim' },
]

export type Category = {
  slug: string
  no: string
  name: string
  short: string
  description: string
  image: string
}

export const categories: Category[] = [
  {
    slug: 'motor-parcalari',
    no: '01',
    name: 'Motor Parçaları',
    short: 'Piston, triger, su pompası',
    description:
      'Piston, segman, triger seti, devir daim pompası ve motor iç aksamına ait bileşenler.',
    image: '/images/kategori-motor-parcalari.webp',
  },
  {
    slug: 'fren-sistemleri',
    no: '02',
    name: 'Fren Sistemleri',
    short: 'Disk, balata, kaliper',
    description: 'Fren diski, balata, kaliper, hidrolik aksam ve sensör grupları.',
    image: '/images/kategori-fren-sistemleri.webp',
  },
  {
    slug: 'filtre-grubu',
    no: '03',
    name: 'Filtre Grubu',
    short: 'Yağ, hava, yakıt, polen',
    description: 'Yağ, hava, yakıt ve polen filtreleri; bakım için tüm filtre çeşitleri.',
    image: '/images/kategori-filtre-grubu.webp',
  },
  {
    slug: 'suspansiyon-direksiyon',
    no: '04',
    name: 'Süspansiyon ve Direksiyon',
    short: 'Amortisör, rot, salıncak',
    description: 'Amortisör, salıncak, rot başı, rotil ve direksiyon aksamı bileşenleri.',
    image: '/images/kategori-suspansiyon.webp',
  },
  {
    slug: 'elektrik-aydinlatma',
    no: '05',
    name: 'Elektrik ve Aydınlatma',
    short: 'Far, ampul, buji',
    description: 'Far üniteleri, ampuller, ateşleme bujileri, alternatör ve sensörler.',
    image: '/images/kategori-elektrik-aydinlatma.webp',
  },
  {
    slug: 'debriyaj-sanziman',
    no: '06',
    name: 'Debriyaj ve Şanzıman',
    short: 'Debriyaj seti, rulman',
    description: 'Debriyaj seti, baskı balata, rulman ve şanzıman bileşenleri.',
    image: '/images/kategori-debriyaj-sanziman.webp',
  },
  {
    slug: 'yag-bakim',
    no: '07',
    name: 'Yağ ve Bakım Ürünleri',
    short: 'Motor yağı, antifriz',
    description: 'Motor yağları, antifriz, fren hidroliği ve periyodik bakım ürünleri.',
    image: '/images/kategori-yag-bakim.webp',
  },
  {
    slug: 'kaporta-aksesuar',
    no: '08',
    name: 'Kaporta ve Aksesuar',
    short: 'Panel, ayna, silecek',
    description: 'Kaporta paneli, ayna, ızgara, silecek ve dış aksesuar parçaları.',
    image: '/images/kategori-kaporta-aksesuar.webp',
  },
]

export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug)
}

export type Brand = {
  name: string
  color: string
  description: string
  logoClass: string
  logoText: string
}

export const brands: Brand[] = [
  {
    name: 'Bosch',
    color: '#ff4247',
    description: 'Elektrikli sistemler, fren balataları, bujiler ve silecek teknolojileri.',
    logoClass: 'font-sans text-[1.45em] font-black uppercase tracking-[-0.05em]',
    logoText: 'BOSCH',
  },
  {
    name: 'Brembo',
    color: '#ff5a5f',
    description: 'Yüksek performanslı fren diskleri, kaliperler ve fren sistemleri.',
    logoClass: 'font-display text-[1.9em] font-black italic lowercase tracking-[-0.04em]',
    logoText: 'brembo',
  },
  {
    name: 'Mann-Filter',
    color: '#ffcd38',
    description: 'Yağ, hava, yakıt ve kabin filtrelerinde geniş ürün ailesi.',
    logoClass: 'font-sans text-[1.12em] font-extrabold uppercase tracking-[0.01em]',
    logoText: 'MANN-FILTER',
  },
  {
    name: 'Mahle',
    color: '#ff484d',
    description: 'Motor parçaları, filtreleme ve termal yönetim bileşenleri.',
    logoClass: 'font-sans text-[1.3em] font-semibold uppercase tracking-[0.2em]',
    logoText: 'MAHLE',
  },
  {
    name: 'SKF',
    color: '#5b95ff',
    description: 'Rulmanlar, tekerlek göbekleri ve döner aksam çözümleri.',
    logoClass: 'font-sans text-[1.65em] font-black uppercase tracking-[-0.05em]',
    logoText: 'SKF',
  },
  {
    name: 'NGK',
    color: '#58a6ff',
    description: 'Ateşleme bujileri ve ateşleme sistemi ürünleri.',
    logoClass: 'font-display text-[1.8em] font-extrabold uppercase tracking-[0.04em]',
    logoText: 'NGK',
  },
  {
    name: 'Valeo',
    color: '#45d68a',
    description: 'Aydınlatma, silecek, debriyaj ve iklimlendirme sistemleri.',
    logoClass: 'font-sans text-[1.18em] font-light uppercase tracking-[0.3em]',
    logoText: 'VALEO',
  },
  {
    name: 'Sachs',
    color: '#69b8ff',
    description: 'Amortisör, debriyaj ve şanzıman bileşenleri.',
    logoClass: 'font-display text-[1.65em] font-extrabold italic uppercase tracking-[0]',
    logoText: 'SACHS',
  },
]

export type Fit = { brand: string; model: string; from?: number; to?: number }
export type Product = {
  id: string
  order: number
  published: boolean
  fits: Fit[]
  manufacturerRef?: string
  subcategory?: string
  related?: string[]
  seo?: { title: string; description: string }
  slug: string
  name: string
  brand: string
  category: string
  oem: string[]
  summary: string
  compatibility: string[]
  specs: { label: string; value: string }[]
  image: string
  gallery: { src: string; alt: string }[]
  featured?: boolean
  tag?: string
}

type CatalogEntry = Omit<Product, 'compatibility'> & { notes?: string[] }
const catalog: CatalogEntry[] = [
  {
    id: 'AD-1',
    order: 1,
    published: true,
    fits: [
      { brand: 'Volkswagen', model: 'Golf VII', from: 2012, to: 2020 },
      { brand: 'Audi', model: 'A3 8V', from: 2012, to: 2020 },
      { brand: 'Seat', model: 'Leon Mk3', from: 2012, to: 2020 },
      { brand: 'Škoda', model: 'Octavia Mk3', from: 2013, to: 2020 },
    ],
    slug: 'bosch-on-fren-balatasi',
    name: 'Bosch Ön Fren Balatası',
    brand: 'Bosch',
    category: 'fren-sistemleri',
    oem: ['0 986 494 204', '0 986 494 205'],
    summary:
      'Ön aks için seramik karışımlı fren balata seti. Sessiz frenleme ve dengeli aşınma için geliştirilmiş formül.',
    specs: [
      { label: 'Malzeme', value: 'Seramik karışım' },
      { label: 'Konum', value: 'Ön aks' },
      { label: 'Set içeriği', value: '4 balata' },
      { label: 'Aşınma sensörü', value: 'Uyumlu' },
    ],
    image: '/images/urun-bosch-fren-balatasi.webp',
    gallery: [
      { src: '/images/urun-bosch-fren-balatasi.webp', alt: 'Bosch ön fren balata seti' },
      { src: '/images/kategori-fren-sistemleri.webp', alt: 'Fren sistemi ürün grubu' },
    ],
    featured: true,
  },
  {
    id: 'AD-2',
    order: 2,
    published: true,
    fits: [
      { brand: 'Volkswagen', model: 'Golf VII 1.6 TDI' },
      { brand: 'Audi', model: 'A3 8V 1.6 TDI' },
      { brand: 'Seat', model: 'Leon Mk3 1.6 TDI' },
      { brand: 'Škoda', model: 'Octavia Mk3 1.6 TDI' },
    ],
    slug: 'mann-yag-filtresi',
    name: 'Mann Yağ Filtresi',
    brand: 'Mann-Filter',
    category: 'filtre-grubu',
    oem: ['W 712/95', 'HU 6013 x'],
    summary:
      'Motor yağının temizliğini koruyan, yüksek filtrasyon kapasiteli vidalı tip yağ filtresi.',
    specs: [
      { label: 'Tip', value: 'Vidalı (spin-on)' },
      { label: 'Bağlantı', value: '3/4"–16 UNF' },
      { label: 'By-pass valfi', value: 'Var' },
      { label: 'Conta', value: 'Kutu içinde' },
    ],
    image: '/images/urun-mann-yag-filtresi.webp',
    gallery: [
      { src: '/images/urun-mann-yag-filtresi.webp', alt: 'Mann yağ filtresi' },
      { src: '/images/kategori-filtre-grubu.webp', alt: 'Filtre grubu ürünleri' },
    ],
    featured: true,
  },
  {
    id: 'AD-3',
    order: 3,
    published: true,
    fits: [
      { brand: 'BMW', model: '3 Serisi (F30)' },
      { brand: 'BMW', model: '1 Serisi (F20)' },
      { brand: 'BMW', model: '4 Serisi (F32)' },
      { brand: 'BMW', model: '2 Serisi (F22)' },
    ],
    slug: 'brembo-fren-diski',
    name: 'Brembo Fren Diski',
    brand: 'Brembo',
    category: 'fren-sistemleri',
    oem: ['09.A417.11', '09.A417.13'],
    summary: 'Delikli ve kanallı yüzey yapısıyla ısıyı hızlı atan, havalandırmalı ön fren diski.',
    specs: [
      { label: 'Çap', value: '330 mm' },
      { label: 'Kalınlık', value: '24 mm' },
      { label: 'Tip', value: 'Havalandırmalı / delikli' },
      { label: 'Kaplama', value: 'Anti-korozyon' },
    ],
    image: '/images/urun-brembo-fren-diski.webp',
    gallery: [
      { src: '/images/urun-brembo-fren-diski.webp', alt: 'Brembo delikli fren diski' },
      { src: '/images/urun-brembo-detay-1.webp', alt: 'Fren diski yüzey detayı' },
      { src: '/images/urun-brembo-detay-2.webp', alt: 'Fren diski havalandırma kanalları' },
      { src: '/images/kategori-fren-sistemleri.webp', alt: 'Fren sistemleri ürün grubu' },
    ],
    featured: true,
    tag: 'Öne Çıkan',
  },
  {
    id: 'AD-4',
    order: 4,
    published: true,
    fits: [
      { brand: 'Renault', model: 'Clio IV 0.9 TCe' },
      { brand: 'Dacia', model: 'Duster 1.2 TCe' },
      { brand: 'Nissan', model: 'Qashqai 1.2 DIG-T' },
      { brand: 'Renault', model: 'Captur 0.9 TCe' },
    ],
    slug: 'ngk-atesleme-bujisi',
    name: 'NGK Ateşleme Bujisi',
    brand: 'NGK',
    category: 'elektrik-aydinlatma',
    oem: ['ILKAR7B11', '91215'],
    summary:
      'İridyum elektrotlu, uzun ömürlü ateşleme bujisi. Dengeli kıvılcım ve verimli yanma için tasarlandı.',
    specs: [
      { label: 'Elektrot', value: 'İridyum' },
      { label: 'Tırnak aralığı', value: '1,1 mm' },
      { label: 'Anahtar ölçüsü', value: '14 mm' },
      { label: 'Adet', value: '1 adet' },
    ],
    image: '/images/urun-ngk-atesleme-bujisi.webp',
    gallery: [
      { src: '/images/urun-ngk-atesleme-bujisi.webp', alt: 'NGK iridyum ateşleme bujisi' },
      { src: '/images/kategori-elektrik-aydinlatma.webp', alt: 'Elektrik ve aydınlatma grubu' },
    ],
    featured: true,
  },
  {
    id: 'AD-5',
    order: 5,
    published: true,
    fits: [
      { brand: 'Ford', model: 'Focus III', from: 2011, to: 2018 },
      { brand: 'Ford', model: 'C-Max II', from: 2010, to: 2019 },
      { brand: 'Ford', model: 'Kuga II', from: 2012, to: 2019 },
      { brand: 'Volvo', model: 'V40', from: 2012, to: 2019 },
    ],
    slug: 'sachs-amortisor',
    name: 'Sachs Amortisör',
    brand: 'Sachs',
    category: 'suspansiyon-direksiyon',
    oem: ['315 867', '315 868'],
    summary:
      'Ön aks için gazlı monötüp amortisör. Yol tutuşu ve sürüş konforunu birlikte gözeten sönümleme.',
    specs: [
      { label: 'Tip', value: 'Gazlı monötüp' },
      { label: 'Konum', value: 'Ön aks' },
      { label: 'Montaj', value: 'Sabit yatak' },
      { label: 'Adet', value: '1 adet' },
    ],
    image: '/images/urun-sachs-amortisor.webp',
    gallery: [
      { src: '/images/urun-sachs-amortisor.webp', alt: 'Sachs ön amortisör' },
      { src: '/images/kategori-suspansiyon.webp', alt: 'Süspansiyon ve direksiyon grubu' },
    ],
    featured: true,
  },
  {
    id: 'AD-6',
    order: 6,
    published: true,
    fits: [
      { brand: 'Volkswagen', model: 'Passat B7' },
      { brand: 'Audi', model: 'A4 B8' },
      { brand: 'Škoda', model: 'Superb II' },
      { brand: 'Volkswagen', model: 'Tiguan (5N)' },
    ],
    slug: 'skf-rulman-seti',
    name: 'SKF Rulman Seti',
    brand: 'SKF',
    category: 'debriyaj-sanziman',
    oem: ['VKBA 3655', 'VKBA 3656'],
    summary:
      'Ön teker için rulman, göbek ve contadan oluşan komple set. ABS sensörüyle uyumlu yapı.',
    specs: [
      { label: 'Konum', value: 'Ön teker' },
      { label: 'İçerik', value: 'Rulman + göbek + conta' },
      { label: 'ABS', value: 'Uyumlu' },
      { label: 'Adet', value: '1 takım' },
    ],
    image: '/images/urun-skf-rulman-seti.webp',
    gallery: [
      { src: '/images/urun-skf-rulman-seti.webp', alt: 'SKF tekerlek rulman seti' },
      { src: '/images/kategori-debriyaj-sanziman.webp', alt: 'Debriyaj ve şanzıman grubu' },
    ],
    featured: true,
  },
  {
    id: 'AD-7',
    order: 7,
    published: true,
    fits: [
      { brand: 'Mercedes-Benz', model: 'C 180 (W204)' },
      { brand: 'Mercedes-Benz', model: 'E 200 (W212)' },
      { brand: 'Mercedes-Benz', model: 'C 200 (W205)' },
    ],
    slug: 'mahle-hava-filtresi',
    name: 'Mahle Hava Filtresi',
    brand: 'Mahle',
    category: 'filtre-grubu',
    oem: ['LX 1847', 'LX 1847/1'],
    summary: 'Motora giren havayı toz ve partiküllerden arındıran panel tip hava filtresi.',
    specs: [
      { label: 'Tip', value: 'Panel filtre' },
      { label: 'Filtre ortamı', value: 'Selüloz' },
      { label: 'Çerçeve', value: 'Köpük kaplı' },
      { label: 'Bakım aralığı', value: '15.000 km' },
    ],
    image: '/images/urun-mahle-hava-filtresi.webp',
    gallery: [
      { src: '/images/urun-mahle-hava-filtresi.webp', alt: 'Mahle panel hava filtresi' },
      { src: '/images/kategori-filtre-grubu.webp', alt: 'Filtre grubu ürünleri' },
    ],
  },
  {
    id: 'AD-8',
    order: 8,
    published: true,
    fits: [
      { brand: 'Volkswagen', model: 'Passat B7 2.0 TDI' },
      { brand: 'Volkswagen', model: 'Golf VII 2.0 TDI' },
      { brand: 'Audi', model: 'A4 B8 2.0 TDI' },
      { brand: 'Škoda', model: 'Superb II 2.0 TDI' },
    ],
    slug: 'mahle-piston-seti',
    name: 'Mahle Piston Seti',
    brand: 'Mahle',
    category: 'motor-parcalari',
    oem: ['002 56 00', '002 57 00'],
    summary:
      'Yüksek sıcaklığa dayanıklı alüminyum alaşımdan üretilmiş, segmanları takılı piston seti.',
    specs: [
      { label: 'Malzeme', value: 'Dövme alüminyum alaşım' },
      { label: 'Çap', value: '82,5 mm' },
      { label: 'Segman', value: 'Sete dahil' },
      { label: 'Adet', value: '1 adet' },
    ],
    image: '/images/urun-mahle-piston-seti.webp',
    gallery: [
      { src: '/images/urun-mahle-piston-seti.webp', alt: 'Mahle motor pistonu ve segmanları' },
      { src: '/images/kategori-motor-parcalari.webp', alt: 'Motor parçaları ürün grubu' },
    ],
  },
  {
    id: 'AD-9',
    order: 9,
    published: true,
    fits: [],
    slug: 'bosch-fren-hidroligi',
    name: 'Bosch Fren Hidroliği',
    brand: 'Bosch',
    category: 'yag-bakim',
    oem: ['DOT 4', '1 987 479 104'],
    summary:
      'DOT 4 standardında, yüksek kaynama noktalı fren hidroliği. ABS ve ESP sistemleriyle uyumlu.',
    notes: ['DOT 4 uyumlu tüm hidrolik fren sistemleri'],
    specs: [
      { label: 'Standart', value: 'DOT 4' },
      { label: 'Hacim', value: '1 L' },
      { label: 'Kaynama noktası', value: '265 °C' },
      { label: 'Ambalaj', value: '1 adet' },
    ],
    image: '/images/urun-bosch-fren-hidroligi.webp',
    gallery: [
      { src: '/images/urun-bosch-fren-hidroligi.webp', alt: 'Bosch DOT 4 fren hidroliği şişesi' },
      { src: '/images/kategori-yag-bakim.webp', alt: 'Yağ ve bakım ürünleri grubu' },
    ],
  },
  {
    id: 'AD-10',
    order: 10,
    published: true,
    fits: [
      { brand: 'Ford', model: 'Focus III' },
      { brand: 'Ford', model: 'Fiesta VI' },
      { brand: 'Ford', model: 'Kuga II' },
      { brand: 'Ford', model: 'B-Max' },
    ],
    slug: 'valeo-silecek-seti',
    name: 'Valeo Silecek Seti',
    brand: 'Valeo',
    category: 'kaporta-aksesuar',
    oem: ['575659', '574311'],
    summary: 'Düz kement yapılı, sessiz ve iz bırakmayan ön silecek seti. Kauda bağlantıya uygun.',
    specs: [
      { label: 'Tip', value: 'Düz kement (flat)' },
      { label: 'Uzunluk', value: '650 / 450 mm' },
      { label: 'Bağlantı', value: 'Pinch tab' },
      { label: 'Adet', value: '2 adet' },
    ],
    image: '/images/urun-valeo-silecek-seti.webp',
    gallery: [
      { src: '/images/urun-valeo-silecek-seti.webp', alt: 'Valeo ön silecek seti' },
      { src: '/images/kategori-kaporta-aksesuar.webp', alt: 'Kaporta ve aksesuar grubu' },
    ],
  },
  {
    id: 'AD-11',
    order: 11,
    published: true,
    fits: [],
    slug: 'valeo-far-ampulu',
    name: 'Valeo Far Ampulü',
    brand: 'Valeo',
    category: 'elektrik-aydinlatma',
    oem: ['H7 12V 55W', '64150'],
    summary:
      'H7 duy tipi halogen far ampulü. Standart renk sıcaklığında güçlü ve homojen ışık dağılımı.',
    notes: ['H7 duy tipine uygun tüm araç modelleri'],
    specs: [
      { label: 'Tip', value: 'H7' },
      { label: 'Güç', value: '55 W' },
      { label: 'Gerilim', value: '12 V' },
      { label: 'Adet', value: '2 adet' },
    ],
    image: '/images/urun-valeo-far-ampulu.webp',
    gallery: [
      { src: '/images/urun-valeo-far-ampulu.webp', alt: 'Valeo H7 far ampulü çifti' },
      { src: '/images/kategori-elektrik-aydinlatma.webp', alt: 'Elektrik ve aydınlatma grubu' },
    ],
  },
  {
    id: 'AD-12',
    order: 12,
    published: true,
    fits: [
      { brand: 'Volkswagen', model: 'Golf VI 1.6 TDI' },
      { brand: 'Audi', model: 'A3 8P 1.6 TDI' },
      { brand: 'Škoda', model: 'Yeti 1.6 TDI' },
      { brand: 'Volkswagen', model: 'Jetta VI 1.6 TDI' },
    ],
    slug: 'sachs-debriyaj-seti',
    name: 'Sachs Debriyaj Seti',
    brand: 'Sachs',
    category: 'debriyaj-sanziman',
    oem: ['3000 951 023', '1878 077'],
    summary:
      'Disk, baskı ve debriyaj rulmanından oluşan komple set. Yumuşak pedal hissi ve net kavrama.',
    specs: [
      { label: 'Çap', value: '228 mm' },
      { label: 'İçerik', value: 'Disk + baskı + rulman' },
      { label: 'Diş sayısı', value: '23' },
      { label: 'Adet', value: '1 set' },
    ],
    image: '/images/urun-sachs-debriyaj-seti.webp',
    gallery: [
      { src: '/images/urun-sachs-debriyaj-seti.webp', alt: 'Sachs debriyaj seti' },
      { src: '/images/kategori-debriyaj-sanziman.webp', alt: 'Debriyaj ve şanzıman grubu' },
    ],
  },
]

export const products: Product[] = catalog
  .filter((p) => p.published)
  .sort((a, b) => a.order - b.order)
  .map(({ notes, ...p }) => ({
    ...p,
    compatibility: [
      ...p.fits.map(
        (f) => f.brand + ' ' + f.model + (f.from && f.to ? ' (' + f.from + '–' + f.to + ')' : ''),
      ),
      ...(notes || []),
    ],
  }))
export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug)
}

export const featuredProducts = products.filter((product) => product.featured)
