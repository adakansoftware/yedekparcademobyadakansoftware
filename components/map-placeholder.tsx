import { MapPin } from 'lucide-react'
import { site } from '@/lib/taxonomy'
import { cn } from '@/lib/utils'

const cols = [0, 118, 252, 402, 528, 662, 800]
const rows = [0, 96, 228, 366, 494, 600]
const fills = ['#deded8', '#d5d5cf', '#e4e4de', '#d9d9d3', '#d1d1cb']

type Block = { x: number; y: number; w: number; h: number; fill: string }

const blocks: Block[] = []
for (let r = 0; r < rows.length - 1; r++) {
  for (let c = 0; c < cols.length - 1; c++) {
    blocks.push({
      x: cols[c] + 9,
      y: rows[r] + 9,
      w: cols[c + 1] - cols[c] - 18,
      h: rows[r + 1] - rows[r] - 18,
      fill: fills[(r * 2 + c * 3 + 1) % fills.length],
    })
  }
}

export function MapPlaceholder({ className }: { className?: string }) {
  return (
    <div className={cn('relative overflow-hidden border border-line bg-paper', className)}>
      <svg
        viewBox="0 0 800 600"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label="Adakan Yedek Parça konumunu gösteren stilize harita önizlemesi"
        className="absolute inset-0 size-full"
      >
        <rect width="800" height="600" fill="#f6f6f3" />

        {blocks.map((block, index) => (
          <rect
            key={index}
            x={block.x}
            y={block.y}
            width={block.w}
            height={block.h}
            fill={block.fill}
          />
        ))}

        {/* Highlighted block beside the marker */}
        <rect x="275" y="176" width="102" height="104" fill="#c7c7c0" />
        <rect
          x="289"
          y="190"
          width="74"
          height="76"
          fill="none"
          stroke="#b6b6ae"
          strokeWidth="1.5"
        />

        {/* Main diagonal avenue */}
        <g>
          <path d="M-40 150 L840 430" stroke="#e4e4de" strokeWidth="32" />
          <path d="M-40 150 L840 430" stroke="#fbfbf9" strokeWidth="26" />
          <path d="M-40 150 L840 430" stroke="#d3d3cd" strokeWidth="1.6" strokeDasharray="11 11" />
        </g>

        {/* Roundabout */}
        <g>
          <circle cx="402" cy="286" r="42" fill="#e4e4de" />
          <circle cx="402" cy="286" r="37" fill="#fbfbf9" />
          <circle cx="402" cy="286" r="17" fill="#d2d2cc" />
        </g>

        {/* Street labels */}
        <g
          fill="#8c9096"
          fontSize="10.5"
          fontWeight="600"
          letterSpacing="2.4"
          style={{ fontFamily: 'var(--font-sans)' }}
        >
          <text x="248" y="250" transform="rotate(17.5 248 250)">
            OSB ANA CADDE
          </text>
          <text x="140" y="110">
            12. CADDE
          </text>
          <text x="566" y="596">
            SANAYİ CADDESİ
          </text>
          <text x="34" y="596">
            OSB
          </text>
        </g>

        {/* Location pin — tip anchored on the marker point */}
        <g transform="translate(432 268)">
          <circle r="22" fill="#E32227" opacity="0.3" className="marker-pulse" />
          <ellipse cx="0" cy="1" rx="14" ry="4.5" fill="#111214" opacity="0.18" />
          <path
            d="M0 0C0 0 21 -23 21 -40C21 -53 11.6 -62 0 -62C-11.6 -62 -21 -53 -21 -40C-21 -23 0 0 0 0Z"
            fill="#E32227"
            stroke="#111214"
            strokeWidth="1.5"
          />
          <circle cx="0" cy="-41" r="7.5" fill="#F7F7F5" />
        </g>
      </svg>

      {/* Overlay info card */}
      <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-3 bg-carbon px-4 py-3 text-industrial shadow-[0_18px_34px_-18px_rgba(0,0,0,0.7)] sm:left-6 sm:top-6">
        <span className="flex size-9 shrink-0 items-center justify-center bg-racing">
          <MapPin className="size-[18px]" aria-hidden="true" />
        </span>
        <div>
          <p className="font-display text-[16px] font-bold uppercase leading-none tracking-[0.04em]">
            Adakan Yedek Parça
          </p>
          <p className="mt-1.5 text-[11px] text-metallic">{site.location}</p>
        </div>
      </div>

      <span className="pointer-events-none absolute bottom-4 left-4 bg-industrial/95 px-2.5 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.2em] text-muted-foreground">
        Harita önizleme
      </span>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 right-4 flex size-9 items-center justify-center border border-line bg-industrial font-display text-[12px] font-bold text-carbon"
      >
        K
      </span>
    </div>
  )
}
