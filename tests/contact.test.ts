import test from 'node:test'
import assert from 'node:assert/strict'
import { POST } from '../app/api/contact/route'
import { site } from '../lib/site'

const body = {
  ad: 'Test ad',
  telefon: '05320000000',
  eposta: '',
  website: '',
  konu: '',
  mesaj: 'Deneme',
}
let client = 0
const send = (data: unknown, origin = site.origin, key = crypto.randomUUID(), ip = '192.0.2.' + ++client) =>
  POST(
    new Request(site.origin + '/api/contact', {
      method: 'POST',
      headers: {
        origin,
        'content-type': 'application/json',
        'idempotency-key': key,
        'x-vercel-forwarded-for': ip,
      },
      body: JSON.stringify(data),
    }),
  )
test('Teslimat ve koruma mekanizmaları', async (t) => {
  const originalVerified = site.verified
  const environment = { ...process.env }
  t.after(() => {
    site.verified = originalVerified
    process.env = environment
  })
  process.env.VERCEL = '1'
  delete process.env.RESEND_API_KEY
  const transport = t.mock.method(globalThis, 'fetch', async () => {
    throw new Error('offline')
  })
  assert.equal((await send(body, 'https://example.invalid')).status, 403)
  assert.equal((await send({ ...body, website: 'trap' })).status, 422)
  assert.equal((await send({ ...body, mesaj: 'a'.repeat(17000) })).status, 413)
  assert.equal((await send(body)).status, 503)
  assert.equal(transport.mock.callCount(), 0)
  Object.assign(process.env, {
    RESEND_API_KEY: 'mock-only-key',
    CONTACT_FROM: 'from@example.org',
    CONTACT_TO: 'to@example.org',
  })
  process.env.CONTACT_ENABLED = 'true'
  site.verified = true
  process.env.NEXT_PUBLIC_ENVIRONMENT = 'demo'
  assert.equal((await send(body)).status, 503)
  process.env.NEXT_PUBLIC_ENVIRONMENT = 'production'
  process.env.CONTACT_ENABLED = 'false'
  assert.equal((await send(body)).status, 503)
  process.env.CONTACT_ENABLED = 'true'
  site.verified = false
  assert.equal((await send(body)).status, 503)
  assert.equal(transport.mock.callCount(), 0)
  site.verified = true
  assert.equal((await send(body)).status, 502)
  transport.mock.mockImplementation(async () => new Response(null, { status: 401 }))
  assert.equal((await send(body)).status, 502)
  let event = 'queued'
  const id = crypto.randomUUID()
  let statusId = id
  transport.mock.mockImplementation(async (url: unknown) => {
    if (url === 'https://api.resend.com/emails') return Response.json({ id })
    assert.equal(url, 'https://api.resend.com/emails/' + id)
    return Response.json({ id: statusId, last_event: event })
  })
  assert.equal((await send(body)).status, 202)
  event = 'delivered'
  assert.equal((await send(body)).status, 200)
  statusId = crypto.randomUUID()
  assert.equal((await send(body)).status, 202)
  statusId = id
  event = 'bounced'
  assert.equal((await send(body)).status, 502)
  await t.test('Eşzamanlı istekler, bağlantı kaybı ve aynı anahtarla tekrar', async () => {
    const keys: string[] = []
    let offline = true
    transport.mock.mockImplementation(async (_url: unknown, options?: RequestInit) => {
      if (options?.method === 'POST') {
        keys.push(new Headers(options.headers).get('idempotency-key') || '')
        await new Promise(resolve => setTimeout(resolve, 10))
        if (offline) throw new TypeError('offline')
        return Response.json({ id })
      }
      throw new DOMException('timeout', 'TimeoutError')
    })
    const requests = Array.from({ length: 10 }, () => crypto.randomUUID())
    const responses = await Promise.all(requests.map(key => send(body, site.origin, key, '192.0.2.250')))
    assert.equal(responses.filter(r => r.status === 429).length, 5)
    assert.equal(responses.filter(r => r.status === 502).length, 5)
    assert.deepEqual(new Set(keys), new Set(requests.slice(0, 5)))
    offline = false
    const retry = await send(body, site.origin, requests[0])
    assert.equal(keys.length, 6)
    assert.equal(keys.at(-1), requests[0])
    assert.equal(retry.status, 202)
    assert.deepEqual(await retry.json(), { state: 'pending' })
  })
  process.env.VERCEL = '0'
  const start = Date.now()
  let elapsed = 0
  t.mock.method(Date, 'now', () => start + elapsed)
  for (let i = 0; i < 5; i++) assert.equal((await send({})).status, 422)
  assert.equal((await send({})).status, 429)
  elapsed = 59_999
  assert.equal((await send({})).status, 429)
  elapsed = 60_000
  assert.equal((await send({})).status, 422)
})
