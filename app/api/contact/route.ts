import { isIP } from 'node:net'
import { isDeepStrictEqual } from 'node:util'
import { contact, type Inquiry } from '@/lib/contact'
import { deliver, MailRateLimit, mailSettings } from '@/lib/mail'
import { site } from '@/lib/site'
import { reportIncident } from '@/lib/incidents'
import { z } from 'zod'

const WINDOW_MS = 60_000
const MAX_ATTEMPTS = 5
const MAX_BUCKETS = 4096
const MAX_IN_FLIGHT = 32
const MAX_BODY_READERS = 64
let activeReaders = 0
const BODY_TIMEOUT_MS = 10_000
const inFlight = new Map<string, { inquiry: Inquiry; delivery: ReturnType<typeof deliver> }>()
const buckets = new Map<string, { until: number; count: number }>()
function retryAfterSeconds(key: string) {
  const now = Date.now()
  // Fixed windows expire in insertion order. Hits never extend a window.
  for (const [id, bucket] of buckets) {
    if (bucket.until > now) break
    buckets.delete(id)
  }
  const entry = buckets.get(key)
  if (entry) {
    if (entry.count >= MAX_ATTEMPTS) return Math.ceil((entry.until - now) / 1000)
    entry.count++
    return 0
  }
  if (buckets.size >= MAX_BUCKETS) {
    const oldest = buckets.values().next().value
    if (oldest) return Math.ceil((oldest.until - now) / 1000)
  }
  buckets.set(key, { until: now + WINDOW_MS, count: 1 })
  return 0
}
const result = (state: string, status: number, retryAfter?: number) =>
  Response.json({ state }, {
    status,
    headers: {
      'Cache-Control': 'no-store',
      ...(retryAfter ? { 'Retry-After': String(retryAfter) } : {}),
    },
  })
export async function POST(req: Request) {
  const origin = req.headers.get('origin')
  if (
    origin !== site.origin &&
    !(
      site.domain === 'localhost' &&
      origin === 'http://' + req.headers.get('host') &&
      /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin)
    )
  )
    return result('origin', 403)
  if (req.headers.get('sec-fetch-site') && req.headers.get('sec-fetch-site') !== 'same-origin')
    return result('origin', 403)
  if (
    req.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json' ||
    !['identity', null].includes(req.headers.get('content-encoding'))
  )
    return result('format', 415)
  const ip = process.env.VERCEL === '1' ? req.headers.get('x-vercel-forwarded-for') : null
  const retryAfter = retryAfterSeconds(ip && isIP(ip) ? ip : 'local')
  if (retryAfter) return result('limit', 429, retryAfter)
  const maxBytes = 16 * 1024
  if (Number(req.headers.get('content-length')) > maxBytes) return result('large', 413)
  const key = z.uuid().safeParse(req.headers.get('idempotency-key'))
  if (!key.success || !req.body) return result('invalid', 400)
  if (activeReaders >= MAX_BODY_READERS) {
    reportIncident('contact_capacity')
    void req.body.cancel().catch(() => undefined)
    return result('busy', 503, 1)
  }
  const reader = req.body.getReader()
  activeReaders++
  let timedOut = false
  const cancel = () => { void reader.cancel().catch(() => undefined) }
  const timer = setTimeout(() => {
    timedOut = true
    cancel()
  }, BODY_TIMEOUT_MS)
  req.signal.addEventListener('abort', cancel, { once: true })
  if (req.signal.aborted) cancel()
  let length = 0,
    body = ''
  const decoder = new TextDecoder('utf-8', { fatal: true })
  let raw: unknown
  try {
    while (true) {
      const { value, done } = await reader.read()
      if (timedOut || req.signal.aborted) return result('timeout', 408)
      if (done) break
      length += value.byteLength
      if (length > maxBytes) {
        cancel()
        return result('large', 413)
      }
      body += decoder.decode(value, { stream: true })
    }
    raw = JSON.parse(body + decoder.decode())
  } catch {
    cancel()
    return result('invalid', 400)
  } finally {
    activeReaders--
    clearTimeout(timer)
    req.signal.removeEventListener('abort', cancel)
    reader.releaseLock()
  }
  const parsed = contact.safeParse(raw)
  if (!parsed.success) return result('invalid', 422)
  const config = mailSettings()
  if (!config) return result('demo', 503)
  // Coalesce concurrent retries locally. Resend receives the same key across instances.
  const existing = inFlight.get(key.data)
  if (existing && !isDeepStrictEqual(existing.inquiry, parsed.data)) return result('conflict', 409)
  if (!existing && inFlight.size >= MAX_IN_FLIGHT) {
    reportIncident('contact_capacity')
    return result('busy', 503, 1)
  }
  const delivery = existing?.delivery ?? deliver(parsed.data, key.data, config)
  if (!existing) inFlight.set(key.data, { inquiry: parsed.data, delivery })
  try {
    const state = await delivery
    if (state === 'failed') reportIncident('mail_failure')
    return result(state, state === 'delivered' ? 200 : state === 'pending' ? 202 : 502)
  } catch (error) {
    if (error instanceof MailRateLimit) {
      reportIncident('mail_limit')
      return result('busy', 503, error.seconds)
    }
    reportIncident('mail_failure')
    return result('failed', 502)
  } finally {
    if (!existing) inFlight.delete(key.data)
  }
}
