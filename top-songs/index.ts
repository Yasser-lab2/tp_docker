import { Hono } from 'hono';
import { serve } from '@hono/node-server';
import { serveStatic } from '@hono/node-server/serve-static';
import { MusicService } from './src/music-service';
import { MusicController } from './src/music-controller';
import { AppleProvider } from './src/providers/apple-provider';
import { DeezerProvider } from './src/providers/deezer-provider';

const app = new Hono();
const service = new MusicService([new AppleProvider(), new DeezerProvider()]);
const controller = new MusicController(service);

app.get('/api/songs', (c) => controller.getSongs(c));
app.get('/', serveStatic({ path: './index.html' }));

if (require.main === module) {
  serve({ fetch: app.fetch, port: 3000 }, () => console.log('Open http://localhost:3000'));
}

export { app };
