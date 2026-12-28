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
