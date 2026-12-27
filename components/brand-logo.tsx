import { cn } from '@/lib/utils'

type BrandLogoProps = {
  variant?: 'light' | 'dark'
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

const sizes = {
  sm: { word: 'text-[26px]', sub: 'text-[8.5px]', gap: 'gap-[5px]', rule: 'h-[22px]' },
  md: { word: 'text-[34px]', sub: 'text-[10px]', gap: 'gap-[6px]', rule: 'h-[28px]' },
  lg: { word: 'text-[46px] sm:text-[58px]', sub: 'text-[11px] sm:text-[13px]', gap: 'gap-2', rule: 'h-[38px] sm:h-[48px]' },
}

export function BrandLogo({ variant = 'light', className, size = 'md' }: BrandLogoProps) {
  const s = sizes[size]
  const isLight = variant === 'light'

  return (
    <span
      className={cn('inline-flex select-none flex-col leading-none', s.gap, className)}
      aria-label="Adakan Yedek Parça"
    >
      <span className="flex items-center gap-2">
        <span className={cn('flex flex-col justify-between', s.rule)} aria-hidden="true">
          <span className="block h-[3px] w-[7px] bg-racing" />
          <span className="block h-[3px] w-[4px] bg-racing" />
          <span className="block h-[3px] w-[7px] bg-racing" />
        </span>
        <span
          className={cn(
            'font-display font-black uppercase italic tracking-[-0.015em]',
            s.word,
            isLight ? 'text-industrial' : 'text-carbon',
          )}
          aria-hidden="true"
        >
          Adakan
        </span>
      </span>
      <span
        className={cn(
          'flex items-center gap-[7px] pl-[15px] font-sans font-semibold uppercase',
          s.sub,
          isLight ? 'text-metallic' : 'text-muted-foreground',
        )}
        aria-hidden="true"
      >
        <span className="tracking-[0.42em]">Yedek Parça</span>
      </span>
    </span>
  )
}
