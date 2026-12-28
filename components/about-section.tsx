import { site } from '@/lib/site'
import Image from 'next/image'
import Link from '@/components/site-link'
import { ArrowRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'

export function AboutSection() {
  return (
    <section aria-labelledby="hakkimizda-baslik" className="overflow-hidden bg-industrial">
      <div className="grid lg:grid-cols-[1.04fr_1fr]">
        <Reveal className="relative min-h-[320px] sm:min-h-[420px] lg:min-h-[640px]">
          <Image
            src="/images/depo-genel.webp"
            alt="Adakan Yedek Parça deposunda düzenli raflar ve yedek parça kutuları"
            fill
            sizes="(min-width: 1024px) 52vw, 100vw"
            className="object-cover"
          />
          <div className="absolute bottom-5 left-5 flex items-center gap-3 bg-carbon/90 px-4 py-2.5 text-[10.5px] uppercase tracking-[0.2em] text-industrial backdrop-blur-sm sm:bottom-7 sm:left-7">
            <span className="h-[2px] w-5 bg-racing" aria-hidden="true" />
            {'Adakan Depo — ' + site.location}
          </div>
        </Reveal>

        <div className="flex items-center px-5 py-14 sm:px-8 md:px-12 lg:py-24 lg:pl-14 lg:pr-10 xl:pl-20">
          <Reveal delay={120} className="max-w-xl">
            <p className="flex items-center gap-3">
              <span className="h-[2px] w-8 bg-racing" aria-hidden="true" />
              <span className="text-[11.5px] font-semibold uppercase tracking-[0.24em] text-racing">
                BİZ KİMİZ?
              </span>
            </p>

            <h2
              id="hakkimizda-baslik"
              className="mt-4 font-display text-[42px] font-extrabold uppercase leading-[0.9] tracking-[-0.005em] text-carbon sm:text-5xl lg:text-[60px]"
            >
              SANAYİDEN GELEN
              <br />
              <span className="text-racing">GÜVEN.</span>
            </h2>

            <p className="mt-6 text-[15.5px] leading-relaxed text-muted-foreground">
              Adakan Yedek Parça olarak otomotiv sektöründe doğru parçayı doğru araçla
              buluşturuyoruz. Geniş ürün çeşitliliğimiz ve çözüm odaklı yaklaşımımızla hem bireysel
              müşterilerimize hem de servis ve ustalarımıza destek oluyoruz.
            </p>

            <div className="mt-8 h-px w-full bg-line" aria-hidden="true" />

            <Link
              href="/hakkimizda"
              className="group mt-6 inline-flex items-center gap-3 font-display text-[16px] font-bold uppercase tracking-[0.12em] text-carbon transition-colors hover:text-racing"
            >
              <span className="relative">
                Bizi Tanıyın
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 h-[2px] w-full origin-left scale-x-100 bg-racing transition-transform duration-300 group-hover:scale-x-0"
                />
              </span>
              <ArrowRight
                className="size-[18px] transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
