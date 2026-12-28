import { Phone } from 'lucide-react'
import { WhatsAppIcon } from '@/components/icons'
import { site, whatsappLink } from '@/lib/taxonomy'

export function FloatingActions() {
  return (
    <>
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp'tan bize yazın"
        className="group fixed bottom-20 safe-action right-4 z-40 inline-flex size-13 items-center justify-center bg-racing text-white shadow-[0_16px_36px_-10px_rgba(227,34,39,0.75)] transition-colors hover:bg-[#c41c21] md:bottom-6 md:right-6"
      >
        <WhatsAppIcon className="size-6" />
        <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap bg-carbon px-3 py-2 font-display text-[13px] font-semibold uppercase tracking-[0.1em] text-industrial opacity-0 transition-opacity duration-200 group-hover:opacity-100 md:block">
          WhatsApp&apos;tan Yaz
        </span>
      </a>

      <div className="fixed inset-x-0 bottom-0 safe-bar z-40 grid grid-cols-2 border-t border-white/10 bg-carbon shadow-[0_-12px_30px_-18px_rgba(0,0,0,0.8)] md:hidden">
        <a
          href={site.phoneHref}
          className="inline-flex h-14 items-center justify-center gap-2.5 font-display text-[16px] font-bold uppercase tracking-[0.08em] text-industrial transition-colors active:bg-white/10"
        >
          <Phone className="size-[18px] text-racing-bright" aria-hidden="true" />
          Hemen Ara
        </a>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-14 items-center justify-center gap-2.5 bg-racing font-display text-[16px] font-bold uppercase tracking-[0.08em] text-white transition-colors active:bg-[#c41c21]"
        >
          <WhatsAppIcon className="size-[18px]" />
          WhatsApp
        </a>
      </div>
    </>
  )
}
