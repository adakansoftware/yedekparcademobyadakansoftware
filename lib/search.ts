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

export function vehicleYears(year: number) {
  return Array.from({ length: year - 1979 }, (_, i) => String(year - i))
}

const filterKey = (value: string) => value.trim().toLocaleLowerCase('tr').replaceAll('ı', 'i')
const options = {
  kategori: new Map(categories.map(c => [filterKey(c.slug), c.slug])),
  marka: new Map(brands.map(b => [filterKey(b.name), b.name])),
}
export function catalogParams(input: URLSearchParams) {
  const params = new URLSearchParams()
  for (const key of ['arac', 'model', 'yil', 'parca', 'sira', 'sayfa']) {
    const value = input.get(key)?.trim()
    if (!value) continue
    if (key === 'sayfa' && !/^[1-9]\d{0,8}$/.test(value)) continue
    if (key === 'sira' && !['name', 'brand'].includes(value)) continue
    params.set(key, value)
  }
  for (const key of ['kategori', 'marka'] as const) {
    const raw = input.getAll(key).map(filterKey).filter(Boolean)
    const valid = new Set(raw.map(value => options[key].get(value)).filter(Boolean))
    for (const value of valid) if (value) params.append(key, value)
    // An entirely unknown selection must not broaden the search to all products.
    if (raw.length && !valid.size) params.set(key, raw[0])
  }
  return params
}

export function trackingParams(input: URLSearchParams) {
  const result = new URLSearchParams()
  for (const [key, value] of input) {
    if (/^utm_[a-z0-9_]+$/i.test(key)) result.append(key, value)
  }
  return result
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
    fits: product.fits.map(f => ({ ...f, brand: filterKey(f.brand), model: filterKey(modelLabel(f)) })),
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
    const brand = filterKey(params.get('arac') || ''),
      model = filterKey(params.get('model') || ''),
      year = params.get('yil')
    const raw = params.get('parca')?.trim() || ''
    const terms = raw.slice(0, 120).split(/\s+/).map(normalize).filter(Boolean)
    if (raw.length > 120 || (raw && !terms.length) || (year && !/^\d{4}$/.test(year))) return []
    const reference = terms.join('')
    const matches: T[] = []
    for (const { product: p, references, fields, fits } of searchIndex) {
      if ((categories.size && !categories.has(p.category)) || (brands.size && !brands.has(p.brand)))
        continue
      if (
        (brand || model || year) &&
        !fits.some(
          (f) =>
            (!brand || brand === f.brand) &&
            (!model || model === f.model) &&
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
