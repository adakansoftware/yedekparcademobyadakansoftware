import { products, getCategory, type Product } from './data'
import { whatsappLink, site } from './site'

export function normalize(text: string) {
  return text
    .toLocaleLowerCase('tr')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replaceAll('ı', 'i')
    .replace(/[^a-z0-9]/g, '')
}

const fits = products.flatMap((p) => p.fits)
const unique = (values: string[]) => [...new Set(values)].sort((a, b) => a.localeCompare(b, 'tr'))
export const vehicleBrands = unique(fits.map((f) => f.brand))
export const modelsFor = (brand: string) =>
  unique(fits.filter((f) => f.brand === brand).map((f) => f.model))
const yearNow = new Date().getUTCFullYear()
export const vehicleYears = Array.from({ length: yearNow - 1979 }, (_, i) => String(yearNow - i))

export function searchProducts(params: URLSearchParams) {
  const categories = params.getAll('kategori'),
    brands = params.getAll('marka')
  const brand = params.get('arac'),
    model = params.get('model'),
    year = params.get('yil')
  const raw = params.get('parca')?.trim() || ''
  const terms = raw.slice(0, 120).split(/\s+/).map(normalize).filter(Boolean)
  if (raw.length > 120 || (raw && !terms.length) || (year && !/^\d{4}$/.test(year))) return []
  return products.filter((p) => {
    if (
      (categories.length && !categories.includes(p.category)) ||
      (brands.length && !brands.includes(p.brand))
    )
      return false
    if (
      (brand || model || year) &&
      !p.fits.some(
        (f) =>
          (!brand || brand === f.brand) &&
          (!model || model === f.model) &&
          (!year ||
            (f.from !== undefined && f.to !== undefined && f.from <= +year && +year <= f.to)),
      )
    )
      return false
    const fields = [
      p.name,
      p.brand,
      p.subcategory || '',
      getCategory(p.category)?.name || '',
      p.manufacturerRef || '',
    ].map(normalize)
    return (
      !terms.length ||
      p.oem.some((code) => normalize(code).includes(terms.join(''))) ||
      terms.every((term) => fields.some((v) => v.includes(term)))
    )
  })
}
export function productLink(p: Product) {
  return whatsappLink(`Merhaba, aşağıdaki ürün hakkında bilgi almak istiyorum.

Ürün: ${p.name}
Marka: ${p.brand}
OEM Kodu: ${p.oem.join(', ')}
Ürün Linki: ${site.origin}/urunler/${p.slug}`)
}
export function vehicleLink(params: URLSearchParams) {
  const field = (key: string) =>
    params
      .get(key)
      ?.slice(0, 120)
      .replace(/[\r\n]/g, ' ') || '-'
  return whatsappLink(`Merhaba, aracım için uygun yedek parça arıyorum.

Araç Markası: ${field('arac')}
Model: ${field('model')}
Model Yılı: ${field('yil')}
Aradığım Parça: ${field('parca')}`)
}
