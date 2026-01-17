import dotenv from 'dotenv'

dotenv.config()

export const config = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT || 5174),
  mongoUri: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/shopping',
  jwtSecret: process.env.JWT_SECRET || 'dev_secret_change_me',
  cookieSecure: String(process.env.COOKIE_SECURE || 'false').toLowerCase() === 'true',
  seedDemo:
    process.env.SEED_DEMO != null
      ? String(process.env.SEED_DEMO || 'false').toLowerCase() === 'true'
      : (process.env.NODE_ENV || 'development') !== 'production',
  resetTokenTtlMinutes: Number(process.env.RESET_TOKEN_TTL_MINUTES || 30),
  exposeResetToken:
    (process.env.EXPOSE_RESET_TOKEN
      ? String(process.env.EXPOSE_RESET_TOKEN).toLowerCase() === 'true'
      : (process.env.NODE_ENV || 'development') !== 'production'),
}
