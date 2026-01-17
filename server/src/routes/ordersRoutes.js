import { Router } from 'express'
import { z } from 'zod'
import mongoose from 'mongoose'
import { Cart } from '../models/Cart.js'
import { Order } from '../models/Order.js'
import { Product } from '../models/Product.js'

const router = Router()

router.get('/', async (req, res) => {
  const userId = req.user._id
  const orders = await Order.find({ userId }).sort({ placedAt: -1 }).lean()
  res.json({ orders })
})

router.post('/', async (req, res) => {
  const schema = z.object({
    address: z.object({
      fullName: z.string().min(1),
      phone: z.string().min(6),
      line1: z.string().min(1),
      city: z.string().min(1),
      state: z.string().min(1),
      pincode: z.string().min(4),
    }),
  })

  const parsed = schema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: 'Invalid payload' })

  const userId = req.user._id
  const cart = await Cart.findOne({ userId }).lean()
  if (!cart || !cart.items || cart.items.length === 0) {
    return res.status(400).json({ error: 'Cart is empty' })
  }

  const session = await mongoose.startSession()
  session.startTransaction()

  try {
    const lines = []
    let total = 0

    for (const item of cart.items) {
      const product = await Product.findById(item.productId).session(session)
      if (!product || !product.active) throw new Error('Some cart items are unavailable')

      const qty = Math.max(1, Math.floor(Number(item.qty || 1)))

      const updated = await Product.updateOne(
        { _id: product._id, stock: { $gte: qty } },
        { $inc: { stock: -qty } },
        { session }
      )

      if (updated.modifiedCount !== 1) throw new Error('Some items are out of stock')

      lines.push({
        productId: product._id,
        name: product.name,
        sku: product.sku,
        price: product.price,
        qty,
      })

      total += Number(product.price || 0) * qty
    }

    const order = await Order.create(
      [
        {
          userId,
          placedAt: new Date(),
          status: 'PLACED',
          address: parsed.data.address,
          lines,
          total,
        },
      ],
      { session }
    )

    await Cart.updateOne({ userId }, { $set: { items: [] } }, { session })

    await session.commitTransaction()
    session.endSession()

    res.status(201).json({ order: order[0] })
  } catch (e) {
    await session.abortTransaction()
    session.endSession()
    res.status(400).json({ error: e.message || 'Order failed' })
  }
})

export default router
