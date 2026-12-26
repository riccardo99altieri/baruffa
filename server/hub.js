// Server di TITAN CLASH: account, amici, stanze e inoltro della partita.
// Non dipende dalla piattaforma: lo usano node.js (computer di casa) e worker.js (Cloudflare).
// store: { get(k), put(k, v), delete(k) }, anche asincroni.
const NAME = /^[A-Za-z0-9_]{3,14}$/, ITERATIONS = 100000, SESSION_MS = 90 * 864e5, MAX_MEMBERS = 10, MAX_FRIENDS = 100, MAX_REQUESTS = 50;
export const MAX_MESSAGE = 65536;
export const SETTINGS = { map: ['borgo', 'porto', 'caserma', 'rocca', 'serra', 'villa', 'fabbrica', 'arena', 'lido'], mode: ['tutti', 1, 2, 3, 4, 5], bots: [0, 3, 5, 7, 9, 11], diff: ['facile', 'normale', 'difficile', 'incubo'], time: [3, 5, 8, 12], goal: [10, 20, 30, 50] };
const DEFAULTS = { map: 'borgo', mode: 'tutti', bots: 3, diff: 'normale', time: 5, goal: 20 };

const enc = new TextEncoder();
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
const random = n => hex(crypto.getRandomValues(new Uint8Array(n)));
const sha = async s => hex(await crypto.subtle.digest('SHA-256', enc.encode(s)));
async function hashPass(pass, salt) {
  const key = await crypto.subtle.importKey('raw', enc.encode(pass), 'PBKDF2', false, ['deriveBits']);
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(salt), iterations: ITERATIONS }, key, 256));
}
/** errore da mostrare al giocatore */
class Fail extends Error { }
const low = s => String(s ?? '').toLowerCase();
const has = (list, name) => list.some(x => low(x) === low(name));
const without = (list, name) => list.filter(x => low(x) !== low(name));
const profileOf = p => (p && typeof p === 'object' && JSON.stringify(p).length <= 8000 ? p : null);

export class Hub {
  constructor(store, now = Date.now) {
    this.store = store; this.now = now;
    this.conns = new Set(); this.online = new Map(); this.lobbies = new Map(); this.fails = new Map();
    this.lockTail = Promise.resolve(); this.registrations = [];
  }

  // ---- connessioni
  /** send(testo) e close() sono del trasporto */
  connect(send, close) {
    const c = { raw: send, close, key: null, name: null, lobby: null, token: null, seen: this.now(), bucket: 200, last: this.now(), tries: 0, tail: Promise.resolve() };
    c.send = m => c.raw(JSON.stringify(m));
    this.conns.add(c);
    return c;
  }
  /** i messaggi di una connessione vengono trattati in ordine di arrivo */
  receive(c, text) {
    const t = this.now();
    c.bucket = Math.min(200, c.bucket + (t - c.last) * .08) - 1; c.last = c.seen = t;
    if (c.bucket < 0 || text.length > MAX_MESSAGE) return this.drop(c);
    c.tail = c.tail.then(() => this.handle(c, text)).catch(e => console.error(e));
    return c.tail;
  }
  disconnect(c) {
    if (!this.conns.delete(c)) return;
    if (!c.key || this.online.get(c.key) !== c) return;
    this.online.delete(c.key);
    this.leave(c);
    return this.notifyFriends(c.key);
  }
  drop(c) { const done = this.disconnect(c); try { c.close(); } catch { } return done; }
  /** chiude chi non si fa vivo da un pezzo (il gioco manda un ping ogni 20 secondi, meno se in secondo piano) */
  sweep() { for (const c of this.conns) if (this.now() - c.seen > 150000) this.drop(c); }

  async handle(c, text) {
    if (!this.conns.has(c)) return;
    let m; try { m = JSON.parse(text); } catch { return this.drop(c); }
    if (!m || typeof m.t !== 'string') return;
    if (m.t === 'ping') return c.send({ t: 'pong' });
    if (m.t === 'g') return this.relay(c, m);
    try {
      const f = Object.hasOwn(HANDLERS, m.t) ? HANDLERS[m.t] : null;
      if (!f) throw new Fail('Richiesta sconosciuta');
      if (!c.key && !['register', 'login', 'resume'].includes(m.t)) throw new Fail('Accedi prima');
      const r = await f.call(this, c, m);
      c.send({ ...r, t: 'ok', rid: m.rid });
    } catch (e) {
      if (!(e instanceof Fail)) console.error(e);
      c.send({ t: 'err', rid: m.rid, msg: e instanceof Fail ? e.message : 'Errore del server, riprova' });
    }
  }

  /** le modifiche agli account avvengono una alla volta */
  lock(f) { const p = this.lockTail.then(f); this.lockTail = p.catch(() => { }); return p; }
  user(name) { return this.store.get('u:' + low(name)); }
  save(u) { return this.store.put('u:' + low(u.name), u); }

  // ---- account
  async open(c, u) {
    const token = random(24);
    await this.store.put('s:' + await sha(token), { key: low(u.name), at: this.now() });
    await this.attach(c, u, token);
    return { name: u.name, token };
  }
  async attach(c, u, token) {
    const key = low(u.name);
    if (c.key && c.key !== key) await this.detach(c);
    const old = this.online.get(key);
    if (old && old !== c) { old.send({ t: 'kicked' }); await this.drop(old); }
    if (!this.conns.has(c)) return;
    Object.assign(c, { key, name: u.name, token });
    this.online.set(key, c);
    await this.pushFriends(key);
    await this.notifyFriends(key);
  }
  async detach(c) {
    const key = c.key;
    if (!key) return;
    this.leave(c);
    if (this.online.get(key) === c) this.online.delete(key);
    c.key = c.name = c.token = null;
    await this.notifyFriends(key);
  }

  // ---- amici
  status(key) {
    const c = this.online.get(key);
    return !c ? 'offline' : c.lobby?.state === 'match' ? 'partita' : c.lobby ? 'stanza' : 'online';
  }
  async pushFriends(key) {
    if (!this.online.has(key)) return;
    const u = await this.user(key), c = this.online.get(key);
    if (u && c) c.send({ t: 'friends', friends: u.friends.map(n => ({ name: n, status: this.status(low(n)) })), incoming: u.in, outgoing: u.out });
  }
  async notifyFriends(key) {
    const u = await this.user(key);
    for (const n of u?.friends || []) await this.pushFriends(low(n));
  }

  // ---- stanze
  view(l) { return { id: l.id, host: l.members.get(l.host).name, state: l.state, settings: l.settings, members: [...l.members.values()].map(m => ({ name: m.name, team: m.team })) }; }
  cast(l, message, except) { const text = JSON.stringify(message); for (const m of l.members.values()) if (m.conn !== except) m.conn.raw(text); }
  pushLobby(l) { this.cast(l, { t: 'lobby', lobby: this.view(l) }); }
  statusChanged(l) { for (const k of l.members.keys()) this.notifyFriends(k).catch(e => console.error(e)); }
  mine(c, host) {
    const l = c.lobby;
    if (!l) throw new Fail('Non sei in una stanza');
    if (host && l.host !== c.key) throw new Fail('Può farlo solo chi ha creato la stanza');
    return l;
  }
  waiting(c, host) { const l = this.mine(c, host); if (l.state !== 'wait') throw new Fail('La partita è già iniziata'); return l; }
  join(c, l, profile) {
    const teams = [0, 1].map(t => [...l.members.values()].filter(m => m.team === t).length);
    l.members.set(c.key, { conn: c, name: c.name, team: teams[1] < teams[0] ? 1 : 0, profile: profileOf(profile) });
    l.invited.delete(c.key);
    c.lobby = l;
    this.pushLobby(l);
    this.statusChanged(l);
  }
  leave(c) {
    const l = c.lobby;
    if (!l) return;
    c.lobby = null;
    l.members.delete(c.key);
    c.send({ t: 'lobby', lobby: null });
    if (!l.members.size) { this.lobbies.delete(l.id); }
    else {
      if (l.host === c.key) {
        l.host = l.members.keys().next().value;
        if (l.state === 'match') { l.state = 'wait'; this.cast(l, { t: 'abort', msg: 'L’host è uscito: partita terminata' }); }
      } else if (l.state === 'match') this.cast(l, { t: 'left', name: c.name });
      this.pushLobby(l);
      this.statusChanged(l);
    }
    this.notifyFriends(c.key).catch(e => console.error(e));
  }
  relay(c, m) {
    const l = c.lobby;
    if (!l || l.state !== 'match' || !m.d || typeof m.d !== 'object') return;
    this.cast(l, { t: 'g', from: c.name, d: m.d }, c);
  }
}

const HANDLERS = {
  async register(c, m) {
    const name = String(m.name ?? ''), pass = String(m.pass ?? '');
    if (!NAME.test(name)) throw new Fail('Nome utente: da 3 a 14 lettere, numeri o _');
    if (pass.length < 6 || pass.length > 64) throw new Fail('La password deve avere da 6 a 64 caratteri');
    this.registrations = this.registrations.filter(t => this.now() - t < 60000);
    if (++c.tries > 10 || this.registrations.length >= 20) throw new Fail('Troppi tentativi, aspetta un minuto');
    return this.lock(async () => {
      if (await this.user(name)) throw new Fail('Questo nome utente è già preso');
      const salt = random(16), u = { name, salt, hash: await hashPass(pass, salt), friends: [], in: [], out: [] };
      await this.save(u);
      this.registrations.push(this.now());
      return this.open(c, u);
    });
  },
  async login(c, m) {
    const name = String(m.name ?? ''), pass = String(m.pass ?? ''), key = low(name), f = this.fails.get(key);
    if (++c.tries > 10 || (f && f.n >= 5 && this.now() - f.at < 60000)) throw new Fail('Troppi tentativi, aspetta un minuto');
    const u = NAME.test(name) && pass.length <= 64 ? await this.user(name) : null;
    if (!u || await hashPass(pass, u.salt) !== u.hash) {
      if (this.fails.size > 1000) this.fails.clear();
      this.fails.set(key, { n: f && this.now() - f.at < 60000 ? f.n + 1 : 1, at: this.now() });
      throw new Fail('Nome utente o password sbagliati');
    }
    this.fails.delete(key);
    return this.lock(() => this.open(c, u));
  },
  async resume(c, m) {
    const token = String(m.token ?? ''), id = 's:' + await sha(token);
    return this.lock(async () => {
      const s = await this.store.get(id), u = s && this.now() - s.at < SESSION_MS ? await this.user(s.key) : null;
      if (!u) { if (s) await this.store.delete(id); throw new Fail('Sessione scaduta: accedi di nuovo'); }
      await this.store.put(id, { key: s.key, at: this.now() });
      await this.attach(c, u, token);
      return { name: u.name, token };
    });
  },
  async logout(c) {
    await this.store.delete('s:' + await sha(c.token));
    await this.detach(c);
  },

  async 'friend.add'(c, m) {
    return this.lock(async () => {
      const me = await this.user(c.key), them = NAME.test(String(m.name)) ? await this.user(m.name) : null;
      if (!them) throw new Fail('Nessun giocatore con questo nome');
      if (low(them.name) === c.key) throw new Fail('Sei tu!');
      if (has(me.friends, them.name)) throw new Fail(`${them.name} è già tra i tuoi amici`);
      if (has(me.out, them.name)) throw new Fail('Invito già inviato');
      const accept = has(me.in, them.name);
      if (me.friends.length >= MAX_FRIENDS || them.friends.length >= MAX_FRIENDS) throw new Fail('Lista amici piena');
      if (accept) befriend(me, them);
      else {
        if (them.in.length >= MAX_REQUESTS || me.out.length >= MAX_REQUESTS) throw new Fail('Troppi inviti in attesa');
        me.out.push(them.name); them.in.push(me.name);
      }
      await this.save(me); await this.save(them);
      this.online.get(low(them.name))?.send({ t: 'notice', msg: accept ? `Ora tu e ${me.name} siete amici` : `${me.name} ti ha chiesto l’amicizia` });
      await this.pushFriends(c.key); await this.pushFriends(low(them.name));
      return { accepted: accept };
    });
  },
  async 'friend.accept'(c, m) {
    return this.lock(async () => {
      const me = await this.user(c.key);
      if (!has(me.in, m.name)) throw new Fail('Invito non più valido');
      const them = await this.user(m.name);
      befriend(me, them);
      await this.save(me); await this.save(them);
      this.online.get(low(them.name))?.send({ t: 'notice', msg: `${me.name} ha accettato il tuo invito` });
      await this.pushFriends(c.key); await this.pushFriends(low(them.name));
    });
  },
  /** toglie un amico, rifiuta un invito ricevuto o ritira un invito mandato */
  async 'friend.remove'(c, m) {
    return this.lock(async () => {
      const me = await this.user(c.key), them = await this.user(m.name);
      if (!them) return;
      for (const k of ['friends', 'in', 'out']) { me[k] = without(me[k], them.name); them[k] = without(them[k], me.name); }
      await this.save(me); await this.save(them);
      await this.pushFriends(c.key); await this.pushFriends(low(them.name));
    });
  },

  'lobby.create'(c, m) {
    this.leave(c);
    const l = { id: random(6), host: c.key, members: new Map(), invited: new Set(), settings: { ...DEFAULTS }, state: 'wait' };
    this.lobbies.set(l.id, l);
    this.join(c, l, m.profile);
  },
  async 'lobby.invite'(c, m) {
    const l = this.waiting(c), me = await this.user(c.key), key = low(m.name), them = this.online.get(key);
    if (!has(me.friends, key)) throw new Fail('Puoi invitare solo i tuoi amici');
    if (!them) throw new Fail('Non è online');
    if (l.members.has(key)) throw new Fail('È già nella stanza');
    l.invited.add(key);
    them.send({ t: 'invite', id: l.id, from: c.name, settings: l.settings });
  },
  'lobby.join'(c, m) {
    const l = this.lobbies.get(String(m.id));
    if (!l || !l.invited.has(c.key)) throw new Fail('Questa stanza non c’è più');
    if (l.state !== 'wait') throw new Fail('La partita è già iniziata: fatti invitare dopo');
    if (l.members.size >= MAX_MEMBERS) throw new Fail('La stanza è piena');
    this.leave(c);
    this.join(c, l, m.profile);
  },
  'lobby.decline'(c, m) {
    const l = this.lobbies.get(String(m.id));
    if (!l || !l.invited.delete(c.key)) return;
    l.members.get(l.host).conn.send({ t: 'notice', msg: `${c.name} ha rifiutato l’invito` });
  },
  'lobby.leave'(c) { this.leave(c); },
  'lobby.kick'(c, m) {
    const l = this.waiting(c, true), them = l.members.get(low(m.name));
    if (!them || them.conn === c) return;
    this.leave(them.conn);
    them.conn.send({ t: 'notice', msg: 'Sei stato tolto dalla stanza' });
  },
  'lobby.settings'(c, m) {
    const l = this.waiting(c, true);
    for (const [k, allowed] of Object.entries(SETTINGS)) if (allowed.includes(m.settings?.[k])) l.settings[k] = m.settings[k];
    this.pushLobby(l);
  },
  'lobby.team'(c, m) {
    const l = this.waiting(c);
    l.members.get(c.key).team = m.team === 1 ? 1 : 0;
    this.pushLobby(l);
  },
  'lobby.profile'(c, m) { if (c.lobby) c.lobby.members.get(c.key).profile = profileOf(m.profile); },
  'lobby.start'(c, m) {
    const l = this.waiting(c, true), size = l.settings.mode === 'tutti' ? 0 : l.settings.mode, members = [...l.members.values()];
    if (size && [0, 1].some(t => members.filter(x => x.team === t).length > size)) throw new Fail(`In ${size}v${size} ogni squadra ha al massimo ${size} giocatori: cambiate squadra o modalità`);
    const bots = Array.isArray(m.bots) ? m.bots.slice(0, 11) : [];
    l.state = 'match';
    l.invited.clear();
    this.cast(l, { t: 'match', id: random(4), settings: l.settings, host: c.name, players: members.map(x => ({ name: x.name, team: x.team, profile: x.profile })), bots });
    this.pushLobby(l);
    this.statusChanged(l);
  },
  'lobby.end'(c) {
    const l = this.mine(c, true);
    if (l.state !== 'match') return;
    l.state = 'wait';
    this.pushLobby(l);
    this.statusChanged(l);
  }
};

function befriend(a, b) {
  for (const [x, y] of [[a, b], [b, a]]) { x.in = without(x.in, y.name); x.out = without(x.out, y.name); if (!has(x.friends, y.name)) x.friends.push(y.name); }
}
