import { sql, body, validEmail, setup } from './_db.js'

export default async function handler(req, res) {

  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed.' })

  let b
  try { b = body(req) } catch { return res.status(400).json({ error: 'Bad request.' }) }

  if (b.company) return res.json({ ok: true }) // honeypot

  if (typeof b.elapsed === 'number' && b.elapsed < 3000) return res.status(429).json({ error: 'That was very fast. Please try again.' })

  const name = String(b.name || '').trim().slice(0, 80)
  const email = String(b.email || '').trim().toLowerCase()
  const message = String(b.message || '').trim().slice(0, 2000)

  if (!name) return res.status(400).json({ error: 'Please enter your name.' })

  if (!validEmail(email)) return res.status(400).json({ error: 'Please enter a valid email address.' })

  if (message.length < 5) return res.status(400).json({ error: 'Your message is too short. Please write at least 5 characters.' })

  if (!sql) return res.status(503).json({ error: 'Messages are unavailable right now. Nothing was sent.' })

  try {
    await setup()
    await sql`INSERT INTO contact_messages(name,email,message) VALUES(${name},${email},${message})`
    return res.status(201).json({ ok: true })
  } catch (e) {
    console.error(e)
    return res.status(500).json({ error: 'Something went wrong. Please try again.' })
  }
}
