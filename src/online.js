// Schermata Online: accesso, amici, inviti e stanza.
import { h, icon } from './dom.js';
import { play } from './audio.js';
import { S, save, loadout } from './store.js';
import { DIFF, MODES } from './data.js';
import { MAPN } from './maps.js';
import { serverURL } from './net.js';
import { makeBots, profile } from './netplay.js';

const STATUS = { online: 'online', stanza: 'in una stanza', partita: 'in partita', offline: 'non collegato' };
const modeName = m => (m === 'tutti' ? 'Tutti contro tutti' : `Squadre ${m} contro ${m}`);

export class Online {
  constructor(app) {
    this.app = app; this.net = app.net; this.view = '';
    this.net.on('change', () => this.refresh());
    this.net.on('login', name => { S.name = name; save(); });
    this.net.on('invite', i => this.invite(i));
    this.net.on('notice', t => this.say(t));
  }
  get ui() { return this.app.ui; }
  get here() { return this.ui.scr === 'online'; }
  say(t, c = '') { if (this.app.mode === 'gioco') this.app.hud.toast(t, 'ok'); else this.ui.toast(t, c); }
  /** esegue una richiesta e mostra l'errore se va male */
  async ask(t, data) {
    try { return await this.net.request(t, data); }
    catch (e) { play('no'); this.ui.toast(e.message, 'no'); return null; }
  }
  mine() { return { profile: profile(S.look, loadout()) }; }
  /** nella stanza si va con il look e le armi di adesso */
  sync() { if (this.net.lobby?.state === 'wait') this.net.send({ t: 'lobby.profile', ...this.mine() }); }

  open() {
    const a = this.app;
    a.stage.weapon(null); a.stage.focus(''); this.view = '';
    this.ui.show('online', this.ui.bar('Online'), this.body = h('div.body.onl'));
    if (!this.net.ws && this.net.token) this.net.resume();
    this.sync();
    this.refresh();
  }
  refresh() {
    if (!this.here) { if (this.ui.scr === 'home') this.ui.onlineDot(); return; }
    const view = !serverURL() ? 'none' : this.net.name ? 'main' : this.net.connecting ? 'wait' : 'auth';
    // il modulo e la struttura non si ricreano: si perderebbe quello che si sta scrivendo
    if (view !== this.view) {
      this.view = view;
      if (view === 'none') this.body.replaceChildren(h('p.hint', 'Il server online non è ancora configurato per questo sito. Vedi “Online” nel README.'));
      else if (view === 'wait') this.body.replaceChildren(h('p.hint', 'Collegamento al server…'));
      else if (view === 'auth') this.body.replaceChildren(this.authForm());
      else this.body.replaceChildren(h('div.col', this.roomBox = h('section')), h('div.col', this.addForm(), this.friendsBox = h('section')));
    }
    if (view === 'main') { this.roomBox.replaceChildren(...this.room()); this.friendsBox.replaceChildren(...this.friends()); }
  }

  // ---- accesso
  authForm() {
    let name, pass, busy = false;
    const go = async kind => {
      if (busy) return;
      busy = true;
      try { await this.net[kind](name.value.trim(), pass.value); play('buy'); }
      catch (e) { play('no'); this.ui.toast(e.message, 'no'); }
      busy = false;
    };
    const key = e => { if (e.key === 'Enter') go('login'); };
    return h('div.auth',
      h('p.hint', 'Per giocare con gli amici serve un account: bastano un nome utente e una password. Non c’è recupero password: segnatela.'),
      h('label', h('span', 'Nome utente'), name = h('input.txt', { maxlength: 14, autocomplete: 'username', autocapitalize: 'none', spellcheck: 'false', onkeydown: key })),
      h('label', h('span', 'Password'), pass = h('input.txt', { type: 'password', maxlength: 64, autocomplete: 'current-password', onkeydown: key })),
      h('div.row', this.ui.btn('', 'Crea account', () => go('register')), this.ui.btn('red', 'Accedi', () => go('login'))));
  }

  // ---- amici
  addForm() {
    let input;
    const go = async () => {
      const name = input.value.trim();
      if (!name) return;
      const r = await this.ask('friend.add', { name });
      if (r) { input.value = ''; this.ui.toast(r.accepted ? 'Ora siete amici' : 'Invito inviato', 'ok'); }
    };
    return h('section', h('h3', 'Aggiungi un amico'), h('div.add', input = h('input.txt', { maxlength: 14, placeholder: 'Nome utente', 'aria-label': 'Nome utente dell’amico', autocapitalize: 'none', autocomplete: 'off', spellcheck: 'false', onkeydown: e => { if (e.key === 'Enter') go(); } }), this.ui.btn('red', 'Invita', go)));
  }
  row(name, sub, cls, ...end) { return h('div.pl' + (cls ? '.' + cls : ''), h('div.who', h('b', name), sub ? h('span', sub) : null), h('div.row', ...end)); }
  friends() {
    const n = this.net, L = n.lobby, inRoom = name => L?.members.some(m => m.name === name);
    const order = { online: 0, stanza: 1, partita: 2, offline: 3 };
    return [
      n.incoming.length ? h('section', h('h3', 'Ti hanno chiesto l’amicizia'), n.incoming.map(f => this.row(f, '', 'new',
        this.ui.btn('mini.red', 'Accetta', () => this.ask('friend.accept', { name: f })), this.ui.btn('mini', 'No', () => this.ask('friend.remove', { name: f }))))) : null,
      h('section', h('h3', 'Amici'), n.friends.length ? [...n.friends].sort((a, b) => order[a.status] - order[b.status] || a.name.localeCompare(b.name)).map(f => this.row(f.name, STATUS[f.status], f.status,
        L && L.state === 'wait' && f.status !== 'offline' && !inRoom(f.name) ? this.ui.btn('mini.red', 'Invita in stanza', async () => { if (await this.ask('lobby.invite', { name: f.name })) this.ui.toast(`Invito mandato a ${f.name}`, 'ok'); }) : null,
        h('button.x', { 'aria-label': 'Togli ' + f.name, onclick: () => this.ui.ask('Togliere dagli amici?', f.name, 'Togli', () => this.ask('friend.remove', { name: f.name })) }, icon('x'))))
        : h('p.hint', 'Nessun amico ancora. Scrivi il suo nome utente qui sopra.')),
      n.outgoing.length ? h('section', h('h3', 'Inviti mandati'), n.outgoing.map(f => this.row(f, 'in attesa', '', this.ui.btn('mini', 'Ritira', () => this.ask('friend.remove', { name: f }))))) : null,
      h('p.hint.acc', `Sei ${n.name}. `, h('button.link', { onclick: () => this.ui.ask('Uscire dall’account?', 'Monete e armi restano su questo dispositivo.', 'Esci', () => n.logout()) }, 'Esci'))
    ].filter(Boolean);
  }

  // ---- stanza
  room() {
    const n = this.net, L = n.lobby;
    if (!L) return [
      h('h3', 'Gioca con gli amici'),
      ...n.invites.map(i => this.row(i.from, 'ti invita nella sua stanza', 'new', this.ui.btn('mini.red', 'Entra', () => this.join(i)), this.ui.btn('mini', 'No', () => this.refuse(i)))),
      h('p.hint', 'Crea una stanza e invita gli amici, oppure aspetta un loro invito.'),
      h('div.row', this.ui.btn('red', 'Crea stanza', () => { this.app.full(); this.ask('lobby.create', this.mine()); }, 'buy'))];
    const host = L.host === n.name, o = L.settings, teams = o.mode !== 'tutti', me = L.members.find(m => m.name === n.name);
    const seg = (label, key, list) => h('div.f', h('span', label), this.ui.seg(list, o[key], v => this.ask('lobby.settings', { settings: { [key]: v } })));
    const members = list => list.map(m => this.row(m.name, m.name === L.host ? 'capo stanza' : '', m.name === n.name ? 'self' : '',
      host && m.name !== n.name && L.state === 'wait' ? this.ui.btn('mini', 'Togli', () => this.ask('lobby.kick', { name: m.name })) : null));
    return [
      h('h3', host ? 'La tua stanza' : `Stanza di ${L.host}`),
      teams ? h('div.teams2', [0, 1].map(t => h('div', h('h4', t ? 'Squadra Rossa' : 'Squadra Blu'), members(L.members.filter(m => m.team === t)),
        me.team !== t && L.state === 'wait' ? this.ui.btn('mini', 'Passa qui', () => this.ask('lobby.team', { team: t })) : null))) : h('div', members(L.members)),
      host && L.state === 'wait' ? h('div.opts',
        h('div.f', h('span', 'Mappa'), h('select.sel', { onchange: e => this.ask('lobby.settings', { settings: { map: e.target.value } }) }, Object.entries(MAPN).map(([k, [n]]) => h('option', { value: k, selected: k === o.map }, n)))),
        seg('Modalità', 'mode', MODES),
        teams ? null : seg('Bot', 'bots', [0, 3, 5, 7, 9].map(x => [x, x])),
        seg('Forza bot', 'diff', Object.entries(DIFF).map(([k, v]) => [k, v.n])),
        seg('Durata', 'time', [3, 5, 8, 12].map(x => [x, x + ' min'])),
        seg('Obiettivo', 'goal', [10, 20, 30, 50].map(x => [x, x])))
        : h('p.hint', `${MAPN[o.map]?.[0] || o.map} · ${modeName(o.mode)}${teams ? '' : ` · ${o.bots} bot`} · bot ${DIFF[o.diff].n.toLowerCase()} · ${o.time} minuti · a ${o.goal} stesi`),
      teams ? h('p.hint', 'I posti vuoti nelle squadre li prendono i bot.') : null,
      L.state === 'match' ? h('p.hint', 'Partita in corso.') : host ? null : h('p.hint', `Aspetta che ${L.host} avvii la partita.`),
      h('div.row', this.ui.btn('', 'Esci dalla stanza', () => this.ask('lobby.leave'), 'back'), host && L.state === 'wait' ? this.ui.btn('red', 'Avvia partita', () => this.start(), 'buy') : null)
    ].filter(Boolean);
  }
  start() {
    const L = this.net.lobby;
    this.app.audio.init(); this.app.full();
    this.net.send({ t: 'lobby.profile', ...this.mine() });
    return this.ask('lobby.start', { bots: makeBots(L.settings, L.members) });
  }
  async join(i) {
    this.app.audio.init(); this.app.full();
    this.net.invites = this.net.invites.filter(x => x !== i);
    await this.ask('lobby.join', { id: i.id, ...this.mine() });
    this.refresh();
  }
  refuse(i) {
    this.net.invites = this.net.invites.filter(x => x !== i);
    this.net.send({ t: 'lobby.decline', id: i.id });
    this.refresh();
  }
  /** un invito arrivato mentre si fa altro */
  invite(i) {
    play('sell');
    if (this.app.mode === 'gioco') return this.say(`${i.from} ti invita: apri Online a fine partita`);
    if (this.here) return;
    const d = this.ui.dialog(h('h2', `${i.from} ti invita`), h('p', modeName(i.settings.mode) + ' · ' + (MAPN[i.settings.map]?.[0] || i.settings.map)), h('div.row',
      this.ui.btn('', 'No', () => { d.remove(); this.refuse(i); }, 'back'),
      this.ui.btn('red', 'Entra', async () => { d.remove(); await this.app.leaveResults(); this.open(); this.join(i); })));
  }
}
