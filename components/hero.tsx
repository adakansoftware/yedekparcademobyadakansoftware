'use client'

import { useRef, useCallback, useEffect, useState } from 'react'
import Image from 'next/image'
import Link from '@/components/site-link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { WhatsAppIcon } from '@/components/icons'
import { whatsappLink } from '@/lib/taxonomy'
import { cn } from '@/lib/utils'

const slides = [
  {
    image: '/images/hero-01.webp',
    imageAlt:
      'Delikli fren diski, kırmızı fren kaliperi, pistonlar, dişli ve motor bileşenlerinden oluşan yedek parça kompozisyonu',
    eyebrow: 'OTOMOTİV YEDEK PARÇA ÇÖZÜMLERİ',
    titleTop: 'DOĞRU PARÇA.',
    titleBottom: 'GÜÇLÜ PERFORMANS.',
    description:
      'Binek ve hafif ticari araçlarınız için kaliteli yedek parçalar, güvenilir markalar ve uzman desteği tek adreste.',
  },
  {
    image: '/images/hero-02.webp',
    imageAlt: 'Delikli fren diski ve kırmızı performans fren kaliperi',
    eyebrow: 'FREN SİSTEMLERİ',
    titleTop: 'FRENDE KARARLILIK.',
    titleBottom: 'YOLDA GÜVEN.',
    description:
      'Fren diski, balata ve kaliper gruplarında geniş ürün çeşidini tek adreste inceleyin.',
  },
  {
    image: '/images/hero-03.webp',
    imageAlt: 'Pistonlar, krank mili ve dişlilerden oluşan motor iç aksam kompozisyonu',
    eyebrow: 'MOTOR PARÇALARI',
    titleTop: 'MOTORUN KALBİ.',
    titleBottom: 'İLK GÜNKÜ GİBİ.',
    description:
      'Piston, triger seti ve motor iç aksamında doğru parçayı OEM koduyla birlikte bulun.',
  },
]

const SLIDE_DURATION = 7000

export function Hero() {
  const start = useRef<{ x: number; y: number } | null>(null)
  const [preloaded, setPreloaded] = useState<number[]>([])
  const keepImage = useCallback((index: number) => {
    setPreloaded(prev => prev.includes(index) ? prev : [...prev, index])
  }, [])
  const [active, setActive] = useState(0)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const paused = hovered || focused

  const goTo = useCallback((index: number) => {
    setActive((index + slides.length) % slides.length)
  }, [])

  const next = useCallback(() => setActive((current) => (current + 1) % slides.length), [])
  const prev = useCallback(
    () => setActive((current) => (current - 1 + slides.length) % slides.length),
    [],
  )

  useEffect(() => {
    if (paused) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let timer: number | undefined
    let preload: number | undefined
    const sync = () => {
      window.clearTimeout(timer)
      window.clearTimeout(preload)
      if (motion.matches || document.hidden) return
      const upcoming = (active + 1) % slides.length
      if (upcoming !== 0) {
        preload = window.setTimeout(() => keepImage(upcoming), 1500)
      }
      timer = window.setTimeout(next, SLIDE_DURATION)
    }
    sync()
    motion.addEventListener('change', sync)
    document.addEventListener('visibilitychange', sync)
    return () => {
      window.clearTimeout(timer)
      window.clearTimeout(preload)
      motion.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [active, keepImage, next, paused])

  const slide = slides[active]

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Adakan Yedek Parça öne çıkan başlıkları"
      className="relative isolate overflow-hidden bg-carbon text-industrial"
      onTouchStart={(e) => {
        const t = e.touches[0]
        start.current = { x: t.clientX, y: t.clientY }
      }}
      onTouchEnd={(e) => {
        const t = e.changedTouches[0],
          point = start.current
        start.current = null
        if (!point) return
        const dx = t.clientX - point.x
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(t.clientY - point.y))
          goTo(active + (dx < 0 ? 1 : -1))
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false)
      }}
    >
      {/* Slide imagery */}
      <div className="absolute inset-0">
        {slides.map((item, index) => (
          <div
            key={item.image}
            aria-hidden={index !== active}
            className={cn(
              'absolute inset-0 transition-opacity duration-[1100ms] ease-out',
              index === active ? 'opacity-100' : 'opacity-0',
            )}
          >
            {(preloaded.includes(index) || index === 0 || index === active) && (
              <Image
                src={item.image}
                onLoad={index === 0 ? undefined : () => keepImage(index)}
                alt={index === active ? item.imageAlt : ''}
                fill
                loading={index === 0 ? 'eager' : 'lazy'}
                fetchPriority={index === 0 ? 'high' : 'auto'}
                sizes="100vw"
                className="object-cover object-[74%_center] lg:object-center"
              />
            )}
          </div>
        ))}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,18,20,0.5)_0%,rgba(17,18,20,0.2)_32%,rgba(17,18,20,0.92)_100%)] lg:bg-[linear-gradient(90deg,#111214_0%,rgba(17,18,20,0.95)_24%,rgba(17,18,20,0.62)_46%,rgba(17,18,20,0.06)_70%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(0deg,#111214_10%,rgba(17,18,20,0)_100%)]" />
      </div>

      {/* Technical details */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-24 right-0 hidden h-44 w-40 slash-stripes text-white/[0.06] lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-2 xl:flex"
      >
        {Array.from({ length: 15 }).map((_, index) => (
          <span
            key={index}
            className={cn('block h-px bg-white/25', index === 7 ? 'w-4 bg-racing' : 'w-2')}
          />
        ))}
      </div>
      <p
        aria-hidden="true"
        className="pointer-events-none absolute right-7 top-1/2 hidden -translate-y-1/2 rotate-180 text-[10px] uppercase tracking-[0.42em] text-industrial/40 [writing-mode:vertical-rl] xl:block"
      >
        Adakan Yedek Parça — Kalite ve Performans
      </p>

      {/* Content */}
      <div className="wrap relative flex min-h-[600px] items-center pb-44 pt-12 sm:min-h-[660px] lg:min-h-[740px] lg:pb-48 lg:pt-10 xl:min-h-[800px]">
        <div key={active} className="max-w-[730px]">
          <p className="hero-enter flex items-center gap-3">
            <span className="h-[2px] w-9 bg-racing" aria-hidden="true" />
            <span className="text-[11.5px] font-semibold uppercase tracking-[0.24em] text-industrial/90 sm:text-[12.5px]">
              {slide.eyebrow}
            </span>
          </p>

          <h1 className="hero-enter-late mt-5 font-display text-[44px] font-extrabold uppercase leading-[0.88] tracking-[-0.01em] sm:text-6xl lg:text-[80px] xl:text-[92px]">
            <span className="block">{slide.titleTop}</span>
            <span className="block text-racing">{slide.titleBottom}</span>
          </h1>

          <p className="hero-enter-late mt-5 max-w-lg text-[15px] leading-relaxed text-industrial/75 sm:text-base">
            {slide.description}
          </p>

          <div className="hero-enter-late mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/urunler"
              className="group inline-flex h-[52px] items-center justify-center gap-3 bg-racing px-7 font-display text-[16px] font-bold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#c41c21]"
            >
              Ürünleri İncele
              <ArrowRight
                className="size-5 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-[52px] items-center justify-center gap-3 border border-white/25 px-6 font-display text-[16px] font-bold uppercase tracking-[0.1em] text-industrial transition-colors hover:border-industrial hover:bg-industrial hover:text-carbon"
            >
              <WhatsAppIcon className="size-[19px]" />
              {"WhatsApp'tan Parça Sor"}
            </a>
          </div>
        </div>
      </div>

      {/* Carousel controls */}
      <div className="absolute inset-x-0 bottom-[120px] z-10 lg:bottom-[136px]">
        <div className="wrap flex items-center gap-5">
          <p className="flex items-baseline gap-1.5 font-display font-bold leading-none">
            <span className="text-[28px] text-industrial">
              {String(active + 1).padStart(2, '0')}
            </span>
            <span className="text-[14px] text-metallic">
              / {String(slides.length).padStart(2, '0')}
            </span>
          </p>

          <div className="flex items-center gap-1.5">
            {slides.map((item, index) => (
              <button
                key={item.image}
                type="button"
                onClick={() => goTo(index)}
                aria-label={`${index + 1}. slayta git`}
                aria-current={index === active ? 'true' : undefined}
                className={cn(
                  'h-[3px] w-8 transition-colors duration-300',
                  index === active ? 'bg-racing' : 'bg-white/25 hover:bg-white/50',
                )}
              />
            ))}
          </div>

          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Önceki slayt"
              className="inline-flex size-11 items-center justify-center border border-white/20 text-industrial transition-colors hover:border-industrial hover:bg-industrial hover:text-carbon"
            >
              <ArrowLeft className="size-[18px]" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Sonraki slayt"
              className="inline-flex size-11 items-center justify-center border border-white/20 text-industrial transition-colors hover:border-industrial hover:bg-industrial hover:text-carbon"
            >
              <ArrowRight className="size-[18px]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        Slayt {active + 1} / {slides.length}
      </p>
    </section>
  )
}
