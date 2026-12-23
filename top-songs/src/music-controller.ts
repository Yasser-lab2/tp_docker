import type { Context } from 'hono';
import { MusicService } from './music-service';

export class MusicController {
  constructor(public service: MusicService) {}

  async getSongs(c: Context): Promise<Response> {
    const provider = c.req.query('provider') || 'apple';
    try {
      const songs = await this.service.getSongs(provider);
      if (songs === null) return c.json({ error: 'Unknown provider. Use apple or deezer.' }, 400);
      return c.json({ provider, songs });
    } catch (error) {
      console.error(`Music provider ${provider}: ${error instanceof Error ? error.message : 'Unknown error'}`);
      return c.json({ error: `Could not load songs from ${provider}. Check the server terminal for details.` }, 502);
    }
  }
}
