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
          const res = await fetch('http://127.0.0.1:' + port + path, { signal: timeout, redirect: 'error' })
          assert.equal(res.status, 200)
          await res.arrayBuffer()
        }))
      }
      const reading = receive()
      child.send('sample')
      console.log(JSON.stringify({ requests: (batch + 1) * 100, ...await reading }))
    }
  } finally {
    child.kill()
  }
}
