import { connectDb } from '../db.js'
import { User } from '../models/User.js'
import { hashPassword } from '../auth.js'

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
const email = (args.email || '').toLowerCase().trim()
const name = (args.name || '').trim()
const password = args.password

if (!email) {
  console.error('Usage: pnpm -C server make-admin --email <email> [--name <name>] [--password <password>]')
  process.exit(1)
}

await connectDb()

let user = await User.findOne({ email })

if (!user) {
  if (!password) {
    console.error('User does not exist. Provide --password to create a new admin user.')
    process.exit(1)
  }

  const passwordHash = await hashPassword(password)
  user = await User.create({
    email,
    name: name || 'Admin',
    passwordHash,
    role: 'admin',
  })

  console.log(`Created admin user: ${user.email}`)
  process.exit(0)
}

user.role = 'admin'
if (name) user.name = name
if (password) user.passwordHash = await hashPassword(password)
await user.save()

console.log(`Updated user to admin: ${user.email}`)
