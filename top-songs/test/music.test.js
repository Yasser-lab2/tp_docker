const { test } = require('node:test');
const assert = require('node:assert/strict');
const { AppleProvider } = require('../dist/src/providers/apple-provider');
const { DeezerProvider } = require('../dist/src/providers/deezer-provider');
const { MusicService } = require('../dist/src/music-service');

test('Apple normalise les titres', async () => {
  const provider = new AppleProvider(async () => ({ ok: true, json: async () => ({ feed: { entry: [{ 'im:name': { label: 'Titre' }, 'im:artist': { label: 'Artiste' }, 'im:image': [{ label: 'image' }] }] } }) }));
  assert.equal(provider.id, 'apple');
  assert.equal(provider.name, 'Apple');
  assert.deepEqual(await provider.getSongs(), [{ title: 'Titre', artist: 'Artiste', imageUrl: 'image' }]);
});

test('Deezer lit le classement et normalise les chansons', async () => {
  const provider = new DeezerProvider(async (url) => {
    assert.equal(url, 'https://api.deezer.com/chart/0/tracks?limit=10');
    return { ok: true, json: async () => ({ data: [{ title: 'Titre', artist: { name: 'Artiste' }, album: { cover_medium: 'image' } }, { title: 'Sans image', artist: { name: 'Artiste' } }] }) };
  });
  assert.equal(provider.id, 'deezer');
  assert.equal(provider.name, 'Deezer');
  assert.deepEqual(await provider.getSongs(), [{ title: 'Titre', artist: 'Artiste', imageUrl: 'image' }, { title: 'Sans image', artist: 'Artiste', imageUrl: null }]);
});

test('Le service sélectionne le provider et refuse les noms inconnus', async () => {
  const service = new MusicService([{ id: 'apple', name: 'Apple', getSongs: async () => ['chanson'] }, { id: 'deezer', name: 'Deezer', getSongs: async () => ['titre Deezer'] }]);
  assert.deepEqual(await service.getSongs('apple'), ['chanson']);
  assert.deepEqual(await service.getSongs('deezer'), ['titre Deezer']);
  assert.equal(await service.getSongs('spotify'), null);
  assert.equal(await service.getSongs('toString'), null);
});

test('Le service refuse les identifiants de provider en double', () => {
  const provider = { id: 'apple', name: 'Apple', getSongs: async () => [] };
  assert.throws(() => new MusicService([provider, provider]), /Duplicate provider id/);
});

test('Deezer signale les erreurs HTTP et les réponses invalides', async () => {
  await assert.rejects(new DeezerProvider(async () => ({ ok: false, status: 503 })).getSongs(), /HTTP 503/);
  await assert.rejects(new DeezerProvider(async () => ({ ok: true, json: async () => ({ error: { message: 'error' } }) })).getSongs(), /invalid response/);
});
