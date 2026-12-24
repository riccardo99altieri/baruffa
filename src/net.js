// Collegamento al server: account, amici, inviti e stanza. Qui non c'è interfaccia.
import { SERVER } from './config.js';
const KEY = 'baruffa-sessione';
/** il sito pubblico usa SERVER; altrove il gioco parla con chi lo ha servito (node server/node.js) */
export const serverURL = () => location.protocol === 'file:' || location.hostname.endsWith('.github.io') ? SERVER : (location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host + '/ws';
const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
const write = v => { try { v ? localStorage.setItem(KEY, v) : localStorage.removeItem(KEY); } catch { } };

export class Net {
  constructor() {
    this.ws = null; this.opening = null; this.handlers = {}; this.waiting = new Map(); this.rid = 0; this.delay = 1000; this.retry = null;
    this.token = read(); this.clear();
    setInterval(() => this.send({ t: 'ping' }), 20000);
  }
  clear() { this.name = null; this.friends = []; this.incoming = []; this.outgoing = []; this.lobby = null; this.invites = []; }
  on(type, f) { (this.handlers[type] ||= new Set()).add(f); return () => this.handlers[type].delete(f); }
  emit(type, data) { for (const f of this.handlers[type] || []) f(data); }
  get pending() { return this.incoming.length + this.invites.length; }
  get connecting() { return !this.name && !!this.token && !!serverURL() && (!!this.opening || !!this.retry || this.resuming); }

  /** rientra da solo se c'è una sessione salvata */
  start() { if (this.token && serverURL()) this.resume(); }
  open() {
    if (this.ws?.readyState === 1) return Promise.resolve();
    return this.opening ||= new Promise((ok, ko) => {
      const url = serverURL();
      if (!url) return ko(new Error('Il server online non è configurato'));
      const ws = new WebSocket(url), fail = () => { clearTimeout(t); this.opening = null; ko(new Error('Il server non risponde')); }, t = setTimeout(() => ws.close(), 8000);
      ws.onopen = () => { clearTimeout(t); this.ws = ws; this.opening = null; this.delay = 1000; ok(); };
      ws.onmessage = e => this.receive(e.data);
      ws.onclose = () => { if (this.ws === ws) this.lost(); else fail(); };
    });
  }
  lost() {
    const playing = this.lobby?.state === 'match', was = this.name;
    this.ws = null;
    for (const w of this.waiting.values()) w.ko(new Error('Collegamento perso'));
    this.waiting.clear(); this.clear();
    if (playing) this.emit('abort', 'Collegamento perso: sei uscito dalla partita');
    else if (was) this.emit('notice', 'Collegamento perso, riprovo…');
    this.schedule(); this.emit('change');
  }
  schedule() {
    if (!this.token || this.retry) return;
    this.retry = setTimeout(() => { this.retry = null; this.resume(); }, this.delay);
    this.delay = Math.min(15000, this.delay * 2);
  }
  async resume() {
    this.resuming = true;
    try { await this.auth('resume', { token: this.token }); }
    catch (e) { if (/Sessione scaduta/.test(e.message)) { this.token = null; write(null); } else this.schedule(); }
    this.resuming = false; this.emit('change');
  }
  send(m) { if (this.ws?.readyState === 1) this.ws.send(JSON.stringify(m)); }
  request(t, data = {}) {
    return new Promise((ok, ko) => {
      if (this.ws?.readyState !== 1) return ko(new Error('Non sei collegato al server'));
      const rid = ++this.rid, timer = setTimeout(() => { this.waiting.delete(rid); ko(new Error('Il server non risponde')); }, 15000);
      this.waiting.set(rid, { ok: r => { clearTimeout(timer); ok(r); }, ko: e => { clearTimeout(timer); ko(e); } });
      this.send({ ...data, t, rid });
    });
  }
  async auth(t, data) {
    clearTimeout(this.retry); this.retry = null;
    await this.open();
    const r = await this.request(t, data);
    this.name = r.name; this.token = r.token; write(r.token);
    this.emit('login', r.name); this.emit('change');
  }
  register(name, pass) { return this.auth('register', { name, pass }); }
  login(name, pass) { return this.auth('login', { name, pass }); }
  async logout() {
    await this.request('logout').catch(() => { });
    this.token = null; write(null); this.clear(); this.emit('change');
  }
  receive(text) {
    let m; try { m = JSON.parse(text); } catch { return; }
    if (m.t === 'ok' || m.t === 'err') {
      const w = this.waiting.get(m.rid);
      if (!w) return;
      this.waiting.delete(m.rid);
      return m.t === 'ok' ? w.ok(m) : w.ko(new Error(m.msg));
    }
    if (m.t === 'g') return this.emit('g', m);
    if (m.t === 'friends') { this.friends = m.friends; this.incoming = m.incoming; this.outgoing = m.outgoing; }
    else if (m.t === 'lobby') { this.lobby = m.lobby; if (m.lobby) this.invites = this.invites.filter(i => i.id !== m.lobby.id); }
    else if (m.t === 'invite') { this.invites = [...this.invites.filter(i => i.from !== m.from), m]; this.emit('invite', m); }
    else if (m.t === 'kicked') {
      // entrato da un altro dispositivo: qui non si rientra da soli
      const ws = this.ws, playing = this.lobby?.state === 'match';
      this.ws = null; ws.close(); this.token = null; this.clear();
      if (playing) this.emit('abort', 'Sei entrato da un altro dispositivo'); else this.emit('notice', 'Sei entrato da un altro dispositivo');
    } else if (m.t === 'notice') return this.emit('notice', m.msg);
    else if (m.t === 'match') return this.emit('match', m);
    else if (m.t === 'abort') return this.emit('abort', m.msg);
    else if (m.t === 'left') return this.emit('left', m.name);
    this.emit('change');
  }
}
