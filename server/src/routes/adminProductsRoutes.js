import { Router } from 'express'
import { z } from 'zod'
import { Product } from '../models/Product.js'
import { importFakeStoreProducts } from '../services/fakestoreImport.js'

const router = Router()

router.get('/', async (_req, res) => {
  const products = await Product.find({}).sort({ updatedAt: -1 }).lean()
  res.json({ products })
})

router.post('/import/fakestore', async (req, res) => {
  const schema = z.object({
    limit: z.number().int().min(1).max(200).optional().default(20),
    rate: z.number().min(1).max(500).optional().default(90),
    wipe: z.boolean().optional().default(false),
    expand: z.boolean().optional().default(true),
    variantsPerItem: z.number().int().min(0).max(8).optional().default(4),
  })

  const parsed = schema.safeParse(req.body || {})
  if (!parsed.success) return res.status(400).json({ error: 'Invalid payload' })

  const result = await importFakeStoreProducts(parsed.data)
  res.json({ ok: true, result })
})

router.post('/', async (req, res) => {
  const schema = z.object({
    sku: z.string().min(3),
    name: z.string().min(2),
    category: z.string().min(2),
    imageUrl: z.string().url().or(z.literal('')).optional().default(''),
    description: z.string().optional().default(''),
    price: z.number().nonnegative(),
    stock: z.number().int().nonnegative(),
    active: z.boolean().optional().default(true),
  })

  const parsed = schema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: 'Invalid payload' })

  const created = await Product.create(parsed.data)
  res.status(201).json({ product: created })
})

router.put('/:id', async (req, res) => {
  const schema = z
    .object({
      sku: z.string().min(3).optional(),
      name: z.string().min(2).optional(),
      category: z.string().min(2).optional(),
      imageUrl: z.string().url().or(z.literal('')).optional(),
      description: z.string().optional(),
      price: z.number().nonnegative().optional(),
      stock: z.number().int().nonnegative().optional(),
      active: z.boolean().optional(),
    })
    .refine((v) => Object.keys(v).length > 0, 'No fields')

  const parsed = schema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: 'Invalid payload' })

  const updated = await Product.findByIdAndUpdate(req.params.id, { $set: parsed.data }, { new: true })
  if (!updated) return res.status(404).json({ error: 'Not found' })

  res.json({ product: updated })
})

router.patch('/:id/stock', async (req, res) => {
  const parsed = z.object({ delta: z.number().int() }).safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: 'Invalid payload' })

  const product = await Product.findById(req.params.id)
  if (!product) return res.status(404).json({ error: 'Not found' })

  product.stock = Math.max(0, Math.floor(Number(product.stock || 0) + parsed.data.delta))
  await product.save()

  res.json({ product })
})

router.delete('/:id', async (req, res) => {
  const deleted = await Product.findByIdAndDelete(req.params.id)
  if (!deleted) return res.status(404).json({ error: 'Not found' })
  res.json({ ok: true })
})

export default router
