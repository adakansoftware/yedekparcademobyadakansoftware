import { site } from '@/lib/site'
import { products, mainNav } from '@/lib/data'
export default function sitemap() {
  return site.indexable
    ? [
        ...new Set([
          ...mainNav.map((n) => n.href),
          '/urunler',
          ...products.map((p) => '/urunler/' + p.slug),
        ]),
      ].map((path) => ({ url: site.origin + path }))
    : []
}
