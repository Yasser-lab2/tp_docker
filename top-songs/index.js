const { Hono } = require('hono'); // Importe le framework Hono.
const { serve } = require('@hono/node-server'); // Permet de démarrer Hono avec Node.js.
const { serveStatic } = require('@hono/node-server/serve-static'); // Sert des fichiers sans les modifier.

const app = new Hono(); // Crée l'application et ses routes.

app.get('/api/songs', async (c) => { // Route GET ; c permet de construire la réponse Hono.
  // fetch appelle Apple ; await attend la réponse, un objet JavaScript de type Response.
  const response = await fetch('https://itunes.apple.com/WebObjects/MZStoreServices.woa/ws/RSS/topsongs/limit=10/json');
  if (!response.ok) return c.json({ error: 'Could not load songs.' }, 502); // Vérifie le statut HTTP.
  const data = await response.json(); // Lit le JSON et le convertit en objet JavaScript.
  return c.json(data); // Renvoie les données au client en JSON.
});

app.get('/', serveStatic({ path: './index.html' })); // Sert la page à la racine du site.


serve({ fetch: app.fetch, port: 3000 }, () => { // Démarre le serveur sur le port 3000.
  console.log('Open http://localhost:3000');
});
