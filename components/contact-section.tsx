import { ContactDetails } from '@/components/contact-details'
import { MapPlaceholder } from '@/components/map-placeholder'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

export function ContactSection() {
  return (
    <section aria-labelledby="iletisim-baslik" className="bg-industrial py-16 lg:py-24">
      <div className="wrap grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            id="iletisim-baslik"
            eyebrow="İLETİŞİM"
            title="BİZE ULAŞIN"
            description="Parça talepleriniz, uyumluluk sorularınız ve yol tarifi için bize ulaşın."
          />
          <ContactDetails className="mt-8" />
        </div>

        <Reveal delay={100} className="min-h-[380px] lg:min-h-[560px]">
          <MapPlaceholder className="size-full" />
        </Reveal>
      </div>
    </section>
  )
}
