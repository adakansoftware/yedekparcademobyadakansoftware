import { createRequire } from 'node:module'
const { products, mainNav } = createRequire(import.meta.url)('../lib/data.ts')

// Keep the original visual baseline separate from pages added after design approval.
export const originalRoutes = [
  ...mainNav.map(({ href }) => href.slice(1)),
  'urunler',
  ...products.map(({ slug }) => 'urunler/' + slug),
]
export const publicRoutes = [...originalRoutes, 'gizlilik']
