import { neon } from '@neondatabase/serverless'

const url = process.env.DATABASE_URL || process.env.POSTGRES_URL

export const sql = url ? neon(url) : null

export const body = req => (typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {})

export const validEmail = e => e.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e)

let ready
export const setup = () => ready || (ready = (async () => {
  await sql`CREATE TABLE IF NOT EXISTS wishlist(id SERIAL PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE, reason TEXT, created_at TIMESTAMPTZ NOT NULL DEFAULT now())`
  await sql`ALTER TABLE wishlist ADD COLUMN IF NOT EXISTS consent_at TIMESTAMPTZ`
  await sql`CREATE TABLE IF NOT EXISTS contact_messages(id SERIAL PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL, message TEXT NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT now())`
})().catch(e => { ready = null; throw e }))
