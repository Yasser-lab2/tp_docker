import type { MusicProvider, Song } from './music-provider';

interface DeezerTrack {
  title: string;
  artist?: { name: string };
  album?: { cover_medium?: string };
}

export class DeezerProvider implements MusicProvider {
  readonly id = 'deezer';
  readonly name = 'Deezer';

  constructor(public fetcher: typeof fetch = fetch) {}

  async getSongs(): Promise<Song[]> {
    const response = await this.fetcher('https://api.deezer.com/chart/0/tracks?limit=10');
    if (!response.ok) throw new Error(`Deezer request failed (HTTP ${response.status})`);
    const data = await response.json() as { data?: DeezerTrack[]; error?: unknown };
    if (data.error || !Array.isArray(data.data)) throw new Error('Deezer returned an invalid response');
    return data.data.slice(0, 10).map((song) => ({
      title: song.title,
      artist: song.artist?.name || '',
      imageUrl: song.album?.cover_medium || null,
    }));
  }
}
