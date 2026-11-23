import { sql, body, validEmail, setup } from './_db.js'

export default async function handler(req, res) {
  if (req.method === 'GET') { // public sign-up count for the landing page (no personal data)
    if (!sql) return res.status(503).json({ error: 'Unavailable.' })
    try {
      await setup()
      const [{ n }] = await sql`SELECT count(*)::int AS n FROM wishlist`
      res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300')
      return res.json({ count: n })
    } catch (e) { console.error(e); return res.status(500).json({ error: 'Unavailable.' }) }
  }
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed.' })
  let b
  try { b = body(req) } catch { return res.status(400).json({ error: 'Bad request.' }) }
  if (b.company) return res.json({ ok: true }) // honeypot
  if (typeof b.elapsed === 'number' && b.elapsed < 2000) return res.status(429).json({ error: 'That was very fast. Please try again.' })
  const name = String(b.name || '').trim().slice(0, 80)
  const email = String(b.email || '').trim().toLowerCase()
  const reason = String(b.reason || '').trim().slice(0, 500)
  if (!name) return res.status(400).json({ error: 'Please enter your name.' })
  if (!validEmail(email)) return res.status(400).json({ error: 'Please enter a valid email address.' })
  if (b.consent !== true) return res.status(400).json({ error: 'Please tick the box to agree to us storing your details.' })
  if (!sql) return res.status(503).json({ error: 'The wishlist is unavailable right now. Nothing was saved.' })
  try {
    await setup()
    const r = await sql`INSERT INTO wishlist(name,email,reason,consent_at) VALUES(${name},${email},${reason || null},now()) ON CONFLICT (email) DO NOTHING RETURNING id`
    if (!r.length) return res.status(409).json({ error: 'This email is already on the list.' })
    return res.status(201).json({ ok: true })
  } catch (e) {
    console.error(e)
    return res.status(500).json({ error: 'Something went wrong. Please try again.' })
  }
}
