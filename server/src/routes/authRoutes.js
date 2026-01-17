import { Router } from 'express'
import { z } from 'zod'
import crypto from 'crypto'
import { User } from '../models/User.js'
import { clearAuthCookie, setAuthCookie } from '../auth.js'
import { hashPassword, signToken, verifyPassword } from '../auth.js'
import { requireAuth } from '../middleware/authMiddleware.js'
import { config } from '../config.js'

const router = Router()

router.get('/me', requireAuth, async (req, res) => {
  res.json({ user: req.user })
})

router.post('/login', async (req, res) => {
  const body = z
    .object({ email: z.string().email(), password: z.string().min(1) })
    .safeParse(req.body)

  if (!body.success) return res.status(400).json({ error: 'Invalid payload' })

  const user = await User.findOne({ email: body.data.email.toLowerCase() })
  if (!user) return res.status(401).json({ error: 'Invalid email or password' })

  const ok = await verifyPassword(body.data.password, user.passwordHash)
  if (!ok) return res.status(401).json({ error: 'Invalid email or password' })

  const token = signToken({ userId: user._id.toString(), role: user.role })
  setAuthCookie(res, token)

  const safeUser = await User.findById(user._id).select('-passwordHash')
  res.json({ user: safeUser })
})

router.post('/signup', async (req, res) => {
  const body = z
    .object({
      name: z.string().min(2).max(60),
      email: z.string().email(),
      password: z.string().min(6).max(72),
    })
    .safeParse(req.body)

  if (!body.success) return res.status(400).json({ error: 'Invalid payload' })

  const email = body.data.email.toLowerCase().trim()
  const existing = await User.findOne({ email })
  if (existing) return res.status(409).json({ error: 'Email already in use' })

  const passwordHash = await hashPassword(body.data.password)
  const user = await User.create({
    name: body.data.name.trim(),
    email,
    passwordHash,
    role: 'user',
  })

  const token = signToken({ userId: user._id.toString(), role: user.role })
  setAuthCookie(res, token)

  const safeUser = await User.findById(user._id).select('-passwordHash')
  res.status(201).json({ user: safeUser })
})

router.post('/forgot-password', async (req, res) => {
  const body = z.object({ email: z.string().email() }).safeParse(req.body)
  if (!body.success) return res.status(400).json({ error: 'Invalid payload' })

  const email = body.data.email.toLowerCase().trim()
  const user = await User.findOne({ email })

  // Always return ok to avoid account enumeration.
  if (!user) return res.json({ ok: true })

  const resetToken = crypto.randomBytes(32).toString('hex')
  const resetTokenHash = crypto.createHash('sha256').update(resetToken).digest('hex')
  const expiresAt = new Date(Date.now() + config.resetTokenTtlMinutes * 60 * 1000)

  user.resetPasswordTokenHash = resetTokenHash
  user.resetPasswordExpiresAt = expiresAt
  await user.save()

  if (config.exposeResetToken) {
    return res.json({ ok: true, resetToken, resetUrl: `/reset-password?token=${resetToken}` })
  }

  return res.json({ ok: true })
})

router.post('/reset-password', async (req, res) => {
  const body = z
    .object({ token: z.string().min(10), password: z.string().min(6).max(72) })
    .safeParse(req.body)

  if (!body.success) return res.status(400).json({ error: 'Invalid payload' })

  const tokenHash = crypto.createHash('sha256').update(body.data.token).digest('hex')
  const now = new Date()

  const user = await User.findOne({
    resetPasswordTokenHash: tokenHash,
    resetPasswordExpiresAt: { $gt: now },
  })

  if (!user) return res.status(400).json({ error: 'Invalid or expired token' })

  user.passwordHash = await hashPassword(body.data.password)
  user.resetPasswordTokenHash = undefined
  user.resetPasswordExpiresAt = undefined
  await user.save()

  res.json({ ok: true })
})

router.post('/logout', async (_req, res) => {
  clearAuthCookie(res)
  res.json({ ok: true })
})

export default router
