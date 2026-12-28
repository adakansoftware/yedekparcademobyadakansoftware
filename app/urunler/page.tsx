import { listings } from '@/lib/data'
import { connection } from 'next/server'
import { metadataFor, Schema } from '@/lib/seo'
import { PageHero } from '@/components/page-hero'
import { ProductCatalog } from '@/components/product-catalog'

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  return metadataFor(
    '/urunler',
    'Ürün Listeleme',
    'Fren balatası, fren diski, yağ filtresi, ateşleme bujisi, amortisör ve rulman seti gibi ürünleri kategori ve markaya göre inceleyin.',
    undefined,
    Object.keys(await searchParams).length > 0,
  )
}

export default async function UrunlerPage() {
  await connection()
  return (
    <>
      <Schema path="/urunler" label="Ürün Listeleme" />
      <PageHero
        crumb="Ürün Listeleme"
        eyebrow="KATALOG"
        title="ÜRÜN LİSTEMİZ"
        description="Kategori ve markaya göre ürün ailesini inceleyin. Fiyat ve uyumluluk teyidi için bize ulaşın."
      />

      <section aria-label="Ürün kataloğu" className="bg-industrial py-10 lg:py-14">
        <div className="wrap">
          <ProductCatalog products={listings} />
        </div>
      </section>
    </>
  )
}
