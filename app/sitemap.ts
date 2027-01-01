import { site } from '@/lib/site'
import { canIndex } from '@/lib/deployment'
import { products, mainNav } from '@/lib/data'
export default function sitemap() {
  return canIndex()
    ? [
        ...new Set([
          ...mainNav.map((n) => n.href),
          '/urunler',
          ...products.map((p) => '/urunler/' + p.slug),
        ]),
      ].map((path) => ({ url: site.origin + path }))
    : []
}
