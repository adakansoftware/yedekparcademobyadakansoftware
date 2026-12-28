import Image from 'next/image'
import { WhatsAppIcon } from '@/components/icons'
import { whatsappLink } from '@/lib/taxonomy'

export function WhatsAppCta() {
  const link = whatsappLink(
    'Merhaba, aradığım parçayı bulamadım. Aracımın marka, model ve şasi bilgilerini paylaşarak destek almak istiyorum.',
  )

  return (
    <div className="relative overflow-x-clip bg-carbon">
      <section aria-labelledby="parca-cta-baslik" className="relative isolate text-industrial">
        {/* Clipped background layer: red diagonal slab and technical pattern */}
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute inset-0 bg-carbon" />
          <div className="absolute inset-y-0 -left-24 w-[86%] bg-racing [clip-path:polygon(0_0,100%_0,80%_100%,0_100%)] sm:w-[76%] lg:w-[62%]" />
          <div className="slash-stripes absolute inset-y-0 -left-24 w-[86%] text-black/10 sm:w-[76%] lg:w-[62%]" />
          <div className="absolute right-0 top-0 hidden h-full w-[36%] bg-[repeating-linear-gradient(90deg,rgba(247,247,245,0.055)_0_1px,transparent_1px_64px)] lg:block" />
          <Image
            src="/images/cta-parts.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-contain object-right-bottom opacity-30 mix-blend-lighten lg:hidden"
          />
        </div>

        {/* Part composition breaking out above the section edge */}
        <div className="pointer-events-none absolute -top-16 bottom-0 right-0 hidden w-[48%] lg:block">
          <Image
            src="/images/cta-parts.webp"
            alt=""
            fill
            sizes="48vw"
            className="object-contain object-right mix-blend-lighten"
          />
        </div>

        <div className="wrap relative grid py-16 lg:grid-cols-[1.05fr_1fr] lg:py-20">
          <div className="relative z-10 max-w-2xl">
            <p className="flex items-center gap-3">
              <span className="h-[2px] w-8 bg-white" aria-hidden="true" />
              <span className="text-[11.5px] font-semibold uppercase tracking-[0.24em] text-white/90">
                PARÇA TALEBİ
              </span>
            </p>

            <h2
              id="parca-cta-baslik"
              className="mt-4 text-balance font-display text-[42px] font-extrabold uppercase leading-[0.9] tracking-[-0.005em] sm:text-6xl lg:text-[68px] xl:text-[74px]"
            >
              ARADIĞIN PARÇAYI
              <br />
              BULAMADIN MI?
            </h2>

            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-white/85 sm:text-base">
              Aracının marka, model veya şasi bilgilerini gönder, doğru parçayı birlikte bulalım.
            </p>

            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 inline-flex h-[54px] items-center gap-3 bg-white px-7 font-display text-[16px] font-bold uppercase tracking-[0.1em] text-carbon transition-colors duration-300 hover:bg-carbon hover:text-industrial"
            >
              <WhatsAppIcon className="size-5" />
              {"WhatsApp'tan Bize Yaz"}
            </a>
          </div>
          <div className="hidden lg:block" aria-hidden="true" />
        </div>
      </section>
    </div>
  )
}
