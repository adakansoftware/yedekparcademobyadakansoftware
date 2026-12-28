import type { ReactNode } from 'react'
import Link from '@/components/site-link'
import { ChevronRight } from 'lucide-react'

type PageHeroProps = {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  crumb: string
  children?: ReactNode
}

export function PageHero({ eyebrow, title, description, crumb, children }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden border-b border-white/10 bg-carbon text-industrial">
      <div className="tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute right-0 top-0 hidden h-full w-[32%] lg:block"
        aria-hidden="true"
      >
        <div className="slash-stripes absolute right-[108px] top-0 h-full w-16 text-racing/25" />
        <div className="absolute right-10 top-0 h-full w-px bg-white/10" />
        <div className="absolute bottom-10 right-12 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-metallic">
          <span className="h-px w-8 bg-racing" />
          Adakan Yedek Parça
        </div>
      </div>

      <div className="wrap relative py-12 md:py-16 lg:py-20">
        <nav aria-label="Sayfa yolu">
          <ol className="flex flex-wrap items-center gap-1.5 text-[12px] text-metallic">
            <li>
              <Link href="/" className="transition-colors hover:text-industrial">
                Ana Sayfa
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="size-3.5 text-metallic/60" />
            </li>
            <li aria-current="page" className="text-industrial/90">
              {crumb}
            </li>
          </ol>
        </nav>

        <p className="mt-8 flex items-center gap-3">
          <span className="h-[2px] w-8 bg-racing" aria-hidden="true" />
          <span className="text-[11.5px] font-semibold uppercase tracking-[0.24em] text-racing-bright">
            {eyebrow}
          </span>
        </p>

        <h1 className="mt-4 max-w-4xl text-balance font-display text-[44px] font-extrabold uppercase leading-[0.9] tracking-[-0.005em] sm:text-6xl lg:text-[76px]">
          {title}
        </h1>

        {description ? (
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-metallic sm:text-base">
            {description}
          </p>
        ) : null}

        {children ? <div className="mt-8">{children}</div> : null}
      </div>
    </section>
  )
}
