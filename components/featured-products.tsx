import Link from '@/components/site-link'
import { ArrowUpRight } from 'lucide-react'
import { ProductCard } from '@/components/product-card'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { featuredProducts } from '@/lib/data'
import { btnOutlineDark } from '@/lib/styles'

export function FeaturedProducts() {
  return (
    <section
      aria-labelledby="one-cikan-urunler-baslik"
      className="bg-industrial py-16 lg:py-24"
    >
      <div className="wrap">
        <SectionHeading
          id="one-cikan-urunler-baslik"
          eyebrow="KATALOG"
          title="ÖNE ÇIKAN ÜRÜNLER"
          description="Katalogdan seçtiğimiz ürünler. Fiyat ve güncel uyumluluk bilgisi için bize ulaşın."
          action={
            <Link href="/urunler" className={btnOutlineDark}>
              Tüm Ürünler
              <ArrowUpRight className="size-[18px]" aria-hidden="true" />
            </Link>
          }
        />

        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:mt-12 lg:grid-cols-3">
          {featuredProducts.map((product, index) => (
            <Reveal key={product.slug} delay={(index % 3) * 90} className="h-full">
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
