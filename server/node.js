// Server da computer: serve il gioco e l'online insieme, senza dipendenze.
//   node server/node.js [porta]  poi apri http://localhost:8123 (o l'IP del computer dagli altri dispositivi)
import http from 'node:http';
import { createHash } from 'node:crypto';
import { readFile, writeFile, rename, mkdir } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { Hub, MAX_MESSAGE } from './hub.js';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
// solo i file del gioco: mai sorgenti, server o dati degli account
const PUBLIC = /^(index\.html|game\.js(\.LEGAL\.txt)?|style\.css|manifest\.webmanifest|(assets|fonts|icons)(\/[\w-]+)*\/[\w-]+\.\w+)$/;
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.bin': 'application/octet-stream', '.txt': 'text/plain; charset=utf-8' };

/** archivio su file JSON, scritto in modo atomico */
function fileStore(file) {
  let data = {};
  try { data = JSON.parse(readFileSync(file, 'utf8')); } catch (e) { if (e.code !== 'ENOENT') throw e; }
  let timer = null, tail = Promise.resolve();
  const flush = () => {
    clearTimeout(timer); timer = null;
    return tail = tail.then(async () => { await mkdir(path.dirname(file), { recursive: true }); await writeFile(file + '.tmp', JSON.stringify(data)); await rename(file + '.tmp', file); }).catch(e => console.error('Salvataggio non riuscito:', e.message));
  };
  const later = () => { timer ||= setTimeout(flush, 200); };
  return {
    get: k => Object.hasOwn(data, k) ? structuredClone(data[k]) : undefined,
    put: (k, v) => { data[k] = structuredClone(v); later(); },
    delete: k => { delete data[k]; later(); },
    flush
  };
}

/** WebSocket (RFC 6455), quanto basta: messaggi di testo, ping e chiusura */
function upgrade(hub, req, socket) {
  const key = req.headers['sec-websocket-key'];
  if (req.url.split('?')[0] !== '/ws' || req.headers.upgrade?.toLowerCase() !== 'websocket' || !key) return socket.destroy();
  socket.write('HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ' + createHash('sha1').update(key + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64') + '\r\n\r\n');
  socket.setNoDelay(true);
  const write = (op, data) => {
    if (!socket.writable) return;
    if (socket.writableLength > 4e6) return socket.destroy(); // client troppo lento
    const n = data.length, head = Buffer.alloc(n < 126 ? 2 : n < 65536 ? 4 : 10);
    head[0] = 0x80 | op;
    if (n < 126) head[1] = n; else if (n < 65536) { head[1] = 126; head.writeUInt16BE(n, 2); } else { head[1] = 127; head.writeBigUInt64BE(BigInt(n), 2); }
    socket.write(Buffer.concat([head, data]));
  };
  const conn = hub.connect(t => write(1, Buffer.from(t)), () => { write(8, Buffer.alloc(0)); socket.end(); });
  let buf = Buffer.alloc(0), parts = [], size = 0;
  socket.on('data', chunk => {
    buf = Buffer.concat([buf, chunk]);
    while (buf.length >= 2) {
      const fin = buf[0] & 0x80, op = buf[0] & 15, masked = buf[1] & 0x80;
      let len = buf[1] & 127, off = 2;
      if (len === 126) { if (buf.length < 4) return; len = buf.readUInt16BE(2); off = 4; }
      else if (len === 127) { if (buf.length < 10) return; len = Number(buf.readBigUInt64BE(2)); off = 10; }
      if (!masked || len + size > MAX_MESSAGE * 3) return socket.destroy();
      if (buf.length < off + 4 + len) return;
      const mask = buf.subarray(off, off + 4), data = Buffer.from(buf.subarray(off + 4, off + 4 + len));
      for (let i = 0; i < data.length; i++) data[i] ^= mask[i & 3];
      buf = buf.subarray(off + 4 + len);
      if (op === 8) { write(8, Buffer.alloc(0)); return socket.end(); }
      if (op === 9) write(10, data);
      else if (op === 0 || op === 1) {
        parts.push(data); size += data.length;
        if (fin) { const text = Buffer.concat(parts).toString('utf8'); parts = []; size = 0; hub.receive(conn, text); }
      }
    }
  });
  socket.on('error', () => socket.destroy());
  socket.on('close', () => hub.disconnect(conn));
}

export function start({ port = 8123, data = path.join(ROOT, 'server', 'data', 'db.json') } = {}) {
  const store = fileStore(data), hub = new Hub(store), sockets = new Set();
  const server = http.createServer(async (req, res) => {
    let p; try { p = decodeURIComponent(req.url.split('?')[0]).slice(1) || 'index.html'; } catch { p = ''; }
    if (!PUBLIC.test(p)) { res.writeHead(404); return res.end('Non trovato'); }
    try {
      const body = await readFile(path.join(ROOT, p));
      res.writeHead(200, { 'content-type': TYPES[path.extname(p)] || 'application/octet-stream', 'cache-control': 'no-cache' });
      res.end(body);
    } catch { res.writeHead(404); res.end('Non trovato'); }
  });
  server.on('upgrade', (req, socket) => { sockets.add(socket); socket.on('close', () => sockets.delete(socket)); upgrade(hub, req, socket); });
  const sweep = setInterval(() => hub.sweep(), 20000);
  const close = async () => { clearInterval(sweep); for (const s of sockets) s.destroy(); server.closeAllConnections(); await new Promise(r => server.close(r)); await store.flush(); };
  return new Promise((resolve, reject) => { server.once('error', reject); server.listen(port, () => resolve({ hub, close, port: server.address().port })); });
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  const s = await start({ port: +process.argv[2] || +process.env.PORT || 8123, data: process.env.TITAN CLASH_DATA || undefined });
  console.log(`TITAN CLASH è in ascolto:\n  http://localhost:${s.port}`);
  for (const list of Object.values(os.networkInterfaces())) for (const a of list) if (a.family === 'IPv4' && !a.internal) console.log(`  http://${a.address}:${s.port}   (dagli altri dispositivi in rete)`);
  for (const sig of ['SIGINT', 'SIGTERM']) process.once(sig, () => s.close().then(() => process.exit(0)));
}
