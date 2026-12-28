import { connection } from 'next/server'
import { mailSettings } from '@/lib/mail'
import { metadataFor, Schema } from '@/lib/seo'
import { ContactDetails } from '@/components/contact-details'
import { ContactForm } from '@/components/contact-form'
import { InstagramIcon, WhatsAppIcon } from '@/components/icons'
import { MapPlaceholder } from '@/components/map-placeholder'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { site, whatsappLink } from '@/lib/data'
import { btnOutlineDark } from '@/lib/styles'

export const metadata = metadataFor(
  '/iletisim',
  'İletişim',
  'Adakan Yedek Parça iletişim bilgileri: adres, telefon, e-posta, çalışma saatleri ve yol tarifi.',
)

export default async function IletisimPage() {
  await connection()
  return (
    <>
      <Schema path="/iletisim" label="İletişim" />
      <PageHero
        crumb="İletişim"
        eyebrow="İLETİŞİM"
        title="BİZE ULAŞIN"
        description="Parça talepleriniz, uyumluluk sorularınız veya yol tarifi için bize telefon, WhatsApp ya da e-posta ile ulaşabilirsiniz."
      />

      <section aria-labelledby="iletisim-bilgileri-baslik" className="bg-industrial py-14 lg:py-20">
        <div className="wrap grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          <Reveal>
            <h2
              id="iletisim-bilgileri-baslik"
              className="font-display text-[32px] font-extrabold uppercase leading-[0.96] tracking-[-0.005em] text-carbon sm:text-[38px]"
            >
              İLETİŞİM BİLGİLERİ
            </h2>
            <p className="mt-3 max-w-md text-[14.5px] leading-relaxed text-muted-foreground">
              Aşağıdaki bilgilerden bize ulaşabilir veya formu doldurarak talep özetinizi
              hazırlayabilirsiniz.
            </p>

            <ContactDetails className="mt-7" showDirections={true}>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className={btnOutlineDark}
              >
                <WhatsAppIcon className="size-[17px]" />
                {"WhatsApp'tan Yaz"}
              </a>
            </ContactDetails>

            <div className="mt-7 flex items-center gap-3 border-t border-line pt-6">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Sosyal Medya
              </span>
              <a
                href={site.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram sayfamız"
                className="inline-flex size-10 items-center justify-center border border-line bg-card text-carbon transition-colors hover:border-racing hover:bg-racing hover:text-white"
              >
                <InstagramIcon className="size-[18px]" />
              </a>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp'tan bize yazın"
                className="inline-flex size-10 items-center justify-center border border-line bg-card text-carbon transition-colors hover:border-racing hover:bg-racing hover:text-white"
              >
                <WhatsAppIcon className="size-[18px]" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="border border-line bg-card p-5 sm:p-7 lg:p-8">
              <p className="flex items-center gap-3">
                <span className="h-[2px] w-8 bg-racing" aria-hidden="true" />
                <span className="text-[11.5px] font-semibold uppercase tracking-[0.24em] text-racing">
                  MESAJ BIRAKIN
                </span>
              </p>
              <h2 className="mt-3 font-display text-[32px] font-extrabold uppercase leading-[0.96] tracking-[-0.005em] text-carbon sm:text-[38px]">
                TALEBİNİZİ ÖZETLEYİN
              </h2>
              <p className="mt-3 mb-6 max-w-lg text-[14.5px] leading-relaxed text-muted-foreground">
                Aracınızın marka, model ve yıl bilgisini; biliyorsanız OEM kodunu ekleyin. Talebiniz
                için size en uygun iletişim kanalından dönüş yapalım.
              </p>
              <ContactForm enabled={Boolean(mailSettings())} />
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="konum-baslik" className="bg-industrial pb-16 lg:pb-24">
        <div className="wrap">
          <div className="flex flex-col gap-3 border-t border-line pt-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="flex items-center gap-3">
                <span className="h-[2px] w-8 bg-racing" aria-hidden="true" />
                <span className="text-[11.5px] font-semibold uppercase tracking-[0.24em] text-racing">
                  KONUM
                </span>
              </p>
              <h2
                id="konum-baslik"
                className="mt-3 font-display text-[32px] font-extrabold uppercase leading-[0.96] tracking-[-0.005em] text-carbon sm:text-[38px]"
              >
                BİZİ ZİYARET EDİN
              </h2>
            </div>
            <p className="max-w-md text-[14px] leading-relaxed text-muted-foreground">
              {site.addressLine1}, {site.addressLine2}
            </p>
          </div>

          <Reveal className="mt-6">
            <MapPlaceholder className="h-[380px] sm:h-[460px] lg:h-[520px]" />
          </Reveal>
        </div>
      </section>
    </>
  )
}
