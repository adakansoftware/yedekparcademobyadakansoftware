import { site } from '@/lib/site'
import { metadataFor } from '@/lib/seo'
import { PageHero } from '@/components/page-hero'
export const metadata = metadataFor(
  '/gizlilik',
  'Gizlilik Politikası',
  'İletişim ve kişisel veriler hakkında bilgi.',
)
export default function Privacy() {
  return (
    <>
      <PageHero
        eyebrow="KVKK"
        title="Gizlilik Politikası"
        crumb="Gizlilik Politikası"
        description="İletişim ve kişisel veriler hakkında bilgi."
      />
      <section id="kvkk" className="wrap space-y-5 py-16">
        <h2 className="font-display text-3xl font-bold">KVKK</h2>
        {!site.verified && (
          <p>
            Bu site bir tanıtım örneğidir. Gerçek kişisel bilgilerinizi girmeyin. Müşteri tarafından
            onaylanan aydınlatma metni henüz eklenmedi.
          </p>
        )}
        <p>
          Tanıtım modunda form verileri iletilmez. Gönderim etkin olduğunda iletişim bilgileriniz ve
          talebiniz Resend üzerinden e-posta ile işletmeye iletilir. WhatsApp ve harita bağlantıları
          harici hizmetler açar.
        </p>
        <a className="underline" href={'mailto:' + site.email}>
          {site.email}
        </a>
      </section>
    </>
  )
}
