import type { Metadata } from 'next'
import { site } from './site'
import { canIndex } from './deployment'
import type { Product } from './data'

export function metadataFor(
  path: string,
  label: string,
  description: string,
  image = '/images/hero-01.webp',
  filtered = false,
): Metadata {
  const title =
    path === '/' ? site.name + ' | ' + site.slogan.slice(0, -1) : label + ' | ' + site.name
  const url = site.origin + path
  const indexable = canIndex()
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: { index: indexable && !filtered, follow: indexable },
    openGraph: {
      title,
      description,
      url,
      type: 'website',
      locale: 'tr_TR',
      siteName: site.name,
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  }
}

export function Schema({
  path = '',
  label = '',
  product,
}: {
  path?: string
  label?: string
  product?: Product
}) {
  if (!site.verified) return null
  const home = { name: site.name, url: site.origin }
  const graph: object[] = path
    ? [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            ['Ana Sayfa', '/'],
            ...(product ? [['Ürünler', '/urunler']] : []),
            [label, path],
          ].map(([name, p], i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name,
            item: site.origin + p,
          })),
        },
      ]
    : [
        { '@type': 'WebSite', ...home, inLanguage: 'tr-TR' },
        {
          '@type': ['Organization', 'AutoPartsStore'],
          ...home,
          logo: site.origin + site.logo,
          legalName: site.legalName || undefined,
          telephone: site.phoneHref.slice(4),
          address: site.addressLine1 + ' ' + site.addressLine2,
          email: site.email,
        },
      ]
  if (product)
    graph.push({
      '@type': 'Product',
      name: product.name,
      brand: { '@type': 'Brand', name: product.brand },
      description: product.summary,
      url: site.origin + path,
      image: product.gallery.map((i) => site.origin + i.src),
      mpn: product.manufacturerRef,
    })
  return (
    <script type="application/ld+json">
      {JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll(
        '<',
        '\\u003c',
      )}
    </script>
  )
}
