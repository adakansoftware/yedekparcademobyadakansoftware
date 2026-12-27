import { Boxes, Crosshair, Headset, ShieldCheck, type LucideIcon } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const features: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: Boxes,
    title: 'Geniş Ürün Yelpazesi',
    description:
      'Motor, fren, filtre, süspansiyon ve aydınlatma gruplarında geniş bir ürün gamı.',
  },
  {
    icon: Crosshair,
    title: 'Doğru Parça Desteği',
    description:
      'Marka, model ve OEM kodu bilgisine göre aracınıza uygun parçayı birlikte belirliyoruz.',
  },
  {
    icon: ShieldCheck,
    title: 'Güvenilir Markalar',
    description: 'Sektörde tanınan üreticilerin, kaliteyi önceleyen ürünlerini sunuyoruz.',
  },
  {
    icon: Headset,
    title: 'Hızlı İletişim',
    description: 'Telefon ve WhatsApp üzerinden parça sorularınıza hızlı ve net dönüş.',
  },
]

export function WhyUs() {
  return (
    <section
      aria-labelledby="neden-adakan-baslik"
      className="relative overflow-hidden bg-carbon py-16 text-industrial lg:py-24"
    >
      <div className="tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="wrap relative">
        <p className="flex items-center gap-3">
          <span className="h-[2px] w-8 bg-racing" aria-hidden="true" />
          <span className="text-[11.5px] font-semibold uppercase tracking-[0.24em] text-racing-bright">
            NEDEN ADAKAN?
          </span>
        </p>
        <h2
          id="neden-adakan-baslik"
          className="mt-4 max-w-3xl text-balance font-display text-[36px] font-extrabold uppercase leading-[0.94] tracking-[-0.005em] sm:text-5xl"
        >
          DOĞRU PARÇA İÇİN DÖRT SAĞLAM NEDEN.
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-x-0 gap-y-10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-y-0">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Reveal
                key={feature.title}
                delay={index * 90}
                className="border-t border-white/10 pt-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0 lg:first:border-l-0 lg:first:pl-0"
              >
                <div className="flex items-start justify-between gap-4">
                  <Icon
                    className="size-10 text-industrial"
                    strokeWidth={1.25}
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[11px] tracking-[0.2em] text-racing-bright">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-6 max-w-[220px] text-balance font-display text-[25px] font-bold uppercase leading-[0.98] tracking-[0.01em] lg:text-[27px]">
                  {feature.title}
                </h3>
                <p className="mt-3 max-w-xs text-[14px] leading-relaxed text-metallic">
                  {feature.description}
                </p>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
