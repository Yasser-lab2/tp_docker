import type { MusicProvider, Song } from './music-provider';

interface AppleEntry {
  'im:name': { label: string };
  'im:artist': { label: string };
  'im:image'?: { label: string }[];
}

export class AppleProvider implements MusicProvider {
  readonly id = 'apple';
  readonly name = 'Apple';

  constructor(public fetcher: typeof fetch = fetch) {}

  async getSongs(): Promise<Song[]> {
    const response = await this.fetcher('https://itunes.apple.com/WebObjects/MZStoreServices.woa/ws/RSS/topsongs/limit=10/json');
    if (!response.ok) throw new Error('Apple request failed');
    const data = await response.json() as { feed: { entry?: AppleEntry[] } };
    return (data.feed.entry || []).map((song) => ({
      title: song['im:name'].label,
      artist: song['im:artist'].label,
      imageUrl: song['im:image']?.at(-1)?.label || null,
    }));
  }
}
