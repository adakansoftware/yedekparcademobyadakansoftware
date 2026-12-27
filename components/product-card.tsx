import Image from 'next/image'
import Link from 'next/link'
import { WhatsAppIcon } from '@/components/icons'
import { whatsappLink, type Product } from '@/lib/data'
import { cn } from '@/lib/utils'

export function ProductCard({ product, className }: { product: Product; className?: string }) {
  const inquiry = whatsappLink(
    `Merhaba, ${product.name} (OEM: ${product.oem[0]}) hakkında fiyat bilgisi almak istiyorum.`,
  )
  const extraModels = product.compatibility.length - 1

  return (
    <article
      className={cn(
        'group relative flex h-full flex-col border border-line bg-card transition-colors duration-300 hover:border-carbon',
        className,
      )}
    >
      <Link
        href={`/urunler/${product.slug}`}
        aria-label={`${product.name} ürün detayı`}
        className="relative block overflow-hidden bg-paper"
      >
        <div className="aspect-[4/3] w-full">
          <Image
            src={product.image}
            alt=""
            fill
            sizes="(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 50vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        </div>
      </Link>

      <span className="pointer-events-none absolute left-3 top-3 bg-carbon px-2 py-1 font-display text-[10.5px] font-bold uppercase tracking-[0.14em] text-industrial sm:text-[11.5px]">
        {product.brand}
      </span>
      {product.tag ? (
        <span className="pointer-events-none absolute right-0 top-3 bg-racing px-2.5 py-1 font-display text-[10.5px] font-bold uppercase tracking-[0.14em] text-white sm:text-[11.5px]">
          {product.tag}
        </span>
      ) : null}

      <div className="flex flex-1 flex-col p-3.5 sm:p-5">
        <h3 className="font-display text-[17px] font-bold uppercase leading-[1.04] tracking-[0.005em] text-carbon sm:text-[22px]">
          <Link href={`/urunler/${product.slug}`} className="transition-colors hover:text-racing">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1.5 truncate font-mono text-[10px] tracking-[0.04em] text-muted-foreground sm:text-[11px]">
          OEM {product.oem[0]}
        </p>
        <p className="mt-2 line-clamp-2 text-[11.5px] leading-snug text-muted-foreground sm:text-[13px]">
          {product.compatibility[0]}
          {extraModels > 0 ? ` ve ${extraModels} model daha` : ''}
        </p>

        <div className="mt-auto flex items-stretch gap-1.5 pt-4">
          <a
            href={inquiry}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 flex-1 items-center justify-center bg-carbon px-2 font-display text-[12.5px] font-bold uppercase tracking-[0.1em] text-industrial transition-colors hover:bg-racing sm:text-[14px]"
          >
            Fiyat Sor
          </a>
          <a
            href={inquiry}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${product.name} için WhatsApp'tan yazın`}
            className="inline-flex size-10 shrink-0 items-center justify-center border border-line text-carbon transition-colors hover:border-racing hover:bg-racing hover:text-white"
          >
            <WhatsAppIcon className="size-[17px]" />
          </a>
        </div>
      </div>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-racing transition-transform duration-500 group-hover:scale-x-100"
      />
    </article>
  )
}
