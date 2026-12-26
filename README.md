# TITAN CLASH

Sparatutto in prima persona per telefono, in HTML: tutti contro tutti o a squadre contro i bot, con mercato delle armi e personaggio personalizzabile in ogni dettaglio.

**Gioca:** https://riccardo99altieri.github.io/baruffa/

- Modalità: tutti contro tutti, 1v1, 2v2, 3v3, 4v4 e 5v5 (i bot completano le squadre, niente fuoco amico)
- Nove mappe: Borgo di Natale, Porto Vecchio, Caserma Civetta, Rocca Brina, Serra Zero, Villa Girasole, Fabbrica di Panettoni, Arena Coriandoli e Lido Luna
- 53 armi divise in Comuni, Rare ed Epiche (più di metà di quelle da fuoco spara proiettili normali, le altre bolle, torte, piume, buchi neri…), con accessori, livelli a stelle e livree (ognuna con la sua originale); compri dal mercante, tratti sugli annunci, metti in vendita le tue
- Casse comuni, rare ed epiche con tre armi diverse ciascuna (probabilità mostrate nel Mercato e scritte in `src/chests.js`); ogni giorno 3 comuni gratis, una per partita finita
- Omini a blocchi con 119 pezzi, 21 proporzioni del corpo, 6 del volto, 18 fantasie, 7 finiture
- Comandi touch oppure tastiera e mouse
- Installabile sul telefono dal pulsante “Installa”

Le monete sono solo di gioco. I progressi restano nel browser del dispositivo.

## Online

Con un account (solo nome utente e password) aggiungi gli amici, li inviti in una stanza e giocate insieme, tutti contro tutti o a squadre; i bot completano i posti liberi.

1. **Online** dal menu → **Crea account**: nome di 3–14 caratteri (lettere, numeri e `_`), password di almeno 6.
2. Scrivi il nome di un amico e invia la richiesta; quando accetta compare in lista.
3. **Crea stanza**, poi **Invita**. L'amico riceve l'avviso e preme **Entra**.
4. Chi ha creato la stanza sceglie le impostazioni e avvia la partita.

Da sapere:

- La password non si può recuperare.
- Monete, armi e personaggio restano sul dispositivo: l'account serve solo per amici e stanze.
- La partita gira sul telefono di chi ha creato la stanza: se esce, finisce per tutti.
- I colpi sono calcolati dai dispositivi dei giocatori, quindi si può barare: è pensato per giocare tra amici.

### Il server

GitHub Pages ospita solo file, quindi il sito pubblico usa un piccolo server a parte, su Cloudflare: `https://baruffa.titanclashnatale.workers.dev` (l'indirizzo è in `src/config.js`).

**In casa, sulla stessa rete Wi-Fi** (non serve installare altro che Node):

```
node server/node.js           # porta 8123; per cambiarla: node server/node.js 9000
```

Apri l'indirizzo che viene stampato, da computer e telefoni. Gli account sono salvati in `server/data/db.json`.

**Aggiornare il server su Cloudflare** dopo aver cambiato `server/` (si applicano i limiti del piano scelto):

```
npx wrangler login
npx wrangler deploy -c server/wrangler.toml
```

Per usare un altro account: dopo il deploy scrivi in `src/config.js` l'indirizzo ottenuto, con `wss://` davanti, esegui `npm run build` e pubblica `game.js`. `SERVER` vale per il sito pubblico: il gioco servito da `node server/node.js` usa sempre quel server di casa.

In alternativa `server/node.js` va bene su qualunque hosting Node con HTTPS e disco permanente: in `SERVER` metti `wss://indirizzo/ws`.

## Sviluppo

```
npm install
npm run build                 # src/ -> game.js
python -m http.server 8123    # poi apri http://localhost:8123
node tools/test-maps.mjs      # controlla che ogni punto delle mappe sia raggiungibile
node tools/test-server.mjs    # prova account, amici, stanze e partita sul server
```

**Novità per i giocatori:** quando pubblichi un aggiornamento aggiungi una voce in cima a `src/news.js` (con `v` più alto di 1) e rifai `npm run build`. Al primo avvio i giocatori la vedono una volta sola.

Personaggi, armi, oggetti e luci delle mappe sono generati con Blender da `tools/blender/` (`characters.py` con `hair.py`, `weapons.py` con `weapons2.py`, `textures.py`, `bake.py`). Le armi si rifanno con `blender -b --python tools/blender/weapons2.py` (contiene i modelli nuovi e scrive il file con tutti). L'icona si rifà con `python tools/icons.py`. Per rifare le luci di una mappa: `node tools/dump-maps.mjs <cartella>` e poi `blender -b --python tools/blender/bake.py -- <cartella>/borgo.json 140 2048`.

Usa [three.js](https://threejs.org) (MIT) e i caratteri Bowlby One e Barlow Semi Condensed (SIL Open Font License).
