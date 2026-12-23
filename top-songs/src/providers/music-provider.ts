export interface Song {
  title: string;
  artist: string;
  imageUrl: string | null;
}

export interface MusicProvider {
  readonly id: string;
  readonly name: string;
  getSongs(): Promise<Song[]>;
}
