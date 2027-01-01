import 'server-only'
import { z } from 'zod'
import { brands, categories } from './taxonomy'
import type { Fit } from './vehicle'

const text = z.string().trim().min(1)
const image = text.regex(/^\/images\/[a-zA-Z0-9_-]+\.(webp|avif|png|jpe?g)$/)
const vehicle = { brand: text, model: text, engine: text.optional() }
const year = z.int().min(1886).max(9999)
const fit: z.ZodType<Fit> = z.union([
  z.strictObject({ ...vehicle, from: year, to: year }).refine(f => f.from <= f.to),
  z.strictObject(vehicle),
])
const entry = z.strictObject({
  id: text,
  order: z.int().nonnegative(),
  published: z.boolean(),
  fits: z.array(fit),
  manufacturerRef: text.optional(),
  subcategory: text.optional(),
  related: z.array(text).optional(),
  seo: z.strictObject({ title: text, description: text }).optional(),
  slug: text.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  name: text,
  brand: text.refine(value => brands.some(b => b.name === value)),
  category: text.refine(value => categories.some(c => c.slug === value)),
  oem: z.array(text).min(1),
  summary: text,
  notes: z.array(text).optional(),
  specs: z.array(z.strictObject({ label: text, value: text })),
  image,
  gallery: z.array(z.strictObject({ src: image, alt: text })).min(1),
  featured: z.boolean().optional(),
  tag: text.optional(),
})

export type CatalogEntry = z.infer<typeof entry>
export const catalogSchema = z.array(entry).superRefine((items, ctx) => {
  const ids = new Set(items.map(item => item.id))
  const published = new Set(items.filter(item => item.published).map(item => item.id))
  for (const key of ['id', 'slug'] as const) {
    if (new Set(items.map(item => item[key])).size !== items.length)
      ctx.addIssue({ code: 'custom', message: 'Yinelenen ürün alanı ' + key })
  }
  items.forEach((item, index) => {
    const targets = item.published ? published : ids
    if (item.related?.some(id => id === item.id || !targets.has(id)))
      ctx.addIssue({ code: 'custom', path: [index, 'related'], message: 'Geçersiz ilişkili ürün' })
  })
})
