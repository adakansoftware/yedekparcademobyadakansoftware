export function validateOrigin(value: string | undefined) {
  const url = new URL(value || 'http://localhost:3000')
  if (
    !url.hostname ||
    url.username ||
    url.password ||
    url.search ||
    url.hash ||
    url.origin !== url.href.replace(/\/$/, '') ||
    (url.protocol !== 'https:' &&
      !(url.protocol === 'http:' && ['localhost', '127.0.0.1'].includes(url.hostname)))
  )
    throw new Error('Geçersiz NEXT_PUBLIC_SITE_URL')
  return url.origin
}

const origin = validateOrigin(process.env.NEXT_PUBLIC_SITE_URL)
const verified = process.env.NEXT_PUBLIC_VERIFIED === 'true' && origin.startsWith('https://')

// Mevcut tanıtım bilgileri. Müşteri onayından sonra değiştirin.
export const site = {
  origin,
  verified,
  domain: new URL(origin).hostname,
  indexable:
    verified &&
    process.env.NEXT_PUBLIC_ENVIRONMENT === 'production' &&
    process.env.NEXT_PUBLIC_INDEXING === 'true',
  legalName: '',
  logo: '/icon.svg',
  whatsapp: '902120000000',
  description:
    'Binek ve hafif ticari araçlar için motor, fren, filtre, süspansiyon, elektrik ve daha fazlası. Adakan Yedek Parça: aracınız için doğru parça, uzman desteğiyle.',
  name: 'Adakan Yedek Parça',
  slogan: 'Aracınız İçin Doğru Parça.',
  phoneDisplay: '0212 000 00 00',
  phoneHref: 'tel:+902120000000',
  email: 'info@adakanyedekparca.com',
  addressLine1: 'Organize Sanayi Bölgesi, 12. Cadde No: 00',
  addressLine2: 'Ümraniye / İstanbul',
  closed: 'Pazar günü kapalıyız.',
  location: 'Organize Sanayi Bölgesi',
  hours: 'Pzt – Cmt: 08.00 – 19.00',
  hoursShort: 'Pzt – Cmt 08.00 – 19.00',
  instagramHref: 'https://www.instagram.com/',
  directionsHref:
    'https://www.google.com/maps/search/?api=1&query=Organize+Sanayi+B%C3%B6lgesi+%C3%9Cmraniye+%C4%B0stanbul',
}

export function whatsappLink(
  message = 'Merhaba, Adakan Yedek Parça üzerinden ulaşıyorum. Bir yedek parça hakkında bilgi almak istiyorum.',
) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
}
