import { Hono } from 'hono'

const app = new Hono()

app.get('/api/test', (c) => {
  return c.json({
    ok: true,
    message: 'test ok',
  })
})

export default app
