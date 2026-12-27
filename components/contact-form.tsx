'use client'

import { useState, type FormEvent } from 'react'
import { CircleCheck, Phone, Send } from 'lucide-react'
import { WhatsAppIcon } from '@/components/icons'
import { site, whatsappLink } from '@/lib/data'
import { btnOutlineDark, btnRed } from '@/lib/styles'

const fieldClass =
  'h-12 w-full border border-line bg-card px-4 text-[15px] text-carbon transition-colors placeholder:text-metallic focus:border-racing focus:shadow-[inset_0_0_0_1px_var(--racing)] focus:outline-none'
const labelClass = 'block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground'

export function ContactForm() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSent(true)
  }

  if (sent) {
    return (
      <div
        role="status"
        className="relative border border-line bg-card p-6 sm:p-8"
      >
        <span className="absolute inset-x-0 top-0 h-[3px] bg-racing" aria-hidden="true" />
        <CircleCheck className="size-10 text-racing" strokeWidth={1.4} aria-hidden="true" />
        <h3 className="mt-4 font-display text-[30px] font-bold uppercase leading-none text-carbon">
          Mesajınız gönderilmedi
        </h3>
        <p className="mt-3 max-w-md text-[14.5px] leading-relaxed text-muted-foreground">
          Bu bir tanıtım formudur; bilgileriniz kaydedilmez ve hiçbir yere iletilmez. Parça
          talebiniz için bize WhatsApp veya telefonla hemen ulaşabilirsiniz.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={btnRed}>
            <WhatsAppIcon className="size-[17px]" />
            {"WhatsApp'tan Yaz"}
          </a>
          <a href={site.phoneHref} className={btnOutlineDark}>
            <Phone className="size-[17px]" aria-hidden="true" />
            Hemen Ara
          </a>
        </div>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-5 text-[13px] font-medium text-muted-foreground underline underline-offset-4 transition-colors hover:text-carbon"
        >
          Formu tekrar doldur
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
      <div>
        <label htmlFor="ad-soyad" className={labelClass}>
          Ad Soyad
        </label>
        <input
          id="ad-soyad"
          name="ad"
          type="text"
          autoComplete="name"
          required
          placeholder="Adınız ve soyadınız"
          className={`mt-2 ${fieldClass}`}
        />
      </div>

      <div>
        <label htmlFor="telefon" className={labelClass}>
          Telefon
        </label>
        <input
          id="telefon"
          name="telefon"
          type="tel"
          autoComplete="tel"
          required
          placeholder="05xx xxx xx xx"
          className={`mt-2 ${fieldClass}`}
        />
      </div>

      <div>
        <label htmlFor="eposta" className={labelClass}>
          E-posta
        </label>
        <input
          id="eposta"
          name="eposta"
          type="email"
          autoComplete="email"
          placeholder="ornek@eposta.com"
          className={`mt-2 ${fieldClass}`}
        />
      </div>

      <div>
        <label htmlFor="konu" className={labelClass}>
          Parça / OEM Kodu
        </label>
        <input
          id="konu"
          name="konu"
          type="text"
          placeholder="Örn: 0 986 494 204"
          className={`mt-2 ${fieldClass}`}
        />
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="mesaj" className={labelClass}>
          Mesajınız
        </label>
        <textarea
          id="mesaj"
          name="mesaj"
          rows={5}
          required
          placeholder="Aracınızın marka, model ve yıl bilgisini paylaşın."
          className="mt-2 w-full resize-y border border-line bg-card px-4 py-3 text-[15px] leading-relaxed text-carbon transition-colors placeholder:text-metallic focus:border-racing focus:shadow-[inset_0_0_0_1px_var(--racing)] focus:outline-none"
        />
      </div>

      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" className={btnRed}>
          Mesajı Hazırla
          <Send className="size-[17px]" aria-hidden="true" />
        </button>
        <p className="max-w-xs text-[12px] leading-relaxed text-muted-foreground">
          Bu bir tanıtım formudur; bilgileriniz kaydedilmez.
        </p>
      </div>
    </form>
  )
}
