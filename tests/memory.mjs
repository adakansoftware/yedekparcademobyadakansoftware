import { fork } from 'node:child_process'
import { once } from 'node:events'
import { createServer } from 'node:http'
import assert from 'node:assert/strict'

// Run against a local production build. No diagnostics endpoint is exposed.
if (process.argv[2] === 'server') {
  const { default: next } = await import('next')
  const app = next({ dev: false, hostname: '127.0.0.1' })
  await app.prepare()
  const server = createServer(app.getRequestHandler())
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  process.on('message', () => {
    global.gc()
    const { rss, heapUsed, external } = process.memoryUsage()
    process.send({ rss, heapUsed, external })
  })
  process.send(server.address().port)
} else {
  const child = fork(new URL(import.meta.url), ['server'], {
    execArgv: ['--expose-gc'],
    env: { ...process.env, NODE_ENV: 'production', NEXT_TELEMETRY_DISABLED: '1' },
  })
  const timeout = AbortSignal.timeout(240000)
  const samples = []
  const durations = []
  const mib = 1024 * 1024
  const median = values => [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)]
  async function receive() {
    const [value] = await once(child, 'message', { signal: timeout })
    return value
  }
  try {
    const port = await receive()
    assert.ok(Number.isInteger(port))
    const routes = ['/', '/iletisim', '/urunler?parca=fren', '/urunler/bosch-on-fren-balatasi']
    for (let batch = 0; batch <= 10; batch++) {
      for (let i = 0; i < 25; i++) {
        await Promise.all(routes.map(async path => {
          const start = performance.now()
          const res = await fetch('http://127.0.0.1:' + port + path, { signal: timeout, redirect: 'error' })
          assert.equal(res.status, 200)
          await res.arrayBuffer()
          if (batch > 0) durations.push(performance.now() - start)
        }))
      }
      const reading = receive()
      child.send('sample')
      const sample = await reading
      samples.push(sample)
      console.log(JSON.stringify({ requests: (batch + 1) * 100, ...sample }))
    }
    // Discard warmup, then compare medians to reduce noise from a single GC.
    const growth = key => median(samples.slice(-3).map(s => s[key])) -
      median(samples.slice(1, 4).map(s => s[key]))
    const heapGrowth = growth('heapUsed')
    const rssGrowth = growth('rss')
    const p95 = durations.sort((a, b) => a - b)[Math.ceil(durations.length * 0.95) - 1]
    console.log({ heapGrowth, rssGrowth, p95 })
    assert.ok(heapGrowth < 16 * mib, 'Kalıcı JS bellek artışı 16 MiB sınırını aştı')
    assert.ok(rssGrowth < 128 * mib, 'Süreç belleği artışı 128 MiB sınırını aştı')
    assert.ok(p95 < 1500, 'Yerel HTTP p95 süresi 1500 ms sınırını aştı')
  } finally {
    child.kill()
  }
}
