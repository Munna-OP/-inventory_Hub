import { Product } from '../models/Product.js'

function seededInt(seed, min, max) {
  // deterministic pseudo-random for stable stock values
  let x = Number(seed) || 1
  x = (x * 9301 + 49297) % 233280
  const rnd = x / 233280
  return Math.floor(min + rnd * (max - min + 1))
}

export async function importFakeStoreProducts({ limit = 20, rate = 90, wipe = false } = {}) {
  const safeLimit = Math.max(1, Math.min(200, Number(limit || 20)))
  const safeRate = Math.max(1, Number(rate || 90))
  const safeWipe = Boolean(wipe)
  const expand = arguments[0]?.expand === undefined ? true : Boolean(arguments[0]?.expand)
  const variantsPerItem = Math.max(0, Math.min(8, Number(arguments[0]?.variantsPerItem ?? 4)))

  if (safeWipe) {
    await Product.deleteMany({ sku: { $regex: /^FS-/ } })
  }

  const res = await fetch('https://fakestoreapi.com/products', {
    headers: { Accept: 'application/json' },
  })

  if (!res.ok) {
    const msg = `FakeStore API error: ${res.status} ${res.statusText}`
    const err = new Error(msg)
    err.status = res.status
    throw err
  }

  const all = await res.json()
  if (!Array.isArray(all)) throw new Error('Unexpected FakeStore response')

  const items = all.slice(0, safeLimit)

  let upserted = 0
  let updated = 0

  const zeptoCats = ['Mobiles', 'Toys', 'Cafe', 'Home', 'Fresh', 'Beauty', 'Fashion', 'Electronics']

  for (const p of items) {
    const id = Number(p?.id)
    const sku = `FS-${id}`

    const name = String(p?.title || `FakeStore #${id}`).trim()
    const category = String(p?.category || 'Misc').trim()
    const imageUrl = String(p?.image || '').trim()
    const description = String(p?.description || '').trim()

    const usd = Number(p?.price || 0)
    const price = Math.max(0, Math.round(usd * safeRate))
    const stock = seededInt(id, 10, 120)

    const doc = {
      sku,
      name,
      category,
      imageUrl,
      description,
      price,
      stock,
      active: true,
    }

    const result = await Product.updateOne({ sku }, { $set: doc }, { upsert: true })
    if (result.upsertedCount) upserted += 1
    else if (result.matchedCount) updated += 1

    if (expand && variantsPerItem > 0) {
      for (let i = 1; i <= variantsPerItem; i += 1) {
        const vSku = `FS-${id}-Z${i}`
        const vCat = zeptoCats[(id + i) % zeptoCats.length]
        const vDoc = {
          ...doc,
          sku: vSku,
          category: vCat,
          name: `${name} • ${vCat}`,
          price: Math.max(0, Math.round(price * (1 + i * 0.03))),
          stock: seededInt(id * 100 + i, 10, 160),
        }

        const vRes = await Product.updateOne({ sku: vSku }, { $set: vDoc }, { upsert: true })
        if (vRes.upsertedCount) upserted += 1
        else if (vRes.matchedCount) updated += 1
      }
    }
  }

  return { limit: safeLimit, rate: safeRate, wipe: safeWipe, expand, variantsPerItem, upserted, updated }
}
