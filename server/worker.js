// Server su Cloudflare: un solo Durable Object tiene account, amici e stanze.
//   npx wrangler login
//   npx wrangler deploy -c server/wrangler.toml
import { Hub } from './hub.js';

export default {
  fetch(request, env) {
    if (request.headers.get('Upgrade') !== 'websocket') return new Response('TITAN CLASH: server online attivo\n');
    return env.HUB.get(env.HUB.idFromName('hub')).fetch(request);
  }
};

export class HubDO {
  constructor(state) {
    const s = state.storage;
    this.hub = new Hub({ get: k => s.get(k), put: (k, v) => s.put(k, v), delete: k => s.delete(k) });
    this.timer = null;
  }
  fetch() {
    const [client, server] = Object.values(new WebSocketPair());
    server.accept();
    const conn = this.hub.connect(t => { try { server.send(t); } catch { } }, () => server.close(1000));
    server.addEventListener('message', e => { if (typeof e.data === 'string') this.hub.receive(conn, e.data); });
    const end = () => {
      this.hub.disconnect(conn);
      if (!this.hub.conns.size) { clearInterval(this.timer); this.timer = null; }
    };
    server.addEventListener('close', end);
    server.addEventListener('error', end);
    this.timer ||= setInterval(() => this.hub.sweep(), 20000);
    return new Response(null, { status: 101, webSocket: client });
  }
}
