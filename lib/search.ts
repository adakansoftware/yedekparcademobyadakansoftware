import type { Listing } from './data'
import { modelLabel } from './vehicle'
import { brands, categories, getCategory } from './taxonomy'
import { whatsappLink, site } from './site'

export function normalize(text: string) {
  return text
    .toLocaleLowerCase('tr')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replaceAll('ı', 'i')
    .replace(/[^a-z0-9]/g, '')
}

const yearNow = new Date().getUTCFullYear()
export const vehicleYears = Array.from({ length: yearNow - 1979 }, (_, i) => String(yearNow - i))

export function catalogParams(input: URLSearchParams) {
  const params = new URLSearchParams()
  for (const key of ['arac', 'model', 'yil', 'parca', 'sira', 'sayfa']) {
    const value = input.get(key)?.trim()
    if (!value) continue
    if (key === 'sayfa' && !/^[1-9]\d{0,8}$/.test(value)) continue
    if (key === 'sira' && !['name', 'brand'].includes(value)) continue
    params.set(key, value)
  }
  for (const key of ['kategori', 'marka']) {
    for (const value of new Set(input.getAll(key).map(v => v.trim()).filter(Boolean))) {
      params.append(key, value)
    }
  }
  return params
}

export function filterCounts(search: (q: URLSearchParams) => Listing[], params: URLSearchParams) {
  const query = new URLSearchParams(params)
  query.delete('kategori')
  query.delete('marka')
  const selectedBrands = new Set(params.getAll('marka'))
  const selectedCategories = new Set(params.getAll('kategori'))
  const categoryCounts = new Map<string, number>()
  const brandCounts = new Map<string, number>()
  for (const { category, brand } of search(query)) {
    if (!selectedBrands.size || selectedBrands.has(brand))
      categoryCounts.set(category, (categoryCounts.get(category) ?? 0) + 1)
    if (!selectedCategories.size || selectedCategories.has(category))
      brandCounts.set(brand, (brandCounts.get(brand) ?? 0) + 1)
  }
  return { categoryCounts, brandCounts }
}

// The published catalog is static for the lifetime of the module.
export function createSearch<T extends Listing>(products: readonly T[]) {
  const searchIndex = products.map((product) => ({
    product,
    references: product.oem.map(normalize),
    fields: [
      product.name,
      product.brand,
      product.subcategory || '',
      getCategory(product.category)?.name || '',
      product.manufacturerRef || '',
    ].map(normalize),
  }))

  return function searchProducts(params: URLSearchParams): T[] {
    const categories = new Set(params.getAll('kategori'))
    const brands = new Set(params.getAll('marka'))
    const brand = params.get('arac'),
      model = params.get('model'),
      year = params.get('yil')
    const raw = params.get('parca')?.trim() || ''
    const terms = raw.slice(0, 120).split(/\s+/).map(normalize).filter(Boolean)
    if (raw.length > 120 || (raw && !terms.length) || (year && !/^\d{4}$/.test(year))) return []
    const reference = terms.join('')
    const matches: T[] = []
    for (const { product: p, references, fields } of searchIndex) {
      if ((categories.size && !categories.has(p.category)) || (brands.size && !brands.has(p.brand)))
        continue
      if (
        (brand || model || year) &&
        !p.fits.some(
          (f) =>
            (!brand || brand === f.brand) &&
            (!model || model === modelLabel(f)) &&
            (!year ||
              (f.from !== undefined && f.to !== undefined && f.from <= +year && +year <= f.to)),
        )
      )
        continue
      const remaining = terms.filter((term) => !fields.some((v) => v.includes(term)))
      const oem = remaining.join('')
      if (!oem || references.some((code) => code.includes(reference) || code.includes(oem))) {
        matches.push(p)
      }
    }
    return matches
  }
}
export function productLink(p: Listing) {
  return whatsappLink(`Merhaba, aşağıdaki ürün hakkında bilgi almak istiyorum.

Ürün: ${p.name}
Marka: ${p.brand}
OEM Kodu: ${p.oem.join(', ')}
Ürün Linki: ${site.origin}/urunler/${p.slug}`)
}
export function vehicleLink(params: URLSearchParams) {
  const selectedBrands = brands.filter(b => params.has('marka', b.name)).map(b => b.name)
  const selectedCategories = categories.filter(c => params.has('kategori', c.slug)).map(c => c.name)
  const details = [
    selectedBrands.length ? 'Ürün Markası: ' + selectedBrands.join(', ') : '',
    selectedCategories.length ? 'Kategori: ' + selectedCategories.join(', ') : '',
  ].filter(Boolean)
  const hasVehicleQuery = ['arac', 'model', 'yil', 'parca'].some(key => params.get(key))
  if (!hasVehicleQuery) {
    return details.length
      ? whatsappLink('Merhaba, aşağıdaki filtrelere uygun yedek parça arıyorum.\n\n' + details.join('\n'))
      : whatsappLink()
  }
  const field = (key: string) => {
    // Bound allocation before counting Unicode code points, including surrogate pairs.
    const value = params.get(key)?.slice(0, 240) || '-'
    return Array.from(value).slice(0, 120).join('').replace(/[\r\n]/g, ' ')
  }
  return whatsappLink(`Merhaba, aracım için uygun yedek parça arıyorum.

Araç Markası: ${field('arac')}
Model: ${field('model')}
Model Yılı: ${field('yil')}
Aradığım Parça: ${field('parca')}${details.length ? '\n' + details.join('\n') : ''}`)
}
