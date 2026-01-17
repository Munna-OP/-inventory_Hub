import express from 'express'
import cookieParser from 'cookie-parser'
import { connectDb } from './db.js'
import { config } from './config.js'
import { seedIfEmpty } from './seed.js'
import authRoutes from './routes/authRoutes.js'
import productsRoutes from './routes/productsRoutes.js'
import adminProductsRoutes from './routes/adminProductsRoutes.js'
import cartRoutes from './routes/cartRoutes.js'
import ordersRoutes from './routes/ordersRoutes.js'
import { requireAuth, requireRole } from './middleware/authMiddleware.js'
import mongoose from 'mongoose'

const app = express()

app.use(express.json({ limit: '1mb' }))
app.use(cookieParser())

app.get('/api/health', (_req, res) => {
  const conn = mongoose.connection
  res.json({
    ok: true,
    name: 'shopping-server',
    db: {
      readyState: conn.readyState,
      name: conn.name,
      host: conn.host,
      port: conn.port,
    },
  })
})

app.use('/api/auth', authRoutes)
app.use('/api/products', productsRoutes)

app.use('/api/cart', requireAuth, cartRoutes)
app.use('/api/orders', requireAuth, ordersRoutes)

app.use('/api/admin/products', requireAuth, requireRole('admin'), adminProductsRoutes)

app.use((err, _req, res, _next) => {
  console.error(err)
  res.status(500).json({ error: 'Server error' })
})

await connectDb()
await seedIfEmpty()

app.listen(config.port, () => {
  console.log(`Server listening on http://localhost:${config.port}`)
})
