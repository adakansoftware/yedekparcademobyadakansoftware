import { publicRoutes } from './routes.mjs'
import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import axe from 'axe-core'
import fs from 'node:fs'
const url = 'http://127.0.0.1:' + (process.env.TEST_PORT || '3141')
const routes = publicRoutes
const browser = await chromium.launch({ channel: 'chrome' })
const errors = [],
  links = new Set(),
  issues = {}
try {
  const noScript = await browser.newPage({ javaScriptEnabled: false })
  await noScript.goto(url + '/iletisim')
  assert.ok(await noScript.locator('form button').isDisabled())
  assert.equal(await noScript.locator('form :is(input, textarea):enabled:not([hidden])').count(), 0)
  await noScript.goto(url + '/')
  const firstCategory = noScript.locator('#urun-gruplari-baslik').locator('..')
  await firstCategory.scrollIntoViewIfNeeded()
  assert.ok(await noScript.locator('img[data-category-image]').first().isVisible())
  assert.ok(await noScript.locator('.reveal').evaluateAll(nodes =>
    nodes.length > 0 && nodes.every(node => getComputedStyle(node).opacity === '1')))
  await noScript.locator('#parca-arama').fill('fren')
  await noScript.locator('#marka-secin').selectOption('Volkswagen')
  await noScript.locator('#model-secin').selectOption('Golf VII')
  await noScript.locator('form button').click()
  await noScript.waitForURL('**/urunler?**')
  assert.equal(new URL(noScript.url()).searchParams.get('parca'), 'fren')
  assert.ok(await noScript.locator('article').count() > 0)
  assert.equal(new URL(noScript.url()).searchParams.get('model'), 'Golf VII')
  await noScript.goto(url + '/urunler')
  await noScript.getByLabel('Sonraki sayfa').click()
  await noScript.waitForURL('**/urunler?sayfa=2')
  await noScript.locator('aside label').first().click()
  await noScript.getByRole('button', { name: 'Filtrele', exact: true }).click()
  await noScript.waitForURL('**/urunler?kategori=*')
  await noScript.goto(url + '/urunler?parca=fren&marka=Bosch&utm_source=demo')
  await noScript.getByText('Aramayı temizle').click()
  await noScript.waitForURL('**/urunler?marka=Bosch&utm_source=demo')
  await noScript.locator('aside button[form=clear-catalog]').click()
  await noScript.waitForURL('**/urunler?utm_source=demo')
  assert.ok(await noScript.locator('aside button[form=clear-catalog]').isDisabled())
  await noScript.close()
  const rollover = await browser.newPage()
  rollover.on('pageerror', error => errors.push(error.message))
  const nextYear = new Date().getUTCFullYear() + 1
  await rollover.clock.setFixedTime(new Date(Date.UTC(nextYear, 0, 2)))
  await rollover.goto(url, { waitUntil: 'networkidle' })
  assert.equal(await rollover.locator('#model-yili option').nth(1).innerText(), String(nextYear))
  await rollover.close()
  const carousel = await browser.newPage({ reducedMotion: 'no-preference' })
  await carousel.clock.install()
  await carousel.goto(url, { waitUntil: 'networkidle' })
  const nextSlide = carousel.getByLabel('Sonraki slayt')
  await nextSlide.hover()
  await nextSlide.focus()
  await carousel.mouse.move(2, 2)
  const currentSlide = carousel.locator('main button[aria-current=true]')
  const initialSlide = await currentSlide.getAttribute('aria-label')
  await carousel.clock.fastForward(8000)
  assert.equal(await currentSlide.getAttribute('aria-label'), initialSlide)
  await carousel.locator('#marka-secin').focus()
  await carousel.clock.runFor(100)
  await carousel.clock.fastForward(8000)
  await carousel.waitForFunction(label =>
    document.querySelector('main button[aria-current=true]')?.getAttribute('aria-label') !== label,
    initialSlide, { timeout: 3000 })
  await carousel.close()
  // Cold mobile visit, before any navigation warms the browser cache.
  const mobile = await browser.newPage({
    viewport: { width: 390, height: 844 },
    reducedMotion: 'reduce',
  })
  await mobile.goto(url, { waitUntil: 'networkidle' })
  await mobile.waitForFunction(() => performance.now() >= 3000)
  assert.equal(await mobile.locator('img[src*="/images/hero-"]').count(), 1)
  const initial = await mobile.evaluate(() => {
    const entries = [...performance.getEntriesByType('navigation'), ...performance.getEntriesByType('resource')]
    return {
      requests: entries.length,
      categoryRequests: entries.filter(entry => entry.name.includes('/images/kategori-')).length,
      fontBytes: entries.filter(entry => entry.name.endsWith('.woff2'))
        .reduce((sum, entry) => sum + entry.encodedBodySize, 0),
      bytes: entries.reduce((sum, entry) => sum + entry.transferSize, 0),
      prefetches: entries.filter(entry => new URL(entry.name).searchParams.has('_rsc')).length,
    }
  })
  const tiles = mobile.locator('img[src*="/images/kategori-"]')
  assert.equal(await tiles.count(), 8)
  for (const image of await tiles.all()) {
    await image.locator('..').scrollIntoViewIfNeeded()
    await image.waitFor({ state: 'visible' })
    await image.evaluate(img => img.decode())
    assert.ok(await image.evaluate(img => img.naturalWidth > 0))
  }
  await mobile.close()
  console.log('Mobile initial load', initial)
  assert.equal(initial.prefetches, 0, 'Unexpected initial route requests')
  assert.equal(initial.categoryRequests, 0, 'Offscreen category images loaded before scrolling')
  assert.ok(initial.fontBytes > 0 && initial.fontBytes <= 260 * 1024, 'Mobile font budget exceeded')
  assert.ok(initial.requests <= 40, 'Mobile request budget exceeded')
  assert.ok(initial.bytes > 0 && initial.bytes <= 1024 * 1024, 'Mobile transfer budget exceeded')

  const p = await browser.newPage({ reducedMotion: 'reduce' })
  p.setDefaultTimeout(process.env.CI ? 15000 : 6000)
  p.on('response', response => {
    if (response.status() >= 400) errors.push([response.status(), response.url()])
  })
  p.on('pageerror', (e) => errors.push(e.message))
  p.on('console', (m) => {
    if (m.type() === 'error' && !m.text().includes('Failed to load resource')) errors.push(m.text())
  })
  const visit = async (path) => {
    const res = await p.goto(url + '/' + path)
    assert.equal(res.status(), 200, path)
    const headers = res.headers()
    assert.equal(headers['x-powered-by'], undefined)
    assert.equal(headers['x-content-type-options'], 'nosniff')
    assert.equal(headers['referrer-policy'], 'same-origin')
    assert.equal(headers['x-frame-options'], 'DENY')
    for (const directive of [
      "base-uri 'none'",
      "worker-src 'none'",
      "media-src 'none'",
      "frame-ancestors 'none'",
      "script-src-attr 'none'",
    ]) {
      assert.ok(headers['content-security-policy']?.includes(directive), path + ' ' + directive)
    }
  }
  const titles = new Set()
  const descriptions = new Set()
  const shareImages = new Set()
  for (const path of routes) {
    await visit(path)
    assert.match(await p.locator('meta[name="robots"]').first().getAttribute('content'), /noindex/)
    assert.equal(await p.locator('script[type="application/ld+json"]').count(), 0)
    assert.equal(await p.locator('h1').count(), 1, path)
    assert.equal(await p.locator('link[rel=canonical]').count(), 1, path)
    const canonical = new URL(await p.locator('link[rel=canonical]').getAttribute('href'))
    assert.equal(canonical.pathname, '/' + path)
    assert.equal(canonical.search + canonical.hash, '')
    const meta = selector => p.locator('meta' + selector).getAttribute('content')
    const title = await p.title()
    const description = await meta('[name="description"]')
    assert.ok(title.trim() && !titles.has(title), path)
    assert.ok(description?.trim() && !descriptions.has(description), path)
    titles.add(title)
    descriptions.add(description)
    assert.equal(await meta('[property="og:title"]'), title)
    assert.equal(await meta('[property="og:description"]'), description)
    assert.equal(await meta('[property="og:locale"]'), 'tr_TR')
    assert.equal(new URL(await meta('[property="og:url"]')).href, canonical.href)
    const image = new URL(await meta('[property="og:image"]'))
    assert.equal(image.origin, canonical.origin)
    assert.equal(await meta('[name="twitter:image"]'), image.href)
    if (!shareImages.has(image.pathname)) {
      const result = await p.request.get(url + image.pathname)
      assert.equal(result.status(), 200)
      assert.match(result.headers()['content-type'], /^image\//)
      shareImages.add(image.pathname)
    }
    for (const href of await p
      .locator('a')
      .evaluateAll((nodes) => nodes.map((n) => n.getAttribute('href')))) {
      assert.ok(href && href !== '#')
      if (href.startsWith('/')) links.add(href)
      else assert.match(href, /^(https:\/\/|mailto:|tel:\+|#)/)
    }
    await p.addScriptTag({ content: axe.source })
    const violations = await p.evaluate(async () =>
      (
        await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] })
      ).violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
    )
    if (violations.length) issues[path] = violations
    for (const width of [320, 360, 375, 390, 414, 430, 768, 820, 1024, 1280, 1440, 1920, 844]) {
      await p.setViewportSize({ width, height: width === 844 ? 390 : 900 })
      const overflow = await p.evaluate(async () => {
        await document.fonts.ready
        return document.documentElement.scrollWidth - innerWidth
      })
      if (overflow) errors.push([path, width, overflow])
    }
  }
  fs.mkdirSync('.qa', { recursive: true })
  fs.writeFileSync('.qa/axe.json', JSON.stringify(issues, null, 2))
  console.log(
    'axe',
    Array.from(
      new Set(
        Object.values(issues)
          .flat()
          .map((v) => v[0]),
      ),
    ),
    errors.slice(0, 5),
  )
  for (const path of [...links, '/sitemap.xml', '/robots.txt', '/manifest.webmanifest'])
    assert.equal((await p.request.get(url + path)).status(), 200, path)
  assert.equal((await p.request.get(url + '/urunler/yok')).status(), 404)
  console.log(routes.length, 'pages', links.size, 'links')
  await p.setViewportSize({ width: 390, height: 844 })
  await visit('')
  await p.getByLabel('Menüyü aç').click()
  await p.getByRole('dialog').waitFor()
  await p.keyboard.press('Escape')
  await p.getByRole('dialog').waitFor({ state: 'hidden' })
  assert.ok(await p.getByLabel('Menüyü aç').evaluate((el) => el === document.activeElement))
  const hero = p.locator('[aria-roledescription="carousel"]')
  await hero.evaluate((target) => {
    const touch = (clientX) => new Touch({ identifier: 1, target, clientX, clientY: 300 })
    target.dispatchEvent(new TouchEvent('touchstart', { bubbles: true, touches: [touch(280)] }))
    target.dispatchEvent(new TouchEvent('touchend', { bubbles: true, changedTouches: [touch(40)] }))
  })
  await p.locator('button[aria-label="2. slayta git"][aria-current=true]').waitFor()
  await p.getByLabel('Önceki slayt').click()
  await p.locator('button[aria-label="1. slayta git"][aria-current=true]').waitFor()
  await p.locator('#marka-secin').selectOption('Volkswagen')
  await p.locator('#model-secin').selectOption('Golf VII')
  await p.locator('#model-yili').selectOption('2016')
  await p.locator('#parca-arama').fill('fren balatasi')
  await p.locator('form button').click()
  await p.waitForURL('**/urunler?**')
  await p.waitForFunction(() => document.querySelectorAll('article').length === 1)
  await p.getByText('Aramayı temizle').click()
  await p.waitForURL('**/urunler')
  await p.goBack()
  await p.waitForURL('**/urunler?**')
  await p.goForward()
  await p.setViewportSize({ width: 1440, height: 900 })
  await p.locator('aside label').first().click()
  await p.waitForURL('**/urunler?kategori=*')
  await p.locator('aside button').click()
  await p.locator('#siralama').selectOption('brand')
  await p.getByLabel('2. sayfa', { exact: true }).click()
  await p.waitForURL(/sayfa=2/)
  await visit('urunler?marka=Bosch&parca=fren&sira=name&kategori=fren-sistemleri')
  await p.getByText('Aramayı temizle').click()
  await p.waitForURL(u => !u.searchParams.has('parca'))
  assert.deepEqual(Object.fromEntries(new URL(p.url()).searchParams), {
    marka: 'Bosch', sira: 'name', kategori: 'fren-sistemleri',
  })
  await p.goBack()
  assert.equal(new URL(p.url()).searchParams.get('parca'), 'fren')
  await visit('urunler/brembo-fren-diski')
  await p.locator('main button').nth(1).click()
  assert.equal(await p.locator('main button').nth(1).getAttribute('aria-current'), 'true')
  const message = await p.locator('main a[href^="https://wa.me"]').first().getAttribute('href')
  assert.ok(new URL(message).searchParams.get('text').includes('brembo-fren-diski'))
  const dropdown = p.locator('nav [aria-haspopup]').first()
  await dropdown.focus()
  await p.keyboard.press('ArrowDown')
  await p.waitForFunction(() => document.activeElement.getAttribute('href')?.includes('kategori='))
  await p.keyboard.press('Escape')
  await p.locator('nav [aria-haspopup] + div').waitFor({ state: 'hidden' })
  assert.ok(await dropdown.evaluate((el) => el === document.activeElement))
  await visit('urunler?kategori=yok')
  await p.getByText('Sonuç bulunamadı').waitFor()
  await visit('iletisim')
  await p.locator('form button').click()
  await p.getByRole('alert').filter({ hasText: 'Adınızı' }).waitFor()
  await p.locator('#ad-soyad').fill('Test Test')
  await p.locator('#telefon').fill('123')
  await p.locator('form button').click()
  await p.getByRole('alert').filter({ hasText: 'telefon numarası' }).waitFor()
  await p.locator('#telefon').fill('05320000000')
  await p.locator('#eposta').fill('yanlis')
  await p.locator('form button').click()
  await p.getByRole('alert').filter({ hasText: 'e-posta adresi' }).waitFor()
  await p.locator('#eposta').fill('')
  await p.locator('form button').click()
  await p.getByRole('alert').filter({ hasText: 'En az 5' }).waitFor()
  await p.locator('#mesaj').fill('Test mesajı')
  assert.ok(await p.getByText('Mesajı Hazırla').isVisible())
  await p.locator('form button').click()
  await p.getByText('Mesajınız gönderilmedi').waitFor()
  const endpoint = url + '/api/contact'
  const headers = { origin: url, 'idempotency-key': crypto.randomUUID() }
  const invalid = await p.request.post(endpoint, { headers, data: { website: 'bot' } })
  assert.equal(invalid.status(), 422)
  assert.equal(invalid.headers()['cache-control'], 'no-store')
  assert.equal(invalid.headers()['x-robots-tag'], 'noindex, nofollow')
  assert.match(invalid.headers()['content-security-policy'], /default-src 'none'/)
  assert.doesNotMatch(invalid.headers()['content-security-policy'], /unsafe-inline/)
  const malformed = await p.request.post(endpoint, {
    headers: { ...headers, 'content-type': 'application/json' },
    data: Buffer.from([0xff]),
  })
  assert.equal(malformed.status(), 400)
  const wrongType = await p.request.post(endpoint, { headers, data: 'test' })
  assert.equal(wrongType.status(), 415)
  const rejected = await p.request.post(endpoint, {
    headers: { ...headers, origin: 'https://invalid.example' },
    data: {},
  })
  assert.equal(rejected.status(), 403)
  for (const [path, violations] of Object.entries(issues)) {
    for (const [rule, nodes] of violations) {
      if (rule === 'color-contrast') {
        console.warn('Kontrast incelemesi gerekli', '/' + path, nodes.length)
      } else errors.push([path, rule, nodes])
    }
  }
  assert.deepEqual(errors, [])
  console.log('Journeys OK')
} finally {
  await browser.close()
}
