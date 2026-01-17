import mongoose from 'mongoose'
import { config } from './config.js'

export async function connectDb() {
  mongoose.set('strictQuery', true)
  await mongoose.connect(config.mongoUri)
  const conn = mongoose.connection
  console.log(`Mongo connected: ${conn.host}:${conn.port}/${conn.name}`)
}
