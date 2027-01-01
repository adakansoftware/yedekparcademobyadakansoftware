'use client'

import { useSearchParams } from 'next/navigation'
import { useMemo } from 'react'
import type { Listing } from '@/lib/data'
import { catalogParams, createSearch, filterCounts, trackingParams, vehicleLink } from '@/lib/search'
import {
  ArrowUpDown,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react'
import { WhatsAppIcon } from '@/components/icons'
import { ProductCard } from '@/components/product-card'
import { brands, categories } from '@/lib/taxonomy'
import { btnRed } from '@/lib/styles'
import { cn } from '@/lib/utils'

const PAGE_SIZE = 6

function QueryFields({ omit }: { omit: string[] }) {
  const input = useSearchParams()
  const fields = [...catalogParams(input), ...trackingParams(input)]
  return fields.map(([name, value], index) => omit.includes(name) ? null : (
    <input key={index} type="hidden" name={name} value={value} />
  ))
}

type FiltersProps = {
  counts: ReturnType<typeof filterCounts>
  selectedCategories: string[]
  selectedBrands: string[]
  onToggleCategory: (slug: string) => void
  onToggleBrand: (name: string) => void
}

function Filters({
  counts,
  selectedCategories,
  selectedBrands,
  onToggleCategory,
  onToggleBrand,
}: FiltersProps) {
  const hasActive = catalogParams(useSearchParams()).size > 0

  return (
    <form action="/urunler" method="get">
      <QueryFields omit={['marka', 'kategori', 'sayfa']} />
      <div className="border-b border-line pb-5">
        <h3 className="font-display text-[15px] font-bold uppercase tracking-[0.16em] text-carbon">
          Kategoriler
        </h3>
        <div className="mt-2">
          {categories.map((category) => {
            const checked = selectedCategories.includes(category.slug)
            const count = counts.categoryCounts.get(category.slug) ?? 0
            return (
              <label
                key={category.slug}
                className="flex cursor-pointer items-center justify-between gap-3 py-2 text-[13.5px] text-carbon/80 transition-colors hover:text-carbon"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <input
                    type="checkbox"
                    checked={checked}
                    name="kategori"
                    value={category.slug}
                    onChange={() => onToggleCategory(category.slug)}
                    className="peer sr-only"
                  />
                  <span className="flex size-[18px] shrink-0 items-center justify-center border border-carbon/25 bg-card transition-colors peer-checked:border-racing peer-checked:bg-racing peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-racing">
                    <Check
                      className={cn(
                        'size-3 text-white transition-opacity',
                        checked ? 'opacity-100' : 'opacity-0',
                      )}
                      strokeWidth={3}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="leading-snug">{category.name}</span>
                </span>
                <span className="font-mono text-[10.5px] text-muted-foreground">{count}</span>
              </label>
            )
          })}
        </div>
      </div>

      <div className="border-b border-line py-5">
        <h3 className="font-display text-[15px] font-bold uppercase tracking-[0.16em] text-carbon">
          Markalar
        </h3>
        <div className="mt-2">
          {brands.map((brand) => {
            const checked = selectedBrands.includes(brand.name)
            const count = counts.brandCounts.get(brand.name) ?? 0
            return (
              <label
                key={brand.name}
                className="flex cursor-pointer items-center justify-between gap-3 py-2 text-[13.5px] text-carbon/80 transition-colors hover:text-carbon"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <input
                    type="checkbox"
                    checked={checked}
                    name="marka"
                    value={brand.name}
                    onChange={() => onToggleBrand(brand.name)}
                    className="peer sr-only"
                  />
                  <span className="flex size-[18px] shrink-0 items-center justify-center border border-carbon/25 bg-card transition-colors peer-checked:border-racing peer-checked:bg-racing peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-racing">
                    <Check
                      className={cn(
                        'size-3 text-white transition-opacity',
                        checked ? 'opacity-100' : 'opacity-0',
                      )}
                      strokeWidth={3}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="leading-snug">{brand.name}</span>
                </span>
                <span className="font-mono text-[10.5px] text-muted-foreground">{count}</span>
              </label>
            )
          })}
        </div>
      </div>

      <noscript><button className={btnRed} type="submit">Filtrele</button></noscript>
      <div className="pt-5">
        <button
          type="submit"
          form="clear-catalog"
          disabled={!hasActive}
          className="inline-flex items-center gap-2 font-display text-[13.5px] font-bold uppercase tracking-[0.12em] text-carbon transition-colors hover:text-racing disabled:cursor-default disabled:text-metallic"
        >
          <RotateCcw className="size-3.5" aria-hidden="true" />
          Filtreleri Temizle
        </button>
      </div>
    </form>
  )
}

export function ProductCatalog({ products }: { products: Listing[] }) {
  const searchProducts = useMemo(() => createSearch(products), [products])
  const params = catalogParams(useSearchParams())
  const counts = filterCounts(searchProducts, params)
  const selectedCategories = categories.filter(c => params.has('kategori', c.slug)).map(c => c.slug)
  const selectedBrands = brands.filter(b => params.has('marka', b.name)).map(b => b.name)
  const sort = params.get('sira') || 'featured'
  const page = Number(params.get('sayfa') || 1)
  const query = ['arac', 'model', 'yil', 'parca']
    .map((k) => params.get(k)?.slice(0, 120))
    .filter(Boolean)
    .join(' · ')
  const inquiry = vehicleLink(params)
  function navigate(next: URLSearchParams) {
    for (const [key, value] of trackingParams(new URLSearchParams(window.location.search)))
      next.append(key, value)
    window.history.pushState(null, '', '/urunler' + (next.size ? '?' + next : ''))
  }
  function change(key: string, value: string, toggle = false) {
    const next = catalogParams(new URLSearchParams(window.location.search))
    next.delete('sayfa')
    if (toggle && next.getAll(key).includes(value)) next.delete(key, value)
    else if (toggle) next.append(key, value)
    else if (value === 'featured' || (key === 'sayfa' && value === '1')) next.delete(key)
    else next.set(key, value)
    navigate(catalogParams(next))
  }
  const toggleCategory = (v: string) => change('kategori', v, true)
  const toggleBrand = (v: string) => change('marka', v, true)
  const clearFilters = () => navigate(new URLSearchParams())
  const clearSearch = () => {
    const next = new URLSearchParams(params)
    for (const key of ['arac', 'model', 'yil', 'parca', 'sayfa']) next.delete(key)
    navigate(next)
  }
  const setPage = (v: number) => {
    change('sayfa', String(v))
    document.getElementById('results')?.scrollIntoView()
  }
  const filtered = searchProducts(params).sort((a, b) => {
    if (sort === 'name') return a.name.localeCompare(b.name, 'tr')
    if (sort === 'brand') {
      const byBrand = a.brand.localeCompare(b.brand, 'tr')
      return byBrand !== 0 ? byBrand : a.name.localeCompare(b.name, 'tr')
    }
    return Number(Boolean(b.featured)) - Number(Boolean(a.featured))
  })

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, pageCount)
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)
  const activeFilterCount = selectedCategories.length + selectedBrands.length

  return (
    <div className="grid gap-8 lg:grid-cols-[264px_minmax(0,1fr)] lg:gap-12">
      <form hidden id="clear-catalog" action="/urunler" method="get"
        onSubmit={event => { event.preventDefault(); clearFilters() }}>
        <QueryFields omit={['marka', 'kategori', 'parca', 'model', 'arac', 'yil', 'sayfa', 'sira']} />
      </form>
      <form hidden id="clear-search" action="/urunler" method="get"
        onSubmit={event => { event.preventDefault(); clearSearch() }}>
        <QueryFields omit={['parca', 'model', 'arac', 'yil', 'sayfa']} />
      </form>
      <aside className="hidden lg:block">
        <div className="sticky top-28">
          <div className="border border-line bg-card p-5">
            <Filters
              counts={counts}
              selectedCategories={selectedCategories}
              selectedBrands={selectedBrands}
              onToggleCategory={toggleCategory}
              onToggleBrand={toggleBrand}
            />
          </div>

          <div className="relative mt-5 overflow-hidden bg-carbon p-5 text-industrial">
            <span className="absolute inset-x-0 top-0 h-[3px] bg-racing" aria-hidden="true" />
            <h3 className="text-balance font-display text-[22px] font-bold uppercase leading-[0.98]">
              Parçayı bulamadınız mı?
            </h3>
            <p className="mt-2 text-[13px] leading-relaxed text-metallic">
              Aracınızın bilgilerini paylaşın, doğru parçayı birlikte bulalım.
            </p>
            <a
              href={inquiry}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 bg-racing font-display text-[14px] font-bold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#c41c21]"
            >
              <WhatsAppIcon className="size-4" />
              {"WhatsApp'tan Yaz"}
            </a>
          </div>
        </div>
      </aside>

      <div className="min-w-0">
        {/* Mobile filters */}
        <details className="group mb-5 border border-line bg-card lg:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3.5 [&::-webkit-details-marker]:hidden">
            <span className="flex items-center gap-2.5 font-display text-[15px] font-bold uppercase tracking-[0.12em] text-carbon">
              <SlidersHorizontal className="size-4" aria-hidden="true" />
              Filtreler
              {activeFilterCount > 0 ? (
                <span className="inline-flex min-w-5 items-center justify-center bg-racing px-1.5 py-0.5 text-[11px] leading-none text-white">
                  {activeFilterCount}
                </span>
              ) : null}
            </span>
            <ChevronDown
              className="size-4 text-carbon/60 transition-transform duration-300 group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <div className="border-t border-line px-4 py-2">
            <Filters
              counts={counts}
              selectedCategories={selectedCategories}
              selectedBrands={selectedBrands}
              onToggleCategory={toggleCategory}
              onToggleBrand={toggleBrand}
            />
          </div>
        </details>

        {query && (
          <p className="mb-4 break-words text-sm">
            {query}{' '}
            <button type="submit" form="clear-search" className="ml-2 underline">
              Aramayı temizle
            </button>
            {params.has('yil') && (
              <span className="block">Yalnızca yıl aralığı belirtilen ürünler gösterilir.</span>
            )}
          </p>
        )}
        <div className="flex flex-col gap-3 border-b border-line pb-4 sm:flex-row sm:items-center sm:justify-between">
          <p
            id="results"
            aria-live="polite"
            className="flex items-baseline gap-2 text-[13px] text-muted-foreground"
          >
            <span className="font-display text-[26px] font-bold leading-none text-carbon">
              {filtered.length}
            </span>
            ürün listeleniyor
          </p>

          <form action="/urunler" method="get" className="flex items-center gap-2.5">
            <QueryFields omit={['sira', 'sayfa']} />
            <ArrowUpDown className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            <label htmlFor="siralama" className="sr-only">
              Sıralama
            </label>
            <div className="relative">
              <select
                id="siralama"
                name="sira"
                value={sort}
                onChange={(event) => {
                  change('sira', event.target.value)
                }}
                className="h-10 w-full cursor-pointer appearance-none border border-line bg-card pl-3 pr-9 text-[13.5px] font-medium text-carbon focus:border-racing focus:outline-none"
              >
                <option value="featured">Önerilen Sıralama</option>
                <option value="name">İsme Göre (A–Z)</option>
                <option value="brand">Markaya Göre</option>
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-carbon/50"
                aria-hidden="true"
              />
            </div>
            <noscript><button type="submit">Sırala</button></noscript>
          </form>
        </div>

        {/* Product grid */}
        {visible.length > 0 ? (
          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-3">
            {visible.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        ) : (
          <div className="mt-6 border border-dashed border-line bg-card px-6 py-14 text-center">
            <p className="font-display text-[26px] font-bold uppercase leading-none text-carbon">
              Sonuç bulunamadı
            </p>
            <p className="mx-auto mt-3 max-w-sm text-[14px] leading-relaxed text-muted-foreground">
              Seçtiğiniz filtrelere uygun ürün katalogda bulunmuyor. Filtreleri temizleyebilir veya
              bize doğrudan ulaşabilirsiniz.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="submit"
                form="clear-catalog"
                className="inline-flex h-11 items-center justify-center border border-carbon px-5 font-display text-[14px] font-bold uppercase tracking-[0.1em] text-carbon transition-colors hover:bg-carbon hover:text-industrial"
              >
                Filtreleri Temizle
              </button>
              <a href={inquiry} target="_blank" rel="noopener noreferrer" className={btnRed}>
                <WhatsAppIcon className="size-4" />
                {"WhatsApp'tan Parça Sor"}
              </a>
            </div>
          </div>
        )}

        {/* Pagination */}
        {filtered.length > 0 ? (
          <nav
            aria-label="Ürün sayfaları"
            className="mt-10 flex items-center justify-between gap-4 border-t border-line pt-6"
          >
            <p className="text-[12.5px] text-muted-foreground">
              Sayfa {currentPage} / {pageCount}
            </p>
            <form action="/urunler" method="get" className="flex items-center gap-1.5"
              onSubmit={event => {
                event.preventDefault()
                const button = event.nativeEvent instanceof SubmitEvent && event.nativeEvent.submitter
                if (button instanceof HTMLButtonElement) setPage(Number(button.value))
              }}>
              <QueryFields omit={['sayfa']} />
              <button
                type="submit" name="sayfa" value={currentPage - 1}
                disabled={currentPage === 1}
                aria-label="Önceki sayfa"
                className="inline-flex size-10 items-center justify-center border border-line bg-card text-carbon transition-colors hover:border-carbon disabled:cursor-default disabled:opacity-40"
              >
                <ChevronLeft className="size-4" aria-hidden="true" />
              </button>
              {Array.from({ length: pageCount }).map((_, index) => (
                <button
                  key={index}
                  type="submit" name="sayfa" value={index + 1}
                  aria-label={`${index + 1}. sayfa`}
                  aria-current={currentPage === index + 1 ? 'page' : undefined}
                  className={cn(
                    'inline-flex size-10 items-center justify-center border font-display text-[15px] font-bold transition-colors',
                    currentPage === index + 1
                      ? 'border-carbon bg-carbon text-industrial'
                      : 'border-line bg-card text-carbon hover:border-carbon',
                  )}
                >
                  {index + 1}
                </button>
              ))}
              <button
                type="submit" name="sayfa" value={currentPage + 1}
                disabled={currentPage === pageCount}
                aria-label="Sonraki sayfa"
                className="inline-flex size-10 items-center justify-center border border-line bg-card text-carbon transition-colors hover:border-carbon disabled:cursor-default disabled:opacity-40"
              >
                <ChevronRight className="size-4" aria-hidden="true" />
              </button>
            </form>
          </nav>
        ) : null}
      </div>
    </div>
  )
}
