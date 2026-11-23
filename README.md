# SHIZU landing page

Marketing site for **SHIZU**, the smart plant companion by Shizu Labs (CS94, IIT Sri Lanka / University of Westminster).
Live at **https://hey.shizulabs.com**

React 18 + Vite + anime.js, deployed on Vercel. Sign-ups and contact messages are stored in Neon Postgres through two Vercel functions.

## Run locally

```bash
npm install
npm run dev          # front end only
vercel dev           # front end + /api functions (needs DATABASE_URL in .env)
```

## Deploy

1. Push to `main`. Vercel builds automatically.
2. Vercel > Storage > Neon sets `DATABASE_URL`.
3. Vercel > Project > **Analytics** > Enable Web Analytics (page views; the `early_access_signup` and `contact` custom events need a Pro plan).
4. Domain: `hey.shizulabs.com` (HTTPS is automatic).

## Structure

| Path | What |
| --- | --- |
| `src/App.jsx` | Hero, story, closing, footer, page shell |
| `src/Extra.jsx` | Problem, 3D prototype + gallery, team, contact |
| `src/Sections.jsx` | Meet SHIZU hotspots, capabilities, companion moods, early access form |
| `src/Sell.jsx` | Why, what's inside, FAQ |
| `src/config.js` | Contact email, social links, repo URL. Empty values are hidden on the page |
| `src/screens/` | Drop exported Figma app screens here and they appear in the gallery |
| `api/wishlist.js` | `POST` sign-up (consent required), `GET` public sign-up count |
| `api/contact.js` | `POST` contact message |
| `public/model/` | SHIZU-01 GLB models (one per face) and face textures |
| `public/privacy.html` | Privacy notice, served at `/privacy` |
| `public/robots.txt`, `public/sitemap.xml`, `public/og.png` | SEO and social preview |

## Reading sign-ups

```sql
SELECT count(*) FROM wishlist;
SELECT name, email, reason, created_at FROM wishlist ORDER BY created_at DESC;
SELECT * FROM contact_messages ORDER BY created_at DESC;
```

## Content sources

Copy follows the CS94 CW1 report: problem and survey figures (§1.3, §4.4.1), features and moods (§1.5), scope (§1.7), team roles (§3.4) and data protection (§5.3).
The 3D model is `SHIZU-01` from the team's model package (units in mm, GLB in metres).
