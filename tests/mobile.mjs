import assert from 'node:assert/strict'
import { chromium, devices, webkit } from 'playwright'
import { publicRoutes } from './routes.mjs'

for (const [engine, device] of [[webkit, 'iPhone 13'], [chromium, 'Pixel 5']]) {
  const browser = await engine.launch(engine === chromium ? { channel: 'chrome' } : {})
  try {
    const page = await browser.newPage({
      ...devices[device],
      baseURL: 'http://127.0.0.1:' + (process.env.TEST_PORT || '3141'),
      reducedMotion: 'reduce',
    })
    page.setDefaultTimeout(10000)
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    const { width, height } = devices[device].viewport
    for (const path of publicRoutes) {
      assert.equal((await page.goto('/' + path)).status(), 200, path)
      for (const size of [{ width: height, height: width }, { width, height }]) {
        await page.setViewportSize(size)
        await page.evaluate(() => document.fonts.ready.then(() => true))
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
        assert.ok(overflow <= 0, `${device} /${path} ${size.width}px overflow ${overflow}`)
      }
    }
    await page.goto('/iletisim')
    const menu = page.getByLabel('Menüyü aç')
    await menu.tap()
    await page.getByRole('dialog').waitFor()
    await page.keyboard.press('Escape')
    await menu.waitFor()
    await page.locator('#ad-soyad').fill('Test Test')
    await page.locator('#telefon').fill('05320000000')
    await page.locator('#mesaj').fill('Test mesajı')
    const submit = page.getByRole('button', { name: 'Mesajı Hazırla' })
    await submit.waitFor()
    await page.context().setOffline(true)
    await submit.tap()
    await page.getByText('Mesajınız gönderilmedi').waitFor()
    await page.context().setOffline(false)
    await page.getByRole('button', { name: 'Formu tekrar doldur' }).tap()
    await submit.waitFor()
    assert.deepEqual(errors, [])
    console.log(device, publicRoutes.length, 'routes, rotation, menu and offline demo OK')
  } finally {
    await browser.close()
  }
}
