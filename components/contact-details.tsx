import type { ReactNode } from 'react'
import { Clock, Mail, MapPin, Navigation, Phone, type LucideIcon } from 'lucide-react'
import { site } from '@/lib/taxonomy'
import { btnDark } from '@/lib/styles'
import { cn } from '@/lib/utils'

type Row = { icon: LucideIcon; label: string; value: ReactNode }

const rows: Row[] = [
  {
    icon: MapPin,
    label: 'Adres',
    value: (
      <>
        {site.addressLine1}
        <br />
        {site.addressLine2}
      </>
    ),
  },
  {
    icon: Phone,
    label: 'Telefon',
    value: (
      <a href={site.phoneHref} className="transition-colors hover:text-racing">
        {site.phoneDisplay}
      </a>
    ),
  },
  {
    icon: Mail,
    label: 'E-posta',
    value: (
      <a href={`mailto:${site.email}`} className="break-all transition-colors hover:text-racing">
        {site.email}
      </a>
    ),
  },
  {
    icon: Clock,
    label: 'Çalışma Saatleri',
    value: (
      <>
        {site.hours}
        <span className="mt-1 block text-[12.5px] font-normal text-muted-foreground">
          {site.closed}
        </span>
      </>
    ),
  },
]

export function ContactDetails({
  className,
  showDirections = true,
  children,
}: {
  className?: string
  showDirections?: boolean
  children?: ReactNode
}) {
  return (
    <div className={cn(className)}>
      <div>
        {rows.map((row) => {
          const Icon = row.icon
          return (
            <div key={row.label} className="flex gap-4 border-b border-line py-4 first:border-t">
              <span className="flex size-11 shrink-0 items-center justify-center border border-line bg-card text-racing">
                <Icon className="size-[18px]" strokeWidth={1.6} aria-hidden="true" />
              </span>
              <dl className="min-w-0 pt-0.5">
                <dt className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  {row.label}
                </dt>
                <dd className="mt-1 text-[15px] font-medium leading-snug text-carbon">
                  {row.value}
                </dd>
              </dl>
            </div>
          )
        })}
      </div>

      {showDirections || children ? (
        <div className="mt-7 flex flex-wrap items-center gap-3">
          {showDirections ? (
            <a
              href={site.directionsHref}
              target="_blank"
              rel="noopener noreferrer"
              className={btnDark}
            >
              Yol Tarifi Al
              <Navigation className="size-[17px]" aria-hidden="true" />
            </a>
          ) : null}
          {children}
        </div>
      ) : null}
    </div>
  )
}
