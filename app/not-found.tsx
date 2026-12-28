import Link from '@/components/site-link'
import { ArrowLeft } from 'lucide-react'
import { btnWhite } from '@/lib/styles'

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden bg-carbon py-24 text-industrial lg:py-36">
      <div className="tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="wrap relative">
        <p className="flex items-center gap-3">
          <span className="h-[2px] w-8 bg-racing" aria-hidden="true" />
          <span className="text-[11.5px] font-semibold uppercase tracking-[0.24em] text-racing-bright">
            SAYFA BULUNAMADI
          </span>
        </p>
        <p className="mt-5 font-display text-[120px] font-black leading-[0.8] tracking-[-0.02em] text-racing sm:text-[180px]">
          404
        </p>
        <h1 className="mt-6 text-balance font-display text-[36px] font-extrabold uppercase leading-[0.94] sm:text-5xl">
          ARADIĞINIZ SAYFA BU ADRESTE DEĞİL.
        </h1>
        <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-metallic">
          Bağlantı değişmiş veya sayfa kaldırılmış olabilir. Ana sayfaya dönerek ürün gruplarımıza
          göz atabilirsiniz.
        </p>
        <Link href="/" className={`${btnWhite} mt-8`}>
          <ArrowLeft className="size-[17px]" aria-hidden="true" />
          Ana Sayfaya Dön
        </Link>
      </div>
    </section>
  )
}
