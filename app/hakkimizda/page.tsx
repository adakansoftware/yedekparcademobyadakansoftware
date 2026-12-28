import { site } from '@/lib/site'
import { metadataFor, Schema } from '@/lib/seo'
import Image from 'next/image'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { WhatsAppCta } from '@/components/whatsapp-cta'
import { WhyUs } from '@/components/why-us'

export const metadata = metadataFor(
  '/hakkimizda',
  'Hakkımızda',
  'Adakan Yedek Parça olarak otomotiv sektöründe doğru parçayı doğru araçla buluşturuyoruz. Geniş ürün çeşitliliğimiz ve çözüm odaklı yaklaşımımızla bireysel müşterilerimize ve ustalarımıza destek oluyoruz.',
)

const principles = [
  {
    no: '01',
    title: 'Doğru Tespit',
    text: 'Araç bilgilerini ve OEM kodunu birlikte kontrol eder, ihtiyacınız olan parçayı netleştiririz.',
  },
  {
    no: '02',
    title: 'Şeffaf Bilgi',
    text: 'Ürünün ne olduğunu, hangi araca uyduğunu ve ne işe yaradığını açıkça anlatırız.',
  },
  {
    no: '03',
    title: 'Uzman Desteği',
    text: 'Bireysel kullanıcıya da servis ustasına da aynı özenle ve anlaşılır şekilde yardımcı oluruz.',
  },
  {
    no: '04',
    title: 'Kolay İletişim',
    text: 'Telefon ve WhatsApp üzerinden sorularınıza hızlı ve net yanıt veririz.',
  },
]

export default function HakkimizdaPage() {
  return (
    <>
      <Schema path="/hakkimizda" label="Hakkımızda" />
      <PageHero
        crumb="Hakkımızda"
        eyebrow="KURUMSAL"
        title={
          <>
            SANAYİDEN GELEN
            <br />
            <span className="text-racing">GÜVEN.</span>
          </>
        }
        description="Adakan Yedek Parça, aracınız için doğru parçayı bulmanın doğru bilgi ve doğru destekle başladığına inanır."
      />

      <section aria-labelledby="biz-kimiz-baslik" className="bg-industrial py-16 lg:py-24">
        <div className="wrap grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1.02fr] lg:gap-16">
          <Reveal>
            <p className="flex items-center gap-3">
              <span className="h-[2px] w-8 bg-racing" aria-hidden="true" />
              <span className="text-[11.5px] font-semibold uppercase tracking-[0.24em] text-racing">
                BİZ KİMİZ?
              </span>
            </p>
            <h2
              id="biz-kimiz-baslik"
              className="mt-4 max-w-lg [overflow-wrap:anywhere] text-balance font-display text-[38px] font-extrabold uppercase leading-[0.92] tracking-[-0.005em] text-carbon sm:text-5xl"
            >
              DOĞRU PARÇAYI DOĞRU ARAÇLA BULUŞTURUYORUZ.
            </h2>

            <div className="mt-6 space-y-4 text-[15.5px] leading-relaxed text-muted-foreground">
              <p>
                Adakan Yedek Parça olarak otomotiv sektöründe doğru parçayı doğru araçla
                buluşturuyoruz. Geniş ürün çeşitliliğimiz ve çözüm odaklı yaklaşımımızla hem
                bireysel müşterilerimize hem de servis ve ustalarımıza destek oluyoruz.
              </p>
              <p>
                Amacımız; parça arayan bir sürücünün ya da servis ustasının ihtiyaç duyduğu ürünü
                doğru bilgiyle, doğru kodla ve doğru beklentiyle bulmasını kolaylaştırmak. Bu yüzden
                ürünlerimizi yalnızca listelemiyor; hangi araca uyduğunu ve ne işe yaradığını da
                anlatıyoruz.
              </p>
              <p>
                Bir fren balatası, bir yağ filtresi ya da bir amortisör… Her parçanın arkasında
                güvenli ve keyifli bir sürüş olduğunu biliyor, işimizi bu sorumlulukla yapıyoruz.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120} className="relative">
            <div
              className="pointer-events-none absolute inset-0 hidden translate-x-4 translate-y-4 border border-carbon/20 lg:block"
              aria-hidden="true"
            />
            <div className="relative aspect-[4/3] overflow-hidden bg-paper sm:aspect-[4/3.3]">
              <Image
                src="/images/depo-raf.webp"
                alt="Adakan Yedek Parça deposunda yedek parça kutuları ve raflar"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              <div className="absolute bottom-5 left-5 flex items-center gap-3 bg-carbon/90 px-4 py-2.5 text-[10.5px] uppercase tracking-[0.2em] text-industrial backdrop-blur-sm">
                <span className="h-[2px] w-5 bg-racing" aria-hidden="true" />
                {'Adakan Depo — ' + site.location}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="yaklasim-baslik" className="bg-industrial pb-16 lg:pb-24">
        <div className="wrap">
          <div className="flex flex-col gap-4 border-t border-line pt-12 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="flex items-center gap-3">
                <span className="h-[2px] w-8 bg-racing" aria-hidden="true" />
                <span className="text-[11.5px] font-semibold uppercase tracking-[0.24em] text-racing">
                  YAKLAŞIMIMIZ
                </span>
              </p>
              <h2
                id="yaklasim-baslik"
                className="mt-4 font-display text-[38px] font-extrabold uppercase leading-[0.92] text-carbon sm:text-5xl"
              >
                ÇALIŞMA İLKELERİMİZ
              </h2>
            </div>
            <p className="max-w-md text-[14.5px] leading-relaxed text-muted-foreground">
              Doğru parçayı bulmak kadar, onu doğru anlatmak da işimizin bir parçası.
            </p>
          </div>

          <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((item, index) => (
              <Reveal key={item.no} delay={index * 80} className="border-t-2 border-carbon pt-5">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-[26px] font-bold uppercase leading-none tracking-[0.01em] text-carbon">
                    {item.title}
                  </h3>
                  <span className="font-mono text-[11px] tracking-[0.2em] text-racing">
                    {item.no}
                  </span>
                </div>
                <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">
                  {item.text}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <WhyUs />

      <WhatsAppCta />
    </>
  )
}
