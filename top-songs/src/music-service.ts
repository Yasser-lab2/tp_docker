import type { MusicProvider, Song } from './providers/music-provider';

export class MusicService {
  public readonly providers: Record<string, MusicProvider> = Object.create(null);

  constructor(providers: MusicProvider[]) {
    for (const provider of providers) {
      if (Object.hasOwn(this.providers, provider.id)) throw new Error(`Duplicate provider id: ${provider.id}`);
      this.providers[provider.id] = provider;
    }
  }

  async getSongs(name: string): Promise<Song[] | null> {
    if (!Object.hasOwn(this.providers, name)) return null;
    return this.providers[name].getSongs();
  }
}
