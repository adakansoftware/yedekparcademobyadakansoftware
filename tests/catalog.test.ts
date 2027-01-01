import test from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { catalogParams, normalize, createSearch, productLink, vehicleLink, vehicleYears } from '../lib/search'
import {
  listings,
  vehicleOptions,
  products,
  categories,
  brands,
  getProduct,
  getCategory,
} from '../lib/data'
import { validateOrigin, whatsappLink } from '../lib/site'
import { contact } from '../lib/contact'
import { modelLabel } from '../lib/vehicle'
import { catalog } from '../lib/catalog'
import { catalogSchema } from '../lib/catalog-schema'
import { filterCounts } from '../lib/search'

const searchProducts = createSearch(products)
const modelsFor = (brand: string) => vehicleOptions.find((v) => v.brand === brand)?.models || []
const find = (args: Record<string, string>) => searchProducts(new URLSearchParams(args))

test('Yayımdan önce hatalı katalog kayıtları reddedilir', () => {
  const item = catalog[0]
  for (const invalid of [
    { category: 'bilinmeyen' }, { brand: 'bilinmeyen' }, { slug: 'a/b' },
    { gallery: [] }, { image: '/images/../x.webp' }, { related: [item.id] },
    { fits: [{ brand: 'A', model: 'B', from: 2020 }] },
    { fits: [{ brand: 'A', model: 'B', from: 2020, to: 2019 }] },
  ]) assert.equal(catalogSchema.safeParse([{ ...item, ...invalid }]).success, false)
  assert.equal(catalogSchema.safeParse([item, item]).success, false)
})

test('Katalog URL değerleri harf büyüklüğünden bağımsızdır', () => {
  const params = catalogParams(new URLSearchParams('marka=bosch&marka=YOK&arac=volkswagen&model=golf+vii'))
  assert.deepEqual(params.getAll('marka'), ['Bosch'])
  assert.deepEqual(searchProducts(params).map(p => p.slug), ['bosch-on-fren-balatasi'])
  assert.deepEqual(searchProducts(catalogParams(new URLSearchParams('marka=yok'))), [])
})

test('Filtre sayıları diğer seçim ve araç koşullarını korur', () => {
  const params = new URLSearchParams('arac=Volkswagen&yil=2016&marka=Bosch&kategori=fren-sistemleri')
  const { categoryCounts, brandCounts } = filterCounts(searchProducts, params)
  assert.deepEqual([...categoryCounts], [['fren-sistemleri', 1]])
  assert.deepEqual([...brandCounts], [['Bosch', 1]])
  assert.equal(params.size, 4)
})

test('Katalog talebine yalnızca gerçek kategori ve marka adları eklenir', () => {
  const params = new URLSearchParams('marka=Bosch&marka=Valeo&marka=uydurma&kategori=fren-sistemleri')
  for (const arac of ['', 'Volkswagen']) {
    params.set('arac', arac)
    const message = new URL(vehicleLink(params)).searchParams.get('text') || ''
    assert.match(message, /Bosch/)
    assert.match(message, /Valeo/)
    assert.match(message, /Kategori: Fren/)
    assert.doesNotMatch(message, /uydurma/)
    assert.equal(message.includes('Volkswagen'), Boolean(arac))
  }
})

test('Geçersiz sayfa ve sıralama atılır, yinelenen filtreler tekilleştirilir', () => {
  for (const sayfa of ['2abc', '2.5', '-1', '0', '9999999999999999999']) {
    assert.equal(catalogParams(new URLSearchParams({ sayfa })).has('sayfa'), false)
  }
  const values = catalogParams(new URLSearchParams('marka=Bosch&marka=Bosch&sira=x&sayfa=2&arac='))
  assert.deepEqual([...values], [['sayfa', '2'], ['marka', 'Bosch']])
})

test('Marka ve boşluklu OEM kodu aynı sorguda birlikte aranır', () => {
  for (const product of products) {
    const code = normalize(product.oem[0])
    const spaced = code.slice(0, 3) + ' ' + code.slice(3)
    for (const parca of [product.brand + ' ' + spaced, spaced + ' ' + product.brand]) {
      assert.ok(find({ parca }).includes(product), product.slug)
    }
    assert.equal(find({ parca: 'bulunmayanmarka ' + spaced }).length, 0)
  }
})

test('WhatsApp alan sınırında emoji bölünmez', () => {
  const parca = 'ş'.repeat(119) + '🚗'
  const text = new URL(vehicleLink(new URLSearchParams({ parca }))).searchParams.get('text')
  assert.ok(text?.endsWith(parca))
})
test('Türkçe arama', () => {
  assert.equal(normalize('İĞŞıçÖÜ'), 'igsicou')
  for (const parca of [
    'fren balatasi',
    'yag filtresi',
    'debriyaj',
    'SÜSPANSİYON',
    'skf',
    '0986494204',
    '0 986 494 204',
  ])
    assert.ok(find({ parca }).length, parca)
  assert.equal(find({ parca: '!!!' }).length, 0)
})
test('Tüm kategori ve marka çiftleri', () => {
  for (const c of categories)
    for (const b of brands)
      assert.deepEqual(
        find({ kategori: c.slug, marka: b.name }),
        products.filter((p) => p.category === c.slug && p.brand === b.name),
      )
  assert.equal(find({ kategori: 'yok' }).length, 0)
})
test('Araç, model, yıl, kategori ve ürün markası matrisi', t => {
  const vehicles = [{ arac: '', model: '' }, ...vehicleOptions.flatMap(v =>
    ['', ...v.models].map(model => ({ arac: v.brand, model })),
  )]
  let count = 0
  for (const { arac, model } of vehicles) {
    for (const yil of ['', ...vehicleYears(new Date().getUTCFullYear())]) {
      const compatible = products.filter(p => (!arac && !yil) || p.fits.some(f =>
        (!arac || f.brand === arac) && (!model || modelLabel(f) === model) &&
        (!yil || (Number(f.from) <= Number(yil) && Number(f.to) >= Number(yil))),
      ))
      for (const kategori of ['', ...categories.map(c => c.slug)]) {
        for (const marka of ['', ...brands.map(b => b.name)]) {
          const params = new URLSearchParams({ arac, model, yil })
          if (kategori) params.set('kategori', kategori)
          if (marka) params.set('marka', marka)
          const expected = compatible.filter(p =>
            (!kategori || p.category === kategori) && (!marka || p.brand === marka))
          assert.deepEqual(searchProducts(params), expected, params.toString())
          count++
          for (const p of expected) {
            for (const parca of [p.name, ...p.oem]) {
              params.set('parca', parca)
              assert.ok(searchProducts(params).includes(p), params.toString())
              count++
            }
          }
        }
      }
    }
  }
  t.diagnostic(String(count) + ' filtre sorgusu')
})

test('Kategori ve marka çoklu seçimlerinin tüm alt kümeleri', t => {
  const subsets = (values: string[]) => values.reduce<string[][]>(
    (sets, value) => [...sets, ...sets.map(set => [...set, value])], [[]])
  const groups = subsets(categories.map(c => c.slug))
  const makes = subsets(brands.map(b => b.name))
  for (const group of groups) {
    for (const make of makes) {
      const params = new URLSearchParams()
      for (const slug of group) params.append('kategori', slug)
      for (const name of make) params.append('marka', name)
      assert.deepEqual(searchProducts(params), products.filter(p =>
        (!group.length || group.includes(p.category)) && (!make.length || make.includes(p.brand))),
        params.toString())
    }
  }
  t.diagnostic(String(groups.length * makes.length) + ' çoklu seçim')
})
test('Uyumluluk aynı kayıtta olmalı', () => {
  assert.ok(modelsFor('Volkswagen').includes('Golf VII'))
  assert.ok(!modelsFor('Ford').includes('Golf VII'))
  for (const p of products)
    for (const f of p.fits) {
      const q = { arac: f.brand, model: modelLabel(f) }
      assert.ok(find(q).includes(p))
      assert.equal(find({ ...q, yil: String(f.from || 2015) }).includes(p), !!f.from)
      if (f.to) assert.ok(!find({ ...q, yil: String(f.to + 1) }).includes(p))
    }
  assert.equal(find({ arac: 'Ford', model: 'Golf VII' }).length, 0)
  assert.equal(
    find({
      arac: 'Volkswagen',
      model: 'Golf VII',
      yil: '2016',
      parca: 'balatasi',
      marka: 'Bosch',
      kategori: 'fren-sistemleri',
    }).length,
    1,
  )
})
test('Yayımlanan ürünler, kategoriler ve bağlantılar tutarlı', () => {
  assert.equal(getProduct('yok'), undefined)
  const ids = new Set(products.map((p) => p.id))
  assert.equal(ids.size, products.length)
  assert.equal(new Set(categories.map((c) => c.slug)).size, categories.length)
  assert.equal(new Set(brands.map((b) => b.name)).size, brands.length)
  for (const item of [...categories, ...products])
    assert.match(item.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/)
  for (const p of products) {
    assert.equal(getProduct(p.slug), p)
    assert.ok(getCategory(p.category), p.slug)
    assert.ok(
      brands.some((b) => b.name === p.brand),
      p.slug,
    )
    assert.ok(p.name.trim() && p.summary.trim() && p.id.trim(), p.slug)
    assert.ok(p.oem.length && p.oem.every((code) => normalize(code)), p.slug)
    assert.ok(p.compatibility.length, p.slug)
    for (const id of p.related || []) assert.ok(id !== p.id && ids.has(id), p.slug)
    for (const fit of p.fits) {
      assert.ok(fit.brand.trim() && fit.model.trim(), p.slug)
      if (fit.from === undefined && fit.to === undefined) continue
      assert.ok(
        fit.from &&
          fit.to &&
          Number.isInteger(fit.from) &&
          Number.isInteger(fit.to) &&
          fit.from <= fit.to,
        p.slug,
      )
    }
  }
})

test('Kart ve galeri dosyaları büyük/küçük harf dahil doğru WebP yollarını kullanır', () => {
  const files = new Set(readdirSync('public/images').map((f) => '/images/' + f))
  const paths = new Set(categories.map((c) => c.image))
  for (const p of products) {
    assert.ok(p.gallery.length, p.slug)
    paths.add(p.image)
    for (const image of p.gallery) {
      assert.ok(image.alt.trim(), image.src)
      paths.add(image.src)
    }
  }
  for (const path of paths) {
    assert.ok(files.has(path), path)
    const bytes = readFileSync('public' + path)
    assert.equal(bytes.toString('ascii', 0, 4), 'RIFF', path)
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', path)
    assert.equal(bytes.readUInt32LE(4) + 8, bytes.length, path)
  }
})
test('WhatsApp', () => {
  const message = (url: string) => new URL(url).searchParams.get('text') || ''
  assert.match(whatsappLink(), /^https:\/\/wa.me\/90\d{10}\?text=/)
  for (const p of products)
    for (const part of [p.slug, p.name, p.brand, ...p.oem])
      assert.ok(message(productLink(p)).includes(part))
  assert.match(message(vehicleLink(new URLSearchParams({ parca: 'yağ & filtre' }))), /yağ & filtre/)
})
test('Ortam', () => {
  assert.equal(validateOrigin('https://example.org/'), 'https://example.org')
  for (const url of [
    'http://example.org',
    'javascript:alert(1)',
    'https://example.org/a',
    'https://u:p@example.org',
  ])
    assert.throws(() => validateOrigin(url))
})
test('İletişim alanları', () => {
  const body = {
    ad: ' Test ',
    telefon: '0 (532) 000 00 00',
    eposta: '',
    mesaj: 'deneme',
    konu: '',
    website: '',
  }
  const result = contact.parse(body)
  assert.equal(result.telefon, '+905320000000')
  assert.equal(result.ad, 'Test')
  for (const invalid of [
    { ad: ' ' },
    { telefon: '123' },
    { eposta: 'a@' },
    { website: 'spam' },
    { mesaj: ' ' },
    { mesaj: 'x'.repeat(2001) },
    { konu: 'a'.repeat(121) },
  ])
    assert.ok(!contact.safeParse({ ...body, ...invalid }).success)
})

test('Her OEM kodu boşluksuz aranabilir ve sonuç sıralaması dizini değiştirmez', () => {
  for (const product of products) {
    for (const code of product.oem) {
      assert.ok(find({ parca: code.replaceAll(' ', '') }).includes(product))
    }
  }
  const params = new URLSearchParams()
  for (const category of categories) params.append('kategori', category.slug)
  for (const brand of brands) params.append('marka', brand.name)
  const results = searchProducts(params)
  assert.deepEqual(results, products)
  results.reverse()
  assert.deepEqual(searchProducts(params), products)
})

test('İstemci yalnızca yayımlanan kart ve arama alanlarını alır', () => {
  assert.deepEqual(
    listings.map((p) => p.slug),
    products.filter((p) => p.published).map((p) => p.slug),
  )
  for (const p of listings)
    for (const key of ['id', 'order', 'published', 'specs', 'summary', 'seo', 'related', 'gallery'])
      assert.ok(!(key in p))
})
