import 'server-only'
import { z } from 'zod'
import type { Inquiry } from './contact'
import { site } from './site'
const settings = z.object({
  RESEND_API_KEY: z.string().trim().min(10).max(512).regex(/^[!-~]+$/),
  CONTACT_FROM: z.email(),
  CONTACT_TO: z.email(),
})
export function mailSettings() {
  if (
    process.env.CONTACT_ENABLED !== 'true' ||
    (process.env.VERCEL === '1' && process.env.VERCEL_ENV !== 'production') ||
    process.env.NEXT_PUBLIC_ENVIRONMENT !== 'production' ||
    !site.verified
  ) return undefined
  return settings.safeParse({
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    CONTACT_FROM: process.env.CONTACT_FROM,
    CONTACT_TO: process.env.CONTACT_TO,
  }).data
}
export async function deliver(data: Inquiry, key: string, config: z.infer<typeof settings>) {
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
    signal: AbortSignal.timeout(8000),
  })
  if (!response.ok) throw new Error('Gönderim başarısız')
  const { id } = z.object({ id: z.uuid() }).parse(await response.json())
  try {
    const status = await fetch(endpoint + '/' + id, {
      headers: { Authorization },
      cache: 'no-store',
      redirect: 'error',
      signal: AbortSignal.timeout(3000),
    })
    if (!status.ok) return 'pending'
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
