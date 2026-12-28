import { ImageFallback } from '@/components/image-fallback'
import { site } from '@/lib/site'
import { Schema, metadataFor } from '@/lib/seo'
import type { Metadata, Viewport } from 'next'
import { Barlow_Condensed, Inter } from 'next/font/google'
import './globals.css'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { FloatingActions } from '@/components/floating-actions'

const barlow = Barlow_Condensed({
  preload: false,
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
  metadataBase: new URL(site.origin),
  ...metadataFor('/', '', site.description),
  icons: { apple: '/apple-touch-icon.png' },
}
export const viewport: Viewport = {
  width: 'device-width',
  viewportFit: 'cover',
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
    <html
      data-scroll-behavior="smooth"
      lang="tr"
      className={`${barlow.variable} ${inter.variable} bg-background`}
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <a
          href="#icerik"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-racing focus:px-4 focus:py-2 focus:text-white"
        >
          İçeriğe geç
        </a>
        <ImageFallback />
        <SiteHeader />
        <main id="icerik">{children}</main>
        <SiteFooter />
        <FloatingActions />
        <div
          className="h-14 safe-spacer md:hidden"
          aria-hidden="true"
        />
        <Schema />
      </body>
    </html>
  )
}
