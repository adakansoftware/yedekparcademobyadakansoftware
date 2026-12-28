'use client'

import { useEffect, useState } from 'react'
import Link from '@/components/site-link'
import { usePathname } from 'next/navigation'
import {
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  Clock,
  MapPin,
  Menu,
  Phone,
  Search,
  X,
} from 'lucide-react'
import { BrandLogo } from '@/components/brand-logo'
import { InstagramIcon } from '@/components/icons'
import { categories, mainNav, site, whatsappLink } from '@/lib/taxonomy'
import { cn } from '@/lib/utils'

export function SiteHeader() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const trigger = document.querySelector<HTMLElement>('[aria-controls="mobil-menu"]')
    const dialog = document.querySelector<HTMLElement>('#mobil-menu [role="dialog"]')
    dialog?.querySelector('button')?.focus({ preventScroll: true })
    const media = window.matchMedia('(min-width:1024px)')
    const close = () => setOpen(false)
    media.addEventListener('change', close)
    window.addEventListener('popstate', close)
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Tab' && dialog) {
        const controls = dialog.querySelectorAll<HTMLElement>('button,a[href]')
        const first = controls[0],
          last = controls[controls.length - 1]
        if (document.activeElement === (event.shiftKey ? first : last)) {
          event.preventDefault()
          ;(event.shiftKey ? last : first).focus()
        }
      }
      if (event.key === 'Escape') setOpen(false)
    }
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      media.removeEventListener('change', close)
      window.removeEventListener('popstate', close)
      trigger?.focus({ preventScroll: true })
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    if (href === '/urun-gruplari') {
      return pathname.startsWith('/urun-gruplari') || pathname.startsWith('/urunler')
    }
    return pathname.startsWith(href)
  }

  return (
    <>
      {/* Top information bar */}
      <div className="hidden bg-[#0b0c0e] text-metallic md:block">
        <div className="wrap flex h-9 items-center justify-between gap-6 text-[11.5px] tracking-[0.02em]">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-2">
              <MapPin className="size-3.5 text-racing-bright" aria-hidden="true" />
              {site.location}
            </span>
            <span className="h-3.5 w-px bg-white/10" aria-hidden="true" />
            <span className="inline-flex items-center gap-2">
              <Clock className="size-3.5 text-racing-bright" aria-hidden="true" />
              {site.hours}
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={site.phoneHref}
              className="inline-flex items-center gap-2 transition-colors hover:text-industrial"
            >
              <Phone className="size-3.5 text-racing-bright" aria-hidden="true" />
              {site.phoneDisplay}
            </a>
            <span className="h-3.5 w-px bg-white/10" aria-hidden="true" />
            <a
              href={site.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram sayfamız"
              className="text-metallic transition-colors hover:text-industrial"
            >
              <InstagramIcon className="size-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <header
        className={cn(
          'sticky top-0 z-50 border-b bg-carbon text-industrial transition-[border-color,box-shadow,background-color] duration-300',
          scrolled
            ? 'border-white/10 bg-carbon/95 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.9)] backdrop-blur-md'
            : 'border-white/[0.06]',
        )}
      >
        <div className="wrap flex h-[68px] items-center justify-between gap-4 lg:h-[78px]">
          <Link href="/" title={site.name + ' ana sayfa'} className="shrink-0">
            <BrandLogo size="sm" className="sm:hidden" />
            <BrandLogo size="md" className="hidden sm:inline-flex" />
          </Link>

          <nav aria-label="Ana menü" className="hidden items-center gap-1 lg:flex">
            {mainNav.map((item) =>
              item.href === '/urun-gruplari' ? (
                <div
                  key={item.href}
                  className="group relative"
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') {
                      e.currentTarget.querySelector('a')?.focus()
                      e.currentTarget.dataset.closed = 'yes'
                    }
                    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                      e.preventDefault()
                      delete e.currentTarget.dataset.closed
                      const links = Array.from(e.currentTarget.querySelectorAll('a'))
                      const index = links.findIndex((link) => link === document.activeElement)
                      const offset = e.key === 'ArrowDown' ? 1 : -1
                      links[(index + offset + links.length) % links.length]?.focus()
                    }
                  }}
                  onMouseEnter={(e) => {
                    delete e.currentTarget.dataset.closed
                  }}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget))
                      delete e.currentTarget.dataset.closed
                  }}
                >
                  <Link
                    href={item.href}
                    aria-current={pathname === item.href ? 'page' : undefined}
                    aria-haspopup="true"
                    className={cn(
                      'relative inline-flex items-center gap-1.5 px-4 py-2 font-display text-[15px] font-semibold uppercase tracking-[0.09em] transition-colors',
                      isActive(item.href)
                        ? 'text-industrial'
                        : 'text-industrial/65 hover:text-industrial',
                    )}
                  >
                    {item.label}
                    <ChevronDown
                      className="size-3.5 transition-transform duration-300 group-hover:rotate-180"
                      aria-hidden="true"
                    />
                    <span
                      className={cn(
                        'absolute inset-x-4 -bottom-0.5 h-[2px] origin-left bg-racing transition-transform duration-300',
                        isActive(item.href) ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
                      )}
                      aria-hidden="true"
                    />
                  </Link>

                  <div className="group-data-[closed=yes]:hidden invisible absolute left-0 top-full w-[560px] translate-y-2 pt-3 opacity-0 transition-[opacity,translate] duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    <div className="border border-white/10 bg-carbon p-2 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.85)]">
                      <div className="grid grid-cols-2">
                        {categories.map((category) => (
                          <Link
                            key={category.slug}
                            href={`/urunler?kategori=${category.slug}`}
                            className="group/item flex items-center gap-3 border-b border-white/[0.06] px-3 py-2.5 text-[13.5px] text-industrial/75 transition-colors hover:bg-white/[0.04] hover:text-industrial"
                          >
                            <span className="font-mono text-[10px] text-racing-bright">
                              {category.no}
                            </span>
                            <span className="flex-1">{category.name}</span>
                            <ChevronRight
                              className="size-3.5 -translate-x-1 text-racing-bright opacity-0 transition-all group-hover/item:translate-x-0 group-hover/item:opacity-100"
                              aria-hidden="true"
                            />
                          </Link>
                        ))}
                      </div>
                      <Link
                        href="/urunler"
                        className="mt-2 flex items-center justify-between bg-white/[0.05] px-4 py-3 font-display text-[14px] font-semibold uppercase tracking-[0.12em] text-industrial transition-colors hover:bg-racing"
                      >
                        Tüm Ürünleri Gör
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={pathname === item.href ? 'page' : undefined}
                  className={cn(
                    'relative px-4 py-2 font-display text-[15px] font-semibold uppercase tracking-[0.09em] transition-colors',
                    isActive(item.href)
                      ? 'text-industrial'
                      : 'text-industrial/65 hover:text-industrial',
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      'absolute inset-x-4 -bottom-0.5 h-[2px] origin-left bg-racing transition-transform duration-300',
                      isActive(item.href) ? 'scale-x-100' : 'scale-x-0',
                    )}
                    aria-hidden="true"
                  />
                </Link>
              ),
            )}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/#parca-arama"
              aria-label="Ürünlerde ara"
              title="Ürün ara"
              className="hidden size-11 items-center justify-center border border-white/15 text-industrial/80 transition-colors hover:border-white/40 hover:text-industrial sm:inline-flex"
            >
              <Search className="size-[18px]" aria-hidden="true" />
            </Link>

            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-11 items-center gap-2.5 bg-racing px-4 font-display text-[15px] font-bold uppercase tracking-[0.09em] text-white transition-colors hover:bg-[#c41c21] sm:px-5"
            >
              Parça Sor
              <ArrowUpRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Menüyü aç"
              aria-expanded={open}
              aria-controls="mobil-menu"
              className="inline-flex size-11 items-center justify-center border border-white/15 text-industrial transition-colors hover:border-white/40 lg:hidden"
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile navigation */}
      {open && (
        <div id="mobil-menu" className="fixed inset-0 z-[70] lg:hidden">
          <button
            type="button"
            tabIndex={-1}
            aria-label="Menüyü kapat"
            onClick={() => setOpen(false)}
            className="absolute inset-0 animate-in bg-carbon/75 backdrop-blur-sm fade-in-0"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Mobil menü"
            className="absolute right-0 top-0 flex h-full w-[90%] max-w-sm animate-in flex-col border-l border-white/10 bg-carbon text-industrial slide-in-from-right-4 duration-300"
          >
            <div className="flex h-[68px] shrink-0 items-center justify-between border-b border-white/10 px-5">
              <Link
                className="inline-flex"
                href="/"
                onClick={() => setOpen(false)}
                title={site.name + ' ana sayfa'}
              >
                <BrandLogo size="sm" />
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Menüyü kapat"
                className="inline-flex size-11 items-center justify-center border border-white/15 text-industrial transition-colors hover:border-white/40"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            <nav
              onClick={(e) => {
                if (e.target instanceof Element && e.target.closest('a')) setOpen(false)
              }}
              aria-label="Mobil menü"
              className="flex-1 overflow-y-auto px-5 py-4"
            >
              <ul>
                {mainNav.map((item, index) => (
                  <li key={item.href} className="border-b border-white/[0.08]">
                    <Link
                      href={item.href}
                      aria-current={pathname === item.href ? 'page' : undefined}
                      className={cn(
                        'flex items-baseline gap-4 py-4 font-display text-[28px] font-bold uppercase leading-none tracking-[0.01em] transition-colors',
                        isActive(item.href)
                          ? 'text-racing-bright'
                          : 'text-industrial hover:text-racing-bright',
                      )}
                    >
                      <span className="font-mono text-[10px] font-normal tracking-[0.2em] text-metallic">
                        0{index + 1}
                      </span>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <p className="mt-7 mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-metallic">
                Ürün Grupları
              </p>
              <ul className="grid grid-cols-2 gap-x-4">
                {categories.map((category) => (
                  <li key={category.slug}>
                    <Link
                      href={`/urunler?kategori=${category.slug}`}
                      className="flex items-center gap-2 border-b border-white/[0.06] py-2.5 text-[13px] leading-snug text-industrial/75 transition-colors hover:text-industrial"
                    >
                      <span className="font-mono text-[9px] text-racing-bright">{category.no}</span>
                      {category.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="shrink-0 border-t border-white/10 p-5">
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={site.phoneHref}
                  className="inline-flex h-12 items-center justify-center gap-2 border border-white/20 font-display text-[15px] font-bold uppercase tracking-[0.08em] text-industrial transition-colors hover:bg-white hover:text-carbon"
                >
                  <Phone className="size-4" aria-hidden="true" />
                  Hemen Ara
                </a>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 bg-racing font-display text-[15px] font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#c41c21]"
                >
                  Parça Sor
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </div>
              <p className="mt-4 text-[12px] leading-relaxed text-metallic">
                {site.addressLine1}
                <br />
                {site.hours}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
