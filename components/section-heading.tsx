import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type SectionHeadingProps = {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  action?: ReactNode
  tone?: 'light' | 'dark'
  className?: string
  id?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  tone = 'light',
  className,
  id,
}: SectionHeadingProps) {
  const dark = tone === 'dark'

  return (
    <div
      className={cn(
        'flex flex-col gap-6 md:flex-row md:items-end md:justify-between',
        className,
      )}
    >
      <div className="max-w-3xl">
        <p className="flex items-center gap-3">
          <span className="h-[2px] w-8 bg-racing" aria-hidden="true" />
          <span
            className={cn(
              'text-[11.5px] font-semibold uppercase tracking-[0.24em]',
              dark ? 'text-racing-bright' : 'text-racing',
            )}
          >
            {eyebrow}
          </span>
        </p>
        <h2
          id={id}
          className={cn(
            'mt-4 text-balance font-display text-[38px] font-extrabold uppercase leading-[0.92] tracking-[-0.005em] sm:text-5xl lg:text-[56px]',
            dark ? 'text-industrial' : 'text-carbon',
          )}
        >
          {title}
        </h2>
        {description ? (
          <p
            className={cn(
              'mt-4 max-w-xl text-[15px] leading-relaxed',
              dark ? 'text-metallic' : 'text-muted-foreground',
            )}
          >
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  )
}
