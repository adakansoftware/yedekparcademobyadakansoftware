import { chromium } from 'playwright'
import fs from 'node:fs'
const dir = '.qa/' + process.argv[2]
const origin = process.env.TEST_URL || 'http://127.0.0.1:3141'
fs.mkdirSync(dir, { recursive: true })
const routes = [
  '',
  'hakkimizda',
  'iletisim',
  'markalar',
  'urun-gruplari',
  'urunler',
  '404',
  ...Array.from(
    fs
      .readFileSync('lib/data.ts', 'utf8')
      .split('export type Product')[1]
      .matchAll(/slug: '([^']+)'/g),
    (m) => 'urunler/' + m[1],
  ),
]
const browser = await chromium.launch({
  channel: 'chrome',
  args: [
    '--disable-gpu',
    '--disable-lcd-text',
    '--disable-threaded-animation',
    '--disable-threaded-scrolling',
  ],
})
try {
  await Promise.all(
    [360, 390, 768, 1024, 1440, 1920].map(async (width) => {
      const p = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' })
      p.on('pageerror', (e) => console.error(e.message))
      for (const r of routes) {
        await p.goto(origin + '/' + r)
        await p.evaluate(async () => {
          await document.fonts.ready
          await Promise.all(
            [...document.images].map((i) => {
              i.loading = 'eager'
              return i.decode()
            }),
          )
        })
        await p.waitForTimeout(300)
        const shot = async (suffix) => {
          await p.evaluate(async () => {
            await document.fonts.ready
            await Promise.all([...document.images].map((i) => i.decode()))
            await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())))
          })
          await p.screenshot({
            path: dir + '/' + width + '-' + (r || 'home').replace('/', '_') + suffix + '.png',
            fullPage: true,
            animations: 'disabled',
          })
        }
        await shot('')
        if (!r) {
          await p.getByLabel('Sonraki slayt').click()
          await shot('-slide')
          if (width < 1024) await p.getByLabel('Menüyü aç').click()
          else await p.locator('nav [aria-haspopup]').first().hover()
          await shot('-menu')
        }
        if (r.endsWith('brembo-fren-diski')) {
          await p.locator('main button').nth(1).click()
          await p.locator('main button[aria-current="true"]').nth(0).waitFor()
          await p.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
          await p.waitForFunction(() => window.scrollY === 0)
          await shot('-gallery')
        }
      }
    }),
  )
} finally {
  await browser.close()
}
