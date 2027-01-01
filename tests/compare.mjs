import { PNG } from 'pngjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const baseline = process.env.VISUAL_BASELINE || 'reference'
assert.ok(['reference', 'review-latest'].includes(baseline))
const files = fs.readdirSync('.qa/' + baseline).filter((f) => f.endsWith('.png'))
assert.equal(files.length, 132, 'Eksik referans görüntüsü')
console.log('Görsel referans', baseline)
let changed = 0
for (const name of files) {
  const images = [baseline, 'after'].map((d) => fs.readFileSync('.qa/' + d + '/' + name))
  if (images[0].equals(images[1])) continue
  const [a, b] = images.map((buffer) => PNG.sync.read(buffer))
  if (a.width !== b.width || a.height !== b.height) {
    console.log(name, 'size', a.width, a.height, b.width, b.height)
    changed++
    continue
  }
  if (a.data.equals(b.data)) continue
  let count = 0,
    left = a.width,
    top = a.height,
    right = 0,
    bottom = 0
  for (let i = 0; i < a.data.length; i += 4)
    if (a.data.readUInt32LE(i) !== b.data.readUInt32LE(i)) {
      const x = (i / 4) % a.width,
        y = Math.floor(i / 4 / a.width)
      count++
      left = Math.min(x, left)
      top = Math.min(y, top)
      right = Math.max(x, right)
      bottom = Math.max(y, bottom)
    }
  console.log(name, count, [left, top, right, bottom])
  changed++
}
console.log({ total: files.length, changed })
if (changed) process.exitCode = 1
