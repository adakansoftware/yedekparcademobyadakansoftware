import test from 'node:test'
import assert from 'node:assert/strict'
import { POST } from '../app/api/contact/route'
import { site } from '../lib/site'
import { clientTimeoutMs, contactFailure, contactTimeouts } from '../lib/contact'

test('Form süresi ve yeniden deneme mesajları sunucu ile tutarlı', () => {
  assert.ok(clientTimeoutMs > contactTimeouts.upload + contactTimeouts.delivery + contactTimeouts.receipt)
  assert.match(contactFailure(429, '7'), /7 saniye/)
  assert.match(contactFailure(503, '12'), /12 saniye/)
  assert.doesNotMatch(contactFailure(503, 'invalid'), /invalid/)
  assert.match(contactFailure(0, null), /doğrulanamadı/)
})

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
  process.env.VERCEL_ENV = 'production'
  delete process.env.RESEND_API_KEY
  const transport = t.mock.method(globalThis, 'fetch', async () => {
    throw new Error('offline')
  })
  assert.equal((await send(body, 'https://example.invalid')).status, 403)
  assert.equal((await send({ ...body, website: 'trap' })).status, 422)
  for (const invalid of [{ ad: 'Ali\u0000Can' }, { konu: 'Parça\nBaşka satır' },
    { konu: 'Bir\u2028İki' }, { mesaj: 'Bozuk\ud800' }]) {
    assert.equal((await send({ ...body, ...invalid })).status, 422)
  }
  assert.equal((await send({ ...body, mesaj: 'Yağ filtresi\nAracım için 🚗' })).status, 503)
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
  await t.test('Önizleme ortamı üretim ayarlarıyla bile e-posta göndermez', async () => {
    process.env.VERCEL_ENV = 'preview'
    const response = await send(body)
    process.env.VERCEL_ENV = 'production'
    assert.equal(response.status, 503)
    assert.equal(transport.mock.callCount(), 0)
  })
  assert.equal((await send(body)).status, 502)
  transport.mock.mockImplementation(async () => new Response(null, { status: 401 }))
  assert.equal((await send(body)).status, 502)
  let event = 'queued'
  const id = crypto.randomUUID()
  await t.test('Sağlayıcı hata yanıtları okunmadan kapatılır ve istemciye sızmaz', async () => {
    for (const accepted of [false, true]) {
      let cancelled = false
      transport.mock.mockImplementation(async (_url: unknown, options?: RequestInit) => {
        if (accepted && options?.method === 'POST') return Response.json({ id })
        const stream = new ReadableStream<Uint8Array>({
          start(controller) {
            controller.enqueue(new TextEncoder().encode('internal provider details'))
          },
          cancel() { cancelled = true },
        })
        return new Response(stream, { status: 503 })
      })
      const response = await send(body)
      assert.equal(cancelled, true)
      assert.equal(response.status, accepted ? 202 : 502)
      assert.deepEqual(await response.json(), { state: accepted ? 'pending' : 'failed' })
    }
  })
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
  await t.test('Aynı anahtarla çakışan istekler tek gönderim yapar', async () => {
    const key = crypto.randomUUID()
    let attempts = 0
    transport.mock.mockImplementation(async (_url: unknown, options?: RequestInit) => {
      if (options?.method === 'POST') {
        attempts++
        await new Promise(resolve => setTimeout(resolve, 20))
        return Response.json({ id })
      }
      return Response.json({ id, last_event: 'delivered' })
    })
    const responses = await Promise.all([
      send(body, site.origin, key),
      send({ ...body, telefon: '+905320000000' }, site.origin, key),
      send({ ...body, mesaj: 'Başka talep' }, site.origin, key),
    ])
    assert.equal(attempts, 1)
    assert.deepEqual(responses.map(r => r.status), [200, 200, 409])
    assert.deepEqual(await responses[1].json(), { state: 'delivered' })
    assert.equal(responses[2].headers.get('cache-control'), 'no-store')
  })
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
  await t.test('Gönderim kapasitesi hatadan sonra serbest kalır', async () => {
    let release!: () => void
    const gate = new Promise<void>(resolve => { release = resolve })
    transport.mock.mockImplementation(async () => {
      await gate
      throw new Error('offline')
    })
    const pending = Array.from({ length: 33 }, () => send(body))
    await new Promise(resolve => setImmediate(resolve))
    release()
    const responses = await Promise.all(pending)
    assert.equal(responses.filter(r => r.status === 502).length, 32)
    assert.equal(responses.filter(r => r.status === 503).length, 1)
    assert.equal((await send(body)).status, 502)
  })
  await t.test('Yarım kalan ve aşırı büyük istekler sağlayıcıya ulaşmaz', async context => {
    context.mock.timers.enable({ apis: ['setTimeout'] })
    const before = transport.mock.callCount()
    for (const reason of ['abort', 'timeout', 'size', 'encoding']) {
      const controller = new AbortController()
      let cancelled = false
      const stream = new ReadableStream<Uint8Array>({
        start(source) {
          if (reason === 'size') {
            source.enqueue(new Uint8Array(16384).fill(32))
            source.enqueue(new Uint8Array([32]))
          }
          if (reason === 'encoding') source.enqueue(new Uint8Array([255]))
        },
        cancel() { cancelled = true },
      })
      const init = {
        method: 'POST', body: stream, duplex: 'half', signal: controller.signal,
        headers: {
          origin: site.origin, 'content-type': 'application/json',
          'idempotency-key': crypto.randomUUID(), 'x-vercel-forwarded-for': '192.0.2.249',
        },
      }
      const pending = POST(new Request(site.origin + '/api/contact', init))
      if (reason === 'abort') controller.abort()
      if (reason === 'timeout') context.mock.timers.tick(10000)
      const response = await pending
      assert.equal(response.status, reason === 'size' ? 413 : reason === 'encoding' ? 400 : 408)
      assert.equal(cancelled, true)
    }
    assert.equal(transport.mock.callCount(), before)
  })
  await t.test('Bekleyen form okumaları sınırlanır ve iptalden sonra kapasite geri döner', async () => {
    const controllers = Array.from({ length: 65 }, () => new AbortController())
    let cancelled = 0
    const requests = controllers.map((controller, index) => {
      const init = {
        method: 'POST',
        signal: controller.signal,
        duplex: 'half',
        body: new ReadableStream({ cancel() { cancelled++ } }),
        headers: {
          origin: site.origin,
          'content-type': 'application/json',
          'idempotency-key': crypto.randomUUID(),
          'x-vercel-forwarded-for': '198.51.100.' + (index + 1),
        },
      }
      return POST(new Request(site.origin + '/api/contact', init))
    })
    for (const controller of controllers) controller.abort()
    const responses = await Promise.all(requests)
    assert.equal(responses.filter(response => response.status === 408).length, 64)
    assert.equal(responses[64].status, 503)
    assert.equal(responses[64].headers.get('retry-after'), '1')
    assert.equal(cancelled, 65)
    assert.equal((await send({})).status, 422)
  })
  await t.test('Sağlayıcı kota süresince yeni gönderim yapılmaz', async context => {
    let now = Date.now()
    context.mock.method(Date, 'now', () => now)
    let calls = 0
    transport.mock.mockImplementation(async (_url: unknown, options?: RequestInit) => {
      calls++
      if (calls === 1) return new Response(null, { status: 429, headers: { 'Retry-After': '12' } })
      if (options?.method === 'POST') return Response.json({ id })
      if (calls === 3) return new Response(null, {
        status: 429, headers: { 'Retry-After': new Date(now + 5000).toUTCString() },
      })
      return Response.json({ id, last_event: 'delivered' })
    })
    const first = await send(body)
    assert.equal(first.status, 503)
    assert.equal(first.headers.get('retry-after'), '12')
    now += 11001
    assert.equal((await send(body)).headers.get('retry-after'), '1')
    assert.equal(calls, 1)
    now += 999
    assert.equal((await send(body)).status, 202)
    assert.equal((await send(body)).headers.get('retry-after'), '5')
    assert.equal(calls, 3)
    now += 5000
    assert.equal((await send(body)).status, 200)
  })
  process.env.VERCEL = '0'
  const start = Date.now()
  let elapsed = 0
  t.mock.method(Date, 'now', () => start + elapsed)
  for (let i = 0; i < 5; i++) assert.equal((await send({})).status, 422)
  const limited = await send({})
  assert.equal(limited.status, 429)
  assert.equal(limited.headers.get('retry-after'), '60')
  elapsed = 30_100
  assert.equal((await send({})).headers.get('retry-after'), '30')
  elapsed = 59_999
  const last = await send({})
  assert.equal(last.status, 429)
  assert.equal(last.headers.get('retry-after'), '1')
  elapsed = 60_000
  const reset = await send({})
  assert.equal(reset.status, 422)
  assert.equal(reset.headers.has('retry-after'), false)
})
