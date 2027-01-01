import { z } from 'zod'

export const contactTimeouts = { upload: 10_000, delivery: 8_000, receipt: 3_000 }
export const clientTimeoutMs = Object.values(contactTimeouts).reduce((a, b) => a + b, 5_000)

export function contactFailure(status: number, retryAfter: string | null) {
  if (status === 429 || status === 503) {
    const seconds = Number(retryAfter)
    const reason = status === 429 ? 'Çok fazla deneme yaptınız.' : 'Hizmet şu anda meşgul.'
    if (Number.isInteger(seconds) && seconds > 0 && seconds <= 3600)
      return reason + ' ' + seconds + ' saniye sonra tekrar deneyin.'
    return reason + ' Lütfen daha sonra tekrar deneyin.'
  }
  if (status === 408) return 'İstek zaman aşımına uğradı. Lütfen tekrar deneyin.'
  if (status === 422) return 'Lütfen form bilgilerini kontrol edin.'
  return 'Teslimat doğrulanamadı. Tekrar deneyin veya WhatsApp ile ulaşın.'
}

// Single-line fields are also used as separate lines in the plain-text email.
const singleLine = /^[^\p{Cc}\p{Cs}\p{Zl}\p{Zp}]*$/u
const messageText = (value: string) =>
  !/[\p{Cc}\p{Cs}]/u.test(value.replace(/[\r\n\t]/g, ''))

export const contact = z
  .object({
    ad: z
      .string()
      .trim()
      .min(2, 'Adınızı ve soyadınızı yazın.')
      .max(100, 'Ad en fazla 100 karakter olabilir.')
      .regex(singleLine, 'Geçerli bir ad yazın.'),
    telefon: z
      .string()
      .trim()
      .max(30, 'Telefon numarası çok uzun.')
      .transform((v) => v.replace(/[ ()-]/g, ''))
      .pipe(
        z
          .string()
          .regex(/^(?:(?:\+|00)?90|0)?[2345]\d{9}$/, 'Geçerli bir Türkiye telefon numarası yazın.'),
      )
      .transform((v) => '+90' + v.slice(-10)),
    eposta: z
      .string()
      .trim()
      .max(254, 'E-posta adresi çok uzun.')
      .pipe(z.email('Geçerli bir e-posta adresi yazın.').or(z.literal(''))),
    konu: z.string().trim().max(120, 'Konu en fazla 120 karakter olabilir.')
      .regex(singleLine, 'Konuyu tek satırda yazın.'),
    mesaj: z
      .string()
      .trim()
      .min(5, 'En az 5 karakterlik bir mesaj yazın.')
      .max(2000, 'Mesaj en fazla 2000 karakter olabilir.')
      .refine(messageText, 'Mesajınız geçersiz karakter içeriyor.'),
    website: z.literal(''),
  })
  .strict()
export type Inquiry = z.output<typeof contact>
