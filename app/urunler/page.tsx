import type { Metadata } from 'next'
import { PageHero } from '@/components/page-hero'
import { ProductCatalog } from '@/components/product-catalog'

export const metadata: Metadata = {
  title: 'Ürün Listeleme',
  description:
    'Fren balatası, fren diski, yağ filtresi, ateşleme bujisi, amortisör ve rulman seti gibi ürünleri kategori ve markaya göre inceleyin.',
}

export default async function UrunlerPage({
  searchParams,
}: {
  searchParams: Promise<{ kategori?: string | string[]; marka?: string | string[] }>
}) {
  const params = await searchParams
  const kategori = typeof params.kategori === 'string' ? params.kategori : undefined
  const marka = typeof params.marka === 'string' ? params.marka : undefined

  return (
    <>
      <PageHero
        crumb="Ürün Listeleme"
        eyebrow="KATALOG"
        title="ÜRÜN LİSTEMİZ"
        description="Kategori ve markaya göre ürün ailesini inceleyin. Fiyat ve uyumluluk teyidi için bize ulaşın."
      />

      <section aria-label="Ürün kataloğu" className="bg-industrial py-10 lg:py-14">
        <div className="wrap">
          <ProductCatalog initialCategory={kategori} initialBrand={marka} />
        </div>
      </section>
    </>
  )
}
