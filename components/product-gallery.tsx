'use client'

import { useState } from 'react'
import Image from 'next/image'
import { cn } from '@/lib/utils'

type GalleryImage = { src: string; alt: string }

export function ProductGallery({ images, tag }: { images: GalleryImage[]; tag?: string }) {
  const [active, setActive] = useState(0)

  return (
    <div>
      <div className="relative aspect-[4/3] w-full overflow-hidden border border-line bg-paper">
        {images.map((image, index) => (
          <Image
            key={image.src}
            src={image.src}
            alt={index === active ? image.alt : ''}
            fill
            priority={index === 0}
            sizes="(min-width: 1024px) 52vw, 100vw"
            aria-hidden={index !== active}
            className={cn(
              'object-cover transition-opacity duration-500',
              index === active ? 'opacity-100' : 'opacity-0',
            )}
          />
        ))}

        {tag ? (
          <span className="pointer-events-none absolute right-0 top-4 bg-racing px-3 py-1.5 font-display text-[12px] font-bold uppercase tracking-[0.16em] text-white">
            {tag}
          </span>
        ) : null}

        <span className="pointer-events-none absolute bottom-4 left-4 bg-carbon/85 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-industrial">
          {String(active + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
        </span>
      </div>

      <div className="mt-2 grid grid-cols-4 gap-2">
        {images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setActive(index)}
            aria-label={`${index + 1}. görseli göster: ${image.alt}`}
            aria-current={index === active ? 'true' : undefined}
            className={cn(
              'relative aspect-[4/3] overflow-hidden border bg-paper transition-all duration-300',
              index === active
                ? 'border-carbon opacity-100'
                : 'border-line opacity-70 hover:opacity-100',
            )}
          >
            <Image src={image.src} alt="" fill sizes="25vw" className="object-cover" />
            {index === active ? (
              <span className="absolute inset-x-0 bottom-0 h-[3px] bg-racing" aria-hidden="true" />
            ) : null}
          </button>
        ))}
      </div>
    </div>
  )
}
