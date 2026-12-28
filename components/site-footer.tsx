import Link from '@/components/site-link'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { BrandLogo } from '@/components/brand-logo'
import { InstagramIcon, WhatsAppIcon } from '@/components/icons'
import { categories, mainNav, site, whatsappLink } from '@/lib/taxonomy'

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-carbon text-industrial">
      <div className="flex h-[3px] w-full bg-anthracite" aria-hidden="true">
        <div className="h-full w-32 bg-racing" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[-2vw] select-none text-center font-display text-[24vw] font-black uppercase leading-[0.7] tracking-[-0.02em] text-stroke-faint"
      >
        Adakan
      </div>

      <div className="wrap relative z-10">
        <div className="grid gap-10 border-b border-white/10 py-14 lg:grid-cols-12 lg:gap-8 lg:py-20">
          <div className="lg:col-span-4">
            <Link href="/" title={site.name + ' ana sayfa'}>
              <BrandLogo size="md" />
            </Link>
            <p className="mt-6 max-w-xs text-[14.5px] leading-relaxed text-metallic">
              Binek ve hafif ticari araçlar için doğru parçayı, güvenilir markalarla ve uzman
              desteğiyle buluşturuyoruz.
            </p>
            <div className="mt-6 flex items-center gap-2">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp'tan bize yazın"
                className="inline-flex size-10 items-center justify-center border border-white/15 text-industrial transition-colors hover:border-racing hover:bg-racing"
              >
                <WhatsAppIcon className="size-4.5" />
              </a>
              <a
                href={site.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram sayfamız"
                className="inline-flex size-10 items-center justify-center border border-white/15 text-industrial transition-colors hover:border-racing hover:bg-racing"
              >
                <InstagramIcon className="size-4.5" />
              </a>
            </div>
          </div>

          <nav aria-label="Hızlı erişim" className="lg:col-span-2">
            <h2 className="font-display text-[13px] font-bold uppercase tracking-[0.22em] text-metallic">
              Hızlı Erişim
            </h2>
            <ul className="mt-5 space-y-3 text-[14px]">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-industrial/80 transition-colors hover:text-racing-bright"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/urunler"
                  className="text-industrial/80 transition-colors hover:text-racing-bright"
                >
                  Tüm Ürünler
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Ürün grupları" className="lg:col-span-3">
            <h2 className="font-display text-[13px] font-bold uppercase tracking-[0.22em] text-metallic">
              Ürün Grupları
            </h2>
            <ul className="mt-5 grid grid-cols-1 gap-3 text-[14px] sm:grid-cols-2 lg:grid-cols-1">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/urunler?kategori=${category.slug}`}
                    className="text-industrial/80 transition-colors hover:text-racing-bright"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="font-display text-[13px] font-bold uppercase tracking-[0.22em] text-metallic">
              İletişim
            </h2>
            <ul className="mt-5 space-y-4 text-[14px]">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-racing-bright" aria-hidden="true" />
                <span className="leading-relaxed text-industrial/80">
                  {site.addressLine1}
                  <br />
                  {site.addressLine2}
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-racing-bright" aria-hidden="true" />
                <a
                  href={site.phoneHref}
                  className="text-industrial/80 transition-colors hover:text-industrial"
                >
                  {site.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-racing-bright" aria-hidden="true" />
                <a
                  href={`mailto:${site.email}`}
                  className="break-all text-industrial/80 transition-colors hover:text-industrial"
                >
                  {site.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 size-4 shrink-0 text-racing-bright" aria-hidden="true" />
                <span className="text-industrial/80">{site.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 py-6 text-center text-[12.5px] text-metallic sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p>{'© 2026 ' + site.name + '. Tüm hakları saklıdır.'}</p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:justify-end md:pr-20">
            <a href="/gizlilik#kvkk" className="transition-colors hover:text-industrial">
              KVKK
            </a>
            <a href="/gizlilik" className="transition-colors hover:text-industrial">
              Gizlilik Politikası
            </a>
            <span className="hidden h-3 w-px bg-white/15 sm:block" aria-hidden="true" />
            <div lang="en" className="adakan-credit w-full whitespace-nowrap text-xs font-normal sm:w-auto">
              Designed by{' '}
              <a
                href="https://www.adakansoftware.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-industrial no-underline transition-colors duration-200 hover:text-racing"
              >
                Adakan Software
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
