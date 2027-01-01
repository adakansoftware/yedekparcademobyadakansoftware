import test from 'node:test'
import assert from 'node:assert/strict'
import robots from '../app/robots'
import sitemap from '../app/sitemap'
import { metadataFor } from '../lib/seo'
import { site } from '../lib/site'

test('Önizlemede üretim ayarları indekslemeyi açamaz', t => {
  const env = { ...process.env }
  const verified = site.verified
  t.after(() => {
    process.env = env
    site.verified = verified
  })
  site.verified = true
  process.env.VERCEL = '1'
  process.env.NEXT_PUBLIC_ENVIRONMENT = 'production'
  process.env.NEXT_PUBLIC_INDEXING = 'true'
  for (const stage of ['preview', 'development', '', 'production']) {
    process.env.VERCEL_ENV = stage
    const allowed = stage === 'production'
    assert.equal(Boolean(robots().sitemap), allowed)
    assert.equal(robots().rules.disallow, allowed ? '/api/' : '/')
    assert.equal(sitemap().length > 0, allowed)
    assert.deepEqual(metadataFor('/', '', '').robots, { index: allowed, follow: allowed })
    assert.deepEqual(metadataFor('/urunler', '', '', undefined, true).robots,
      { index: false, follow: allowed })
  }
  process.env.NEXT_PUBLIC_INDEXING = 'false'
  assert.deepEqual(sitemap(), [])
})
