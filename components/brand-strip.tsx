import type { CSSProperties } from 'react'
import Link from '@/components/site-link'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { brands } from '@/lib/taxonomy'
import { btnOutlineLight } from '@/lib/styles'

export function BrandStrip() {
  return (
    <section
      aria-labelledby="markalar-baslik"
      className="relative overflow-hidden border-y border-white/5 bg-carbon py-16 text-industrial lg:py-24"
    >
      <div className="tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="wrap relative">
        <SectionHeading
          id="markalar-baslik"
          tone="dark"
          eyebrow="MARKALAR"
          title="GÜVENİLİR MARKALAR"
          description="Farklı ihtiyaçlara cevap veren, sektörde tanınan markaları bir arada sunuyoruz."
          action={
            <Link href="/markalar" className={btnOutlineLight}>
              Tüm Markalar
              <ArrowUpRight className="size-[18px]" aria-hidden="true" />
            </Link>
          }
        />
      </div>

      <Reveal className="wrap relative mt-10 lg:mt-12">
        <div className="grid grid-cols-2 border-l border-t border-white/10 sm:grid-cols-4 lg:grid-cols-8">
          {brands.map((brand) => (
            <Link
              key={brand.name}
              href={`/urunler?marka=${encodeURIComponent(brand.name)}`}
              aria-label={`${brand.name} ürünleri`}
              className="group flex h-28 items-center justify-center border-b border-r border-white/10 px-4 transition-colors duration-300 hover:bg-white/[0.035] lg:h-32"
            >
              <span
                style={{ '--brand-color': brand.color } as CSSProperties}
                className={`select-none whitespace-nowrap text-metallic transition-colors duration-300 group-hover:text-(--brand-color) ${brand.logoClass}`}
              >
                {brand.logoText}
              </span>
            </Link>
          ))}
        </div>
        <p className="mt-4 text-[11.5px] leading-relaxed text-metallic/70">
          Marka adları ve görseller tanıtım amaçlı kullanılmıştır; resmi distribütörlük veya yetkili
          satıcılık ifade etmez.
        </p>
      </Reveal>
    </section>
  )
}
