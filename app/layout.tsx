import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Barlow_Condensed, Inter } from 'next/font/google'
import './globals.css'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { FloatingActions } from '@/components/floating-actions'

const barlow = Barlow_Condensed({
  subsets: ['latin', 'latin-ext'],
  weight: ['500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
  variable: '--font-barlow',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Adakan Yedek Parça | Aracınız İçin Doğru Parça',
    template: '%s | Adakan Yedek Parça',
  },
  description:
    'Binek ve hafif ticari araçlar için motor, fren, filtre, süspansiyon, elektrik ve daha fazlası. Adakan Yedek Parça: aracınız için doğru parça, uzman desteğiyle.',
  keywords: [
    'Adakan Yedek Parça',
    'yedek parça',
    'otomotiv yedek parça',
    'fren diski',
    'fren balatası',
    'yağ filtresi',
    'amortisör',
    'OEM kod',
    'İstanbul yedek parça',
  ],
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    siteName: 'Adakan Yedek Parça',
    title: 'Adakan Yedek Parça | Aracınız İçin Doğru Parça',
    description:
      'Doğru parça. Güçlü performans. Binek ve hafif ticari araçlar için kaliteli yedek parçalar, güvenilir markalar ve uzman desteği.',
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'light',
  themeColor: '#111214',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="tr" className={`${barlow.variable} ${inter.variable} bg-background`}>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <a
          href="#icerik"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-racing focus:px-4 focus:py-2 focus:text-white"
        >
          İçeriğe geç
        </a>
        <SiteHeader />
        <main id="icerik">{children}</main>
        <SiteFooter />
        <FloatingActions />
        <div className="h-14 md:hidden" aria-hidden="true" />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
