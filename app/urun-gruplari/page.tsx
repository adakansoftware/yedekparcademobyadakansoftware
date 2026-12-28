import { metadataFor, Schema } from '@/lib/seo'
import Image from 'next/image'
import Link from '@/components/site-link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { WhatsAppCta } from '@/components/whatsapp-cta'
import { categories } from '@/lib/data'

export const metadata = metadataFor(
  '/urun-gruplari',
  'Ürün Grupları',
  'Motor parçaları, fren sistemleri, filtre grubu, süspansiyon, elektrik, debriyaj, yağ ve bakım ürünleri ile kaporta ve aksesuar gruplarını keşfedin.',
)

export default function UrunGruplariPage() {
  return (
    <>
      <Schema path="/urun-gruplari" label="Ürün Grupları" />
      <PageHero
        crumb="Ürün Grupları"
        eyebrow="KATALOG"
        title="ÜRÜN GRUPLARI"
        description="Aracınızın ihtiyaç duyduğu tüm parçaları keşfedin. Her grupta doğru parçayı bulmanız için kategorileri hazırladık."
      />

      <section aria-label="Ürün grupları listesi" className="bg-industrial py-14 lg:py-20">
        <div className="wrap grid gap-4 sm:grid-cols-2 lg:gap-6">
          {categories.map((category, index) => (
            <Reveal key={category.slug} delay={(index % 2) * 100}>
              <article className="group h-full border border-line bg-card transition-colors duration-300 hover:border-carbon">
                <Link href={`/urunler?kategori=${category.slug}`} className="flex h-full flex-col">
                  <div className="relative aspect-[16/10] overflow-hidden bg-paper">
                    <Image
                      src={category.image}
                      alt=""
                      fill
                      sizes="(min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <span className="absolute left-4 top-4 bg-carbon px-2.5 py-1.5 font-mono text-[10.5px] tracking-[0.18em] text-industrial">
                      {category.no}
                    </span>
                    <span className="absolute right-4 top-4 flex size-10 items-center justify-center border border-white/40 bg-carbon/35 text-industrial backdrop-blur-sm transition-colors duration-300 group-hover:border-racing group-hover:bg-racing">
                      <ArrowUpRight
                        className="size-[18px] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5 lg:p-6">
                    <h2 className="text-balance font-display text-[30px] font-bold uppercase leading-[0.96] tracking-[0.005em] text-carbon sm:text-[34px]">
                      {category.name}
                    </h2>
                    <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">
                      {category.description}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-2 pt-5 font-display text-[14px] font-bold uppercase tracking-[0.12em] text-carbon transition-colors group-hover:text-racing">
                      Ürünleri Gör
                      <ArrowRight
                        className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="wrap mt-10">
          <p className="border-l-2 border-racing bg-card px-5 py-4 text-[13.5px] leading-relaxed text-muted-foreground">
            Aradığınız ürün grubunu bulamadıysanız veya parçanın aracınıza uygunluğundan emin
            değilseniz, aracınızın marka, model ve yıl bilgilerini bize gönderin; birlikte
            netleştirelim.
          </p>
        </div>
      </section>

      <WhatsAppCta />
    </>
  )
}
