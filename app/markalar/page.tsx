import type { CSSProperties } from 'react'
import { metadataFor, Schema } from '@/lib/seo'
import Link from '@/components/site-link'
import { ArrowRight, Info } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { WhatsAppCta } from '@/components/whatsapp-cta'
import { brands } from '@/lib/data'

export const metadata = metadataFor(
  '/markalar',
  'Markalar',
  'Bosch, Brembo, Mann-Filter, Mahle, SKF, NGK, Valeo ve Sachs ürünlerini Adakan Yedek Parça kataloğunda inceleyin.',
)

export default function MarkalarPage() {
  return (
    <>
      <Schema path="/markalar" label="Markalar" />
      <PageHero
        crumb="Markalar"
        eyebrow="MARKALAR"
        title="GÜVENİLİR MARKALAR"
        description="Farklı ihtiyaçlara cevap veren, sektörde tanınan markaların ürünlerini bir arada sunuyoruz."
      />

      <section aria-label="Marka listesi" className="bg-industrial py-14 lg:py-20">
        <div className="wrap">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {brands.map((brand, index) => (
              <Reveal key={brand.name} delay={(index % 4) * 70} className="h-full">
                <article
                  className="group flex h-full flex-col border border-line bg-card transition-colors duration-300 hover:border-carbon"
                  style={{ '--brand-color': brand.color } as CSSProperties}
                >
                  <div className="flex h-36 items-center justify-center border-b border-line bg-carbon px-4">
                    <span
                      aria-hidden="true"
                      className={`select-none whitespace-nowrap text-metallic transition-colors duration-300 group-hover:text-(--brand-color) ${brand.logoClass}`}
                    >
                      {brand.logoText}
                    </span>
                    <span className="sr-only">{brand.name}</span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <h2 className="font-display text-[26px] font-bold uppercase leading-none tracking-[0.01em] text-carbon">
                      {brand.name}
                    </h2>
                    <p className="mt-3 text-[13.5px] leading-relaxed text-muted-foreground">
                      {brand.description}
                    </p>
                    <Link
                      href={`/urunler?marka=${encodeURIComponent(brand.name)}`}
                      className="mt-auto inline-flex items-center gap-2 pt-5 font-display text-[13.5px] font-bold uppercase tracking-[0.12em] text-carbon transition-colors hover:text-racing"
                    >
                      Ürünleri Gör
                      <ArrowRight
                        className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-8 flex gap-3 border border-line bg-card p-5">
            <Info
              className="mt-0.5 size-[18px] shrink-0 text-racing"
              strokeWidth={1.7}
              aria-hidden="true"
            />
            <p className="text-[12.5px] leading-relaxed text-muted-foreground">
              Bu sayfadaki marka adları ve logolar bilgilendirme amacıyla kullanılmıştır. Adakan
              Yedek Parça&apos;nın ilgili markalarla resmi distribütörlük, yetkili satıcılık veya iş
              ortaklığı ilişkisi bulunduğu iddia edilmez.
            </p>
          </div>
        </div>
      </section>

      <WhatsAppCta />
    </>
  )
}
