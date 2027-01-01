'use client'

import { contact } from '@/lib/contact'
import { useRef, useState, useSyncExternalStore, type FormEvent } from 'react'
import { CircleCheck, Phone, Send } from 'lucide-react'
import { WhatsAppIcon } from '@/components/icons'
import { site, whatsappLink } from '@/lib/taxonomy'
import { btnOutlineDark, btnRed } from '@/lib/styles'

const fieldClass =
  'h-12 w-full border border-line bg-card px-4 text-[15px] text-carbon transition-colors placeholder:text-metallic focus:border-racing focus:shadow-[inset_0_0_0_1px_var(--racing)] focus:outline-none'
const labelClass =
  'block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground'

const subscribe = () => () => {}

export function ContactForm({ enabled }: { enabled: boolean }) {
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false)
  const [sent, setSent] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const requestKey = useRef('')
  const submitting = useRef(false)
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!hydrated || submitting.current) return
    const form = event.currentTarget
    const values = Object.fromEntries(new FormData(form))
    const parsed = contact.safeParse(values)
    if (!parsed.success) {
      const issue = parsed.error.issues[0]
      setError(issue.message)
      form.querySelector<HTMLElement>('[name="' + String(issue.path[0]) + '"]')?.focus()
      return
    }
    if (!enabled) {
      setSent('demo')
      return
    }
    submitting.current = true
    setBusy(true)
    setError('')
    try {
      requestKey.current ||= crypto.randomUUID()
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Idempotency-Key': requestKey.current },
        body: JSON.stringify(values),
        signal: AbortSignal.timeout(15000),
      })
      const { state } = await response.json()
      if (
        (response.status === 200 && state === 'delivered') ||
        (response.status === 202 && state === 'pending') ||
        (response.status === 503 && state === 'demo')
      ) {
        setSent(state)
        requestKey.current = ''
      } else if (response.status === 429)
        setError('Çok fazla deneme yaptınız. Bir dakika sonra tekrar deneyin.')
      else throw new Error()
    } catch {
      setError('Teslimat doğrulanamadı. Tekrar deneyin veya WhatsApp ile ulaşın.')
    } finally {
      setBusy(false)
      submitting.current = false
    }
  }
  if (sent) {
    return (
      <div role="status" className="relative border border-line bg-card p-6 sm:p-8">
        <span className="absolute inset-x-0 top-0 h-[3px] bg-racing" aria-hidden="true" />
        <CircleCheck className="size-10 text-racing" strokeWidth={1.4} aria-hidden="true" />
        <h3 className="mt-4 font-display text-[30px] font-bold uppercase leading-none text-carbon">
          {sent === 'demo'
            ? 'Mesajınız gönderilmedi'
            : sent === 'delivered'
              ? 'Mesajınız teslim edildi'
              : 'Teslimat bekleniyor'}
        </h3>
        <p className="mt-3 max-w-md text-[14.5px] leading-relaxed text-muted-foreground">
          {sent === 'demo'
            ? 'Bu bir tanıtım formudur; bilgileriniz kaydedilmez ve hiçbir yere iletilmez. Parça talebiniz için bize WhatsApp veya telefonla hemen ulaşabilirsiniz.'
            : sent === 'pending'
              ? 'E-posta hizmeti talebi aldı. Teslimat henüz doğrulanmadı.'
              : 'Talebiniz için teşekkür ederiz.'}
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
          onClick={() => setSent('')}
          className="mt-5 text-[13px] font-medium text-muted-foreground underline underline-offset-4 transition-colors hover:text-carbon"
        >
          Formu tekrar doldur
        </button>
      </div>
    )
  }

  return (
    <form
      method="post"
      noValidate
      aria-busy={busy}
      onInput={() => {
        requestKey.current = ''
        setError('')
      }}
      onSubmit={handleSubmit}
      className="grid gap-4 sm:grid-cols-2"
    >
      <input name="website" hidden tabIndex={-1} autoComplete="off" />
      <div>
        <label htmlFor="ad-soyad" className={labelClass}>
          Ad Soyad
        </label>
        <input
          id="ad-soyad"
          name="ad"
          disabled={!hydrated} readOnly={busy}
          maxLength={100}
          aria-describedby={error ? 'form-error' : undefined}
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
          disabled={!hydrated} readOnly={busy}
          maxLength={30}
          aria-describedby={error ? 'form-error' : undefined}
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
          disabled={!hydrated} readOnly={busy}
          maxLength={254}
          aria-describedby={error ? 'form-error' : undefined}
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
          disabled={!hydrated} readOnly={busy}
          maxLength={120}
          aria-describedby={error ? 'form-error' : undefined}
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
          disabled={!hydrated} readOnly={busy}
          maxLength={2000}
          aria-describedby={error ? 'form-error' : undefined}
          rows={5}
          required
          placeholder="Aracınızın marka, model ve yıl bilgisini paylaşın."
          className="mt-2 w-full resize-y border border-line bg-card px-4 py-3 text-[15px] leading-relaxed text-carbon transition-colors placeholder:text-metallic focus:border-racing focus:shadow-[inset_0_0_0_1px_var(--racing)] focus:outline-none"
        />
      </div>

      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <button disabled={!hydrated || busy} type="submit" className={btnRed}>
          {busy ? 'Gönderiliyor…' : enabled ? 'Mesajı Gönder' : 'Mesajı Hazırla'}
          <Send className="size-[17px]" aria-hidden="true" />
        </button>
        <p className="max-w-xs text-[12px] leading-relaxed text-muted-foreground">
          {enabled
            ? 'Bilgileriniz talebinizi yanıtlamak için e-posta ile iletilir.'
            : 'Bu bir tanıtım formudur; bilgileriniz kaydedilmez.'}
        </p>
      </div>
      {error && (
        <p role="alert" id="form-error" className="sm:col-span-2 text-sm">
          {error}{' '}
          <a className="underline" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
        </p>
      )}
    </form>
  )
}
