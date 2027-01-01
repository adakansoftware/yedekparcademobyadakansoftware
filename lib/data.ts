import 'server-only'
import { catalog } from './catalog'
import { catalogSchema, type CatalogEntry } from './catalog-schema'
import { modelLabel } from './vehicle'
export * from './taxonomy'
export type { Fit } from './vehicle'
export type Product = Omit<CatalogEntry, 'notes'> & { compatibility: string[] }

export const products: Product[] = catalogSchema.parse(catalog)
  .filter((p) => p.published)
  .sort((a, b) => a.order - b.order)
  .map(({ notes, ...p }) => ({
    ...p,
    compatibility: [
      ...p.fits.map(
          (f) => f.brand + ' ' + modelLabel(f) + (f.from && f.to ? ' (' + f.from + '–' + f.to + ')' : ''),
      ),
      ...(notes || []),
    ],
  }))
export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug)
}

export const featuredProducts = products.filter((product) => product.featured)

export type Listing = Pick<
  Product,
  | 'slug'
  | 'name'
  | 'brand'
  | 'category'
  | 'subcategory'
  | 'manufacturerRef'
  | 'oem'
  | 'fits'
  | 'compatibility'
  | 'image'
  | 'featured'
  | 'tag'
>
export const listings: Listing[] = products.map(
  ({
    slug,
    name,
    brand,
    category,
    subcategory,
    manufacturerRef,
    oem,
    fits,
    compatibility,
    image,
    featured,
    tag,
  }) => ({
    slug,
    name,
    brand,
    category,
    subcategory,
    manufacturerRef,
    oem,
    fits,
    compatibility,
    image,
    featured,
    tag,
  }),
)

const fits = products.flatMap((p) => p.fits)
const unique = (values: string[]) => [...new Set(values)].sort((a, b) => a.localeCompare(b, 'tr'))
export const vehicleOptions = unique(fits.map((f) => f.brand)).map((brand) => ({
  brand,
  models: unique(fits.filter((f) => f.brand === brand).map(modelLabel)),
}))
