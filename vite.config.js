import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// With plain `npm run dev`, Vite would try to serve api/*.js as front-end modules.
// The API only runs on Vercel (or locally with `vercel dev`), so answer /api/* here with a clear JSON error instead.
const noLocalApi = () => ({
  name: 'no-local-api',
  configureServer(server) {
    server.middlewares.use('/api', (req, res) => {
      res.statusCode = 503
      res.setHeader('Content-Type', 'application/json')
      res.end(JSON.stringify({ error: 'The API runs on Vercel. Use `vercel dev` to test forms locally.' }))
    })
  },
})

export default defineConfig({
  plugins: [react(), noLocalApi()],
})
