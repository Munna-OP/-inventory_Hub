import { Router } from 'express'
import { z } from 'zod'
import { Product } from '../models/Product.js'

const router = Router()

router.get('/', async (req, res) => {
  const q = String(req.query.q || '').trim().toLowerCase()
  const category = String(req.query.category || '').trim()

  const filter = { active: true }
  if (category) filter.category = category

  let products = await Product.find(filter).sort({ updatedAt: -1 }).lean()

  if (q) {
    products = products.filter((p) => {
      return (
        String(p.name || '').toLowerCase().includes(q) ||
        String(p.sku || '').toLowerCase().includes(q) ||
        String(p.category || '').toLowerCase().includes(q)
      )
    })
  }

  res.json({ products })
})

router.get('/:id', async (req, res) => {
  const id = req.params.id
  const parsed = z.string().min(1).safeParse(id)
  if (!parsed.success) return res.status(400).json({ error: 'Invalid id' })

  const product = await Product.findOne({ _id: id, active: true }).lean()
  if (!product) return res.status(404).json({ error: 'Not found' })

  res.json({ product })
})

export default router
