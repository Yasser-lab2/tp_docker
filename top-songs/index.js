const { Hono } = require('hono');
const { serve } = require('@hono/node-server');
const { serveStatic } = require('@hono/node-server/serve-static');

const app = new Hono();

app.get('/api/songs', async (c) => {
  const response = await fetch('https://itunes.apple.com/WebObjects/MZStoreServices.woa/ws/RSS/topsongs/limit=10/json');
  if (!response.ok) return c.json({ error: 'Could not load songs.' }, 502);
  return c.json(await response.json());
});

app.get('/', serveStatic({ path: './index.html' }));


serve({ fetch: app.fetch, port: 3000 }, () => {
  console.log('Open http://localhost:3000');
});
