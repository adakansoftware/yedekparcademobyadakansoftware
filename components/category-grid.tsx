import Image from 'next/image'
import Link from '@/components/site-link'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { categories } from '@/lib/taxonomy'
import { btnOutlineDark } from '@/lib/styles'
import { cn } from '@/lib/utils'

/* Editorial 12-column layout: large hero tile, paired tiles, then a closing trio. */
const tileLayout: Record<string, { cell: string; title: string }> = {
  'fren-sistemleri': {
    cell: 'sm:col-span-2 lg:col-span-7 lg:min-h-[540px]',
    title: 'lg:text-[46px]',
  },
  'motor-parcalari': {
    cell: 'lg:col-span-5 lg:min-h-[540px]',
    title: 'lg:text-[42px]',
  },
  'filtre-grubu': {
    cell: 'lg:col-span-4 lg:min-h-[400px]',
    title: 'lg:text-[34px]',
  },
  'suspansiyon-direksiyon': {
    cell: 'lg:col-span-4 lg:min-h-[400px]',
    title: 'lg:text-[34px]',
  },
  'elektrik-aydinlatma': {
    cell: 'lg:col-span-4 lg:min-h-[400px]',
    title: 'lg:text-[34px]',
  },
  'debriyaj-sanziman': {
    cell: 'lg:col-span-5 lg:min-h-[420px]',
    title: 'lg:text-[36px]',
  },
  'yag-bakim': {
    cell: 'lg:col-span-4 lg:min-h-[420px]',
    title: 'lg:text-[34px]',
  },
  'kaporta-aksesuar': {
    cell: 'lg:col-span-3 lg:min-h-[420px]',
    title: 'lg:text-[30px]',
  },
}

export function CategoryGrid() {
  return (
    <section
      aria-labelledby="urun-gruplari-baslik"
      className="bg-industrial pt-14 pb-16 lg:pt-24 lg:pb-24"
    >
      <div className="wrap">
        <SectionHeading
          id="urun-gruplari-baslik"
          eyebrow="KATEGORİLER"
          title="ÜRÜN GRUPLARI"
          description="Aracınızın ihtiyaç duyduğu tüm parçaları keşfedin."
          action={
            <Link href="/urun-gruplari" className={btnOutlineDark}>
              Tüm Ürün Grupları
              <ArrowUpRight className="size-[18px]" aria-hidden="true" />
            </Link>
          }
        />

        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-12 lg:grid-cols-12 lg:gap-4">
          {categories.map((category, index) => {
            const layout = tileLayout[category.slug]
            return (
              <Reveal
                key={category.slug}
                delay={(index % 3) * 90}
                className={cn('h-full', layout.cell)}
              >
                <Link
                  href={`/urunler?kategori=${category.slug}`}
                  className="group relative flex h-full min-h-[240px] flex-col justify-end overflow-hidden bg-paper sm:min-h-[260px] lg:min-h-0"
                >
                  <Image
                    src={category.image}
                    data-category-image=""
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 55vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,18,20,0.06)_0%,rgba(17,18,20,0)_32%,rgba(17,18,20,0.84)_100%)]"
                  />

                  <span className="absolute left-4 top-4 bg-carbon px-2 py-1 font-mono text-[10.5px] tracking-[0.16em] text-industrial">
                    {category.no}
                  </span>
                  <span className="absolute right-4 top-4 flex size-10 items-center justify-center border border-white/35 bg-carbon/30 text-industrial backdrop-blur-sm transition-colors duration-300 group-hover:border-racing group-hover:bg-racing">
                    <ArrowUpRight
                      className="size-[18px] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>

                  <div className="relative p-4 sm:p-5 lg:p-6">
                    <h3
                      className={cn(
                        'text-balance font-display text-[30px] font-extrabold uppercase leading-[0.95] tracking-[0.005em] text-industrial sm:text-[34px]',
                        layout.title,
                      )}
                    >
                      {category.name}
                    </h3>
                    <p className="mt-1.5 text-[12.5px] text-industrial/70 sm:text-[13px]">
                      {category.short}
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-racing transition-transform duration-500 group-hover:scale-x-100"
                  />
                </Link>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
