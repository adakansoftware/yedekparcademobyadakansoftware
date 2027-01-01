'use client'

import { useState, useSyncExternalStore, type FormEvent, type ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import { CarFront, ChevronDown, Search } from 'lucide-react'
import { vehicleYears } from '@/lib/search'

function Field({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col justify-center border-b border-line px-5 py-3 sm:border-r lg:border-b-0">
      <label
        htmlFor={id}
        className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-muted-foreground"
      >
        {label}
      </label>
      <div className="relative mt-1">
        {children}
        <ChevronDown
          className="pointer-events-none absolute right-0 top-1/2 size-4 -translate-y-1/2 text-carbon/45"
          aria-hidden="true"
        />
      </div>
    </div>
  )
}

const selectClass =
  'w-full cursor-pointer appearance-none bg-transparent pr-7 text-[15px] font-medium text-carbon focus:outline-none'

const subscribe = () => () => {}

export function VehicleFinder({ options, initialYear }: {
  options: { brand: string; models: string[] }[]
  initialYear: number
}) {
  const year = useSyncExternalStore(subscribe,
    () => Math.max(initialYear, new Date().getUTCFullYear()), () => initialYear)
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false)
  const router = useRouter()
  const [brand, setBrand] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const params = new URLSearchParams()
    for (const [key, value] of new FormData(event.currentTarget)) {
      if (typeof value === 'string' && value.trim()) params.set(key, value.trim())
    }
    router.push('/urunler' + (params.size ? '?' + params : ''))
  }

  return (
    <section aria-labelledby="arac-bul-baslik" className="relative z-20 -mt-16 sm:-mt-20 lg:-mt-28">
      <div className="wrap">
        <form
          action="/urunler"
          method="get"
          onSubmit={handleSubmit}
          className="relative bg-white shadow-[0_36px_70px_-30px_rgba(17,18,20,0.55)] ring-1 ring-black/[0.06]"
        >
          <span className="absolute inset-x-0 top-0 h-[3px] bg-racing" aria-hidden="true" />

          <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4 lg:px-6">
            <div className="flex items-center gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center bg-carbon text-industrial">
                <CarFront className="size-[18px]" aria-hidden="true" />
              </span>
              <h2
                id="arac-bul-baslik"
                className="text-balance font-display text-[21px] font-bold uppercase leading-none tracking-[0.01em] text-carbon sm:text-[24px]"
              >
                Aracına Uygun Parçayı Bul
              </h2>
            </div>
            <p className="hidden text-[12.5px] text-muted-foreground lg:block">
              Marka, model ve yıl bilgisiyle doğru parçaya ulaşın.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.05fr_1.05fr_0.8fr_1.35fr_auto]">
            <Field id="marka-secin" label="Marka Seçin">
              <select
                id="marka-secin"
                name="arac"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className={selectClass}
              >
                <option value="">Seçiniz</option>
                {options.map(({ brand }) => (
                  <option key={brand}>{brand}</option>
                ))}
              </select>
            </Field>

            <Field id="model-secin" label="Model Seçin">
              <select
                id="model-secin"
                key={brand}
                disabled={hydrated && !brand}
                name="model"
                defaultValue=""
                className={selectClass}
              >
                <option value="">Seçiniz</option>
                {!hydrated && options.map(group => (
                  <optgroup key={group.brand} label={group.brand}>
                    {group.models.map(model => <option key={model}>{model}</option>)}
                  </optgroup>
                ))}
                {(options.find((v) => v.brand === brand)?.models || []).map((model) => (
                  <option key={model}>{model}</option>
                ))}
              </select>
            </Field>

            <Field id="model-yili" label="Model Yılı">
              <select id="model-yili" name="yil" defaultValue="" className={selectClass}>
                <option value="">Seçiniz</option>
                {vehicleYears(year).map((year) => (
                  <option key={year}>{year}</option>
                ))}
              </select>
            </Field>

            <div className="flex flex-col justify-center border-b border-line px-5 py-3 sm:col-span-2 sm:border-b-0 lg:col-span-1">
              <label
                htmlFor="parca-arama"
                className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-muted-foreground"
              >
                Parça Adı veya OEM Kodu
              </label>
              <input
                id="parca-arama"
                name="parca"
                maxLength={120}
                type="search"
                placeholder="Örn: 0 986 494 204"
                className="mt-1 w-full bg-transparent text-[15px] font-medium text-carbon placeholder:text-metallic focus:outline-none"
              />
            </div>

            <div className="flex items-center p-4 sm:col-span-2 lg:col-span-1 lg:p-3">
              <button
                type="submit"
                className="inline-flex h-12 w-full items-center justify-center gap-2.5 whitespace-nowrap bg-racing px-6 font-display text-[16px] font-bold uppercase tracking-[0.09em] text-white transition-colors hover:bg-[#c41c21] lg:h-[52px]"
              >
                <Search className="size-[18px]" aria-hidden="true" />
                Parça Ara
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  )
}
