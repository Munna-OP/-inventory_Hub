import { Router } from 'express'
import { z } from 'zod'
import { Cart } from '../models/Cart.js'

const router = Router()

router.get('/', async (req, res) => {
  const userId = req.user._id
  let cart = await Cart.findOne({ userId }).lean()
  if (!cart) {
    cart = await Cart.create({ userId, items: [] })
    cart = cart.toObject()
  }
  res.json({ cart })
})

router.put('/', async (req, res) => {
  const schema = z.object({
    items: z
      .array(
        z.object({
          productId: z.string().min(1),
          qty: z.number().int().min(1),
        })
      )
      .default([]),
  })

  const parsed = schema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: 'Invalid payload' })

  const userId = req.user._id
  const items = parsed.data.items.map((i) => ({ productId: i.productId, qty: i.qty }))

  const cart = await Cart.findOneAndUpdate(
    { userId },
    { $set: { items } },
    { new: true, upsert: true }
  ).lean()

  res.json({ cart })
})

router.delete('/', async (req, res) => {
  const userId = req.user._id
  await Cart.findOneAndUpdate({ userId }, { $set: { items: [] } }, { upsert: true })
  res.json({ ok: true })
})

export default router
