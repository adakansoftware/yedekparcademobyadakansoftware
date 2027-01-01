import test from 'node:test'
import assert from 'node:assert/strict'
import { onRequestError } from '../instrumentation'
import { reportIncident } from '../lib/incidents'

test('Sunucu olayları yalnız sabit kodla ve dakikada bir raporlanır', t => {
  let now = 0
  t.mock.method(Date, 'now', () => now)
  const messages: string[] = []
  t.mock.method(console, 'error', (line: string) => messages.push(line))
  onRequestError()
  now = 59999
  onRequestError()
  reportIncident('mail_limit')
  now++
  onRequestError()
  assert.deepEqual(messages.map(line => JSON.parse(line)), [
    { service: 'adakan', event: 'server_error' },
    { service: 'adakan', event: 'mail_limit' },
    { service: 'adakan', event: 'server_error' },
  ])
})
