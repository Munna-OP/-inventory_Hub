import { verifyToken } from '../auth.js'
import { User } from '../models/User.js'

export async function requireAuth(req, res, next) {
  try {
    const token = req.cookies?.token
    if (!token) return res.status(401).json({ error: 'Unauthorized' })

    const decoded = verifyToken(token)
    const user = await User.findById(decoded.userId).select('-passwordHash')
    if (!user) return res.status(401).json({ error: 'Unauthorized' })

    req.user = user
    next()
  } catch {
    return res.status(401).json({ error: 'Unauthorized' })
  }
}

export function requireRole(role) {
  return (req, res, next) => {
    const user = req.user
    if (!user) return res.status(401).json({ error: 'Unauthorized' })
    if (user.role !== role) return res.status(403).json({ error: 'Forbidden' })
    next()
  }
}
