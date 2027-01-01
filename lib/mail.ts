import 'server-only'
import { z } from 'zod'
import { contactTimeouts, type Inquiry } from './contact'
import { isVerifiedProduction } from './deployment'
import { reportIncident } from './incidents'

let retryAt = 0

export class MailRateLimit extends Error {
  constructor(readonly seconds: number) {
    super('E-posta hizmeti geçici olarak sınırlandı')
  }
}

function pauseDelivery(response: Response) {
  const now = Date.now()
  const value = response.headers.get('retry-after')?.trim() ?? ''
  const seconds = /^\d+$/.test(value) ? Number(value) : (Date.parse(value) - now) / 1000
  const delay = Number.isFinite(seconds) ? Math.min(3600, Math.max(1, Math.ceil(seconds))) : 60
  retryAt = Math.max(retryAt, now + delay * 1000)
}

const settings = z.object({
  RESEND_API_KEY: z.string().trim().min(10).max(512).regex(/^[!-~]+$/),
  CONTACT_FROM: z.email(),
  CONTACT_TO: z.email(),
})
export function mailSettings() {
  if (process.env.CONTACT_ENABLED !== 'true' || !isVerifiedProduction()) return undefined
  const config = settings.safeParse({
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    CONTACT_FROM: process.env.CONTACT_FROM,
    CONTACT_TO: process.env.CONTACT_TO,
  })
  if (!config.success) reportIncident('mail_configuration')
  return config.data
}
export async function deliver(data: Inquiry, key: string, config: z.infer<typeof settings>) {
  const remaining = retryAt - Date.now()
  if (remaining > 0) throw new MailRateLimit(Math.ceil(remaining / 1000))
  const endpoint = 'https://api.resend.com/emails'
  const Authorization = 'Bearer ' + config.RESEND_API_KEY
  const response = await fetch(endpoint, {
    method: 'POST',
    cache: 'no-store',
    redirect: 'error',
    headers: { Authorization, 'Content-Type': 'application/json', 'Idempotency-Key': key },
    body: JSON.stringify({
      from: config.CONTACT_FROM,
      to: [config.CONTACT_TO],
      subject: 'Yedek parça talebi',
      reply_to: data.eposta || undefined,
      text: [data.ad, data.telefon, data.eposta, data.konu, data.mesaj].join('\n'),
    }),
    signal: AbortSignal.timeout(contactTimeouts.delivery),
  })
  if (!response.ok) {
    if (response.status === 429) pauseDelivery(response)
    await response.body?.cancel()
    if (response.status === 429) {
      throw new MailRateLimit(Math.max(1, Math.ceil((retryAt - Date.now()) / 1000)))
    }
    throw new Error('Gönderim başarısız')
  }
  const { id } = z.object({ id: z.uuid() }).parse(await response.json())
  try {
    const status = await fetch(endpoint + '/' + id, {
      headers: { Authorization },
      cache: 'no-store',
      redirect: 'error',
      signal: AbortSignal.timeout(contactTimeouts.receipt),
    })
    if (!status.ok) {
      if (status.status === 429) pauseDelivery(status)
      await status.body?.cancel()
      return 'pending'
    }
    const receipt = z.object({ id: z.literal(id), last_event: z.string() }).safeParse(await status.json())
    if (!receipt.success) return 'pending'
    const event = receipt.data.last_event
    if (event === 'delivered') return 'delivered'
    if (['failed', 'bounced', 'suppressed', 'canceled'].includes(event)) return 'failed'
  } catch {
    return 'pending'
  }
  return 'pending'
}
