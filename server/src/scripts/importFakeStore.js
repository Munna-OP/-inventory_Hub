import { connectDb } from '../db.js'
import { importFakeStoreProducts } from '../services/fakestoreImport.js'

function parseArgs(argv) {
  const out = {}
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i]
    if (!token.startsWith('--')) continue
    const key = token.slice(2)
    const value = argv[i + 1]
    out[key] = value
    i += 1
  }
  return out
}

const args = parseArgs(process.argv.slice(2))
const limit = Math.max(1, Math.min(200, Number(args.limit || 20)))
const rate = Number(args.rate || 90) // USD->INR approx
const wipe = String(args.wipe || 'false').toLowerCase() === 'true'

console.log(`Importing FakeStore products: limit=${limit} rate=${rate} wipe=${wipe}`)

await connectDb()

try {
  const result = await importFakeStoreProducts({ limit, rate, wipe })
  console.log(`Done. Upserted=${result.upserted} Updated=${result.updated}`)
} catch (e) {
  console.error(e?.message || 'Import failed')
  process.exit(1)
}
