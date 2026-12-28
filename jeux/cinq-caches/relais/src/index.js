// Relais du jeu Cinq cachés : une table = un objet qui garde les messages et les transmet aux joueurs connectés.
// Les messages arrivent déjà chiffrés par les téléphones ; le relais ne peut pas les lire.
import { DurableObject } from 'cloudflare:workers';

const DUREE = 12 * 3600 * 1000; // une table inactive est effacée après 12 h
const JOUEURS = 12, MESSAGES = 200, TAILLE = 20000;

export class Table extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong'));
  }
  async fetch() {
    if (this.ctx.getWebSockets().length >= JOUEURS) return new Response('Table complète', { status: 429 });
    const { 0: client, 1: serveur } = new WebSocketPair();
    this.ctx.acceptWebSocket(serveur);
    for (const [k, m] of await this.ctx.storage.list()) serveur.send(JSON.stringify({ k, m }));
    serveur.send('{"pret":1}');
    return new Response(null, { status: 101, webSocket: client });
  }
  async webSocketMessage(ws, brut) {
    if (typeof brut !== 'string' || brut.length > TAILLE) return;
    let x; try { x = JSON.parse(brut); } catch { return; }
    if (typeof x.k !== 'string' || !/^[\w-]{1,80}$/.test(x.k) || typeof x.m !== 'string') return;
    if (x.m === '') await this.ctx.storage.delete(x.k);
    else {
      if ((await this.ctx.storage.get(x.k)) === undefined && (await this.ctx.storage.list()).size >= MESSAGES) return;
      await this.ctx.storage.put(x.k, x.m);
      if ((await this.ctx.storage.getAlarm() ?? 0) < Date.now() + DUREE / 2) await this.ctx.storage.setAlarm(Date.now() + DUREE);
      const copie = JSON.stringify({ k: x.k, m: x.m });
      for (const a of this.ctx.getWebSockets()) if (a !== ws) try { a.send(copie); } catch {}
    }
    ws.send(JSON.stringify({ ok: x.id }));
  }
  webSocketClose(ws) { try { ws.close(); } catch {} }
  async alarm() { for (const a of this.ctx.getWebSockets()) try { a.close(1000); } catch {} await this.ctx.storage.deleteAll(); }
}

export default {
  async fetch(req, env) {
    const t = new URL(req.url).pathname.match(/^\/t\/([0-9a-f]{32})$/);
    if (!t) return new Response('Le relais de Cinq cachés fonctionne.', { headers: { 'content-type': 'text/plain; charset=utf-8', 'access-control-allow-origin': '*' } });
    if (req.headers.get('Upgrade') !== 'websocket') return new Response('WebSocket attendu', { status: 426 });
    return env.TABLES.get(env.TABLES.idFromName(t[1])).fetch(req);
  }
};
