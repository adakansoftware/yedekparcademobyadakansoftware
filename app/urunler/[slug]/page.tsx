import { metadataFor, Schema } from '@/lib/seo'
import { productLink } from '@/lib/search'
import type { Metadata } from 'next'
import Link from '@/components/site-link'
import { notFound } from 'next/navigation'
import { CarFront, Check, ChevronRight, Phone } from 'lucide-react'
import { WhatsAppIcon } from '@/components/icons'
import { ProductCard } from '@/components/product-card'
import { ProductGallery } from '@/components/product-gallery'
import { getCategory, getProduct, products, site } from '@/lib/data'
import { btnOutlineDark, btnRed } from '@/lib/styles'

type PageProps = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const product = getProduct(slug)

  if (!product) return { title: 'Ürün Bulunamadı' }

  return metadataFor(
    '/urunler/' + product.slug,
    product.seo?.title || product.name,
    product.seo?.description || product.name + ' — OEM ' + product.oem[0] + '. ' + product.summary,
    product.image,
  )
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params
  const product = getProduct(slug)

  if (!product) notFound()

  const category = getCategory(product.category)
  const inquiry = productLink(product)

  const related = product.related
    ? products.filter((p) => p.id !== product.id && product.related?.includes(p.id)).slice(0, 3)
    : [
        ...products.filter(
          (item) =>
            item.slug !== product.slug &&
            (item.category === product.category || item.brand === product.brand),
        ),
        ...products.filter(
          (item) =>
            item.slug !== product.slug &&
            item.category !== product.category &&
            item.brand !== product.brand,
        ),
      ].slice(0, 3)

  return (
    <>
      <Schema path={'/urunler/' + slug} label={product.name} product={product} />
      <nav aria-label="Sayfa yolu" className="border-b border-line bg-industrial">
        <div className="wrap flex items-center gap-1.5 overflow-hidden py-3.5 text-[12px] text-muted-foreground">
          <Link href="/" className="shrink-0 transition-colors hover:text-carbon">
            Ana Sayfa
          </Link>
          <ChevronRight className="size-3.5 shrink-0" aria-hidden="true" />
          <Link href="/urunler" className="shrink-0 transition-colors hover:text-carbon">
            Ürünler
          </Link>
          <ChevronRight className="size-3.5 shrink-0" aria-hidden="true" />
          {category ? (
            <>
              <Link
                href={`/urunler?kategori=${category.slug}`}
                className="shrink-0 transition-colors hover:text-carbon"
              >
                {category.name}
              </Link>
              <ChevronRight className="size-3.5 shrink-0" aria-hidden="true" />
            </>
          ) : null}
          <span className="truncate text-carbon" aria-current="page">
            {product.name}
          </span>
        </div>
      </nav>

      <section aria-labelledby="urun-baslik" className="bg-industrial py-8 lg:py-12">
        <div className="wrap">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.06fr)_minmax(0,1fr)] lg:gap-14">
            <ProductGallery images={product.gallery} tag={product.tag} />

            <div>
              <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.18em]">
                <span className="bg-carbon px-2.5 py-1 text-industrial">{product.brand}</span>
                {category ? (
                  <Link
                    href={`/urunler?kategori=${category.slug}`}
                    className="text-racing transition-colors hover:text-carbon"
                  >
                    {category.name}
                  </Link>
                ) : null}
              </div>

              <h1
                id="urun-baslik"
                className="mt-4 text-balance font-display text-[40px] font-extrabold uppercase leading-[0.92] tracking-[-0.005em] text-carbon sm:text-5xl lg:text-[54px]"
              >
                {product.name}
              </h1>

              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
                {product.summary}
              </p>

              <div className="mt-6 border border-line bg-card">
                <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
                  <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    OEM Referansları
                  </h2>
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-racing">
                    Orijinal eşdeğer
                  </span>
                </div>
                <ul>
                  {product.oem.map((code) => (
                    <li
                      key={code}
                      className="flex items-center justify-between border-b border-line px-4 py-3 font-mono text-[14px] text-carbon last:border-b-0"
                    >
                      <span>{code}</span>
                      <Check className="size-4 text-racing" aria-hidden="true" />
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 grid gap-7 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <div>
                  <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    Teknik Özellikler
                  </h2>
                  <dl className="mt-2">
                    {product.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="flex items-baseline justify-between gap-4 border-b border-line py-2.5 text-[13.5px]"
                      >
                        <dt className="text-muted-foreground">{spec.label}</dt>
                        <dd className="text-right font-medium text-carbon">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div>
                  <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    Uyumlu Araçlar
                  </h2>
                  <ul className="mt-2">
                    {product.compatibility.map((vehicle) => (
                      <li
                        key={vehicle}
                        className="flex items-start gap-2.5 border-b border-line py-2.5 text-[13.5px] leading-snug text-carbon"
                      >
                        <CarFront
                          className="mt-0.5 size-4 shrink-0 text-racing"
                          strokeWidth={1.7}
                          aria-hidden="true"
                        />
                        {vehicle}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={inquiry} target="_blank" rel="noopener noreferrer" className={btnRed}>
                  <WhatsAppIcon className="size-[18px]" />
                  {"WhatsApp'tan Fiyat Sor"}
                </a>
                <a href={site.phoneHref} className={btnOutlineDark}>
                  <Phone className="size-[17px]" aria-hidden="true" />
                  Hemen Ara
                </a>
              </div>
              <p className="mt-4 text-[12.5px] leading-relaxed text-muted-foreground">
                Fiyat ve güncel stok bilgisi için bize ulaşın. Parçanın aracınıza uygunluğunu OEM
                kodu ile birlikte teyit ediyoruz.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="benzer-urunler-baslik"
        className="border-t border-line bg-industrial pb-16 lg:pb-24"
      >
        <div className="wrap pt-12">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="flex items-center gap-3">
                <span className="h-[2px] w-8 bg-racing" aria-hidden="true" />
                <span className="text-[11.5px] font-semibold uppercase tracking-[0.24em] text-racing">
                  KATALOGDAN
                </span>
              </p>
              <h2
                id="benzer-urunler-baslik"
                className="mt-3 font-display text-[34px] font-extrabold uppercase leading-[0.94] text-carbon sm:text-5xl"
              >
                BENZER ÜRÜNLER
              </h2>
            </div>
            <Link
              href="/urunler"
              className="hidden shrink-0 items-center gap-2 font-display text-[14px] font-bold uppercase tracking-[0.12em] text-carbon transition-colors hover:text-racing sm:inline-flex"
            >
              Tüm Ürünler
              <ChevronRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
