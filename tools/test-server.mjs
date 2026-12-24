// Prova il server vero: account, amici, stanze e inoltro della partita.
//   node tools/test-server.mjs
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { start } from '../server/node.js';

const dir = await mkdtemp(path.join(os.tmpdir(), 'baruffa-')), data = path.join(dir, 'db.json');
let server = await start({ port: 0, data });
const clients = [];

async function client() {
  const ws = new WebSocket(`ws://localhost:${server.port}/ws`), inbox = [], waiting = [];
  await new Promise((ok, ko) => { ws.onopen = ok; ws.onerror = ko; });
  ws.onmessage = e => { inbox.push(JSON.parse(e.data)); for (const w of [...waiting]) w(); };
  let rid = 0;
  const c = {
    ws, inbox,
    /** aspetta un messaggio non ancora consumato che soddisfi la condizione */
    next(test, ms = 3000) {
      return new Promise((ok, ko) => {
        const t = setTimeout(() => ko(new Error('nessuna risposta: ' + test)), ms);
        const look = () => { const i = inbox.findIndex(test); if (i < 0) return; clearTimeout(t); waiting.splice(waiting.indexOf(look), 1); ok(inbox.splice(i, 1)[0]); };
        waiting.push(look); look();
      });
    },
    ask(t, o = {}) { const id = ++rid; ws.send(JSON.stringify({ ...o, t, rid: id })); return c.next(m => m.rid === id); },
    async ok(t, o) { const r = await c.ask(t, o); assert.equal(r.t, 'ok', `${t}: ${r.msg}`); return r; },
    async fails(t, o, re) { const r = await c.ask(t, o); assert.equal(r.t, 'err', `${t} doveva fallire`); if (re) assert.match(r.msg, re); },
    relay: d => ws.send(JSON.stringify({ t: 'g', d }))
  };
  clients.push(c);
  return c;
}
const step = s => console.log('  ok', s);

try {
  const a = await client(), b = await client();
  await a.fails('friend.add', { name: 'x' }, /Accedi/);
  await a.fails('register', { name: 'no', pass: 'segretissima' }, /Nome utente/);
  await a.fails('register', { name: 'Anna', pass: '123' }, /password/);
  const anna = await a.ok('register', { name: 'Anna', pass: 'segretissima' });
  await b.fails('register', { name: 'anna', pass: 'segretissima' }, /già preso/);
  await b.ok('register', { name: 'Bruno', pass: 'parolaordine' });
  await b.fails('login', { name: 'Anna', pass: 'sbagliata' }, /sbagliati/);
  step('registrazione e accesso');

  await a.fails('friend.add', { name: 'Nessuno' }, /Nessun giocatore/);
  await a.fails('friend.add', { name: 'ANNA' }, /Sei tu/);
  await a.ok('friend.add', { name: 'bruno' });
  await a.fails('friend.add', { name: 'Bruno' }, /già inviato/);
  await b.next(m => m.t === 'friends' && m.incoming.includes('Anna'));
  await b.ok('friend.accept', { name: 'Anna' });
  await a.next(m => m.t === 'friends' && m.friends.some(f => f.name === 'Bruno' && f.status === 'online'));
  step('invito e amicizia');

  await a.ok('lobby.create', { profile: { look: {}, items: [] } });
  await a.ok('lobby.invite', { name: 'Bruno' });
  const invite = await b.next(m => m.t === 'invite');
  assert.equal(invite.from, 'Anna');
  await b.ok('lobby.join', { id: invite.id, profile: { look: {}, items: [] } });
  const full = await a.next(m => m.t === 'lobby' && m.lobby?.members.length === 2);
  assert.deepEqual(full.lobby.members.map(m => m.team), [0, 1]);
  await b.fails('lobby.settings', { settings: { map: 'porto' } }, /solo chi ha creato/);
  await b.fails('lobby.start', {}, /solo chi ha creato/);
  await a.ok('lobby.settings', { settings: { map: 'porto', mode: 1, goal: 999 } });
  const set = await b.next(m => m.t === 'lobby' && m.lobby?.settings.map === 'porto');
  assert.equal(set.lobby.settings.goal, 20, 'valori fuori lista ignorati');
  await b.ok('lobby.team', { team: 0 });
  await a.fails('lobby.start', { bots: [] }, /al massimo 1/);
  await b.ok('lobby.team', { team: 1 });
  await a.ok('lobby.start', { bots: [{ name: 'Bot' }] });
  const match = await b.next(m => m.t === 'match');
  assert.equal(match.host, 'Anna');
  assert.deepEqual(match.players.map(p => p.name), ['Anna', 'Bruno']);
  await a.next(m => m.t === 'friends' && m.friends.some(f => f.status === 'partita'));
  step('stanza, invito e avvio');

  a.relay({ s: [1, 2, 3] });
  const got = await b.next(m => m.t === 'g');
  assert.equal(got.from, 'Anna');
  assert.deepEqual(got.d, { s: [1, 2, 3] });
  assert.ok(!a.inbox.some(m => m.t === 'g'), 'niente eco');
  step('inoltro della partita');

  a.ws.close();
  await b.next(m => m.t === 'abort');
  const alone = await b.next(m => m.t === 'lobby' && m.lobby?.host === 'Bruno');
  assert.equal(alone.lobby.state, 'wait');
  await b.next(m => m.t === 'friends' && m.friends.some(f => f.name === 'Anna' && f.status === 'offline'));
  step('uscita dell’host');

  await server.close();
  const raw = await readFile(data, 'utf8');
  assert.ok(!raw.includes('segretissima') && !raw.includes(anna.token), 'password e sessioni mai in chiaro');
  server = await start({ port: 0, data });
  const c = await client();
  const back = await c.ok('resume', { token: anna.token });
  assert.equal(back.name, 'Anna');
  await c.next(m => m.t === 'friends' && m.friends.some(f => f.name === 'Bruno'));
  const d = await client();
  await d.ok('login', { name: 'ANNA', pass: 'segretissima' });
  await c.next(m => m.t === 'kicked');
  step('riavvio: account, amici e sessione restano; un solo dispositivo per account');

  await d.ok('logout');
  await d.fails('resume', { token: 'inventato' }, /scaduta/);
  const e = await client();
  for (let i = 0; i < 5; i++) await e.fails('login', { name: 'Bruno', pass: 'sbagliata' + i });
  await e.fails('login', { name: 'Bruno', pass: 'parolaordine' }, /Troppi tentativi/);
  step('uscita e blocco dei tentativi');

  for (const p of ['/', '/style.css']) assert.equal((await fetch(`http://localhost:${server.port}${p}`)).status, 200, p);
  for (const p of ['/server/data/db.json', '/server/hub.js', '/package.json', '/assets/%2e%2e/package.json']) assert.equal((await fetch(`http://localhost:${server.port}${p}`)).status, 404, p);
  step('file del gioco serviti, il resto no');
  console.log('OK');
} finally {
  for (const c of clients) c.ws.close();
  await server.close();
  await rm(dir, { recursive: true, force: true });
}
