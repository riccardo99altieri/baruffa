# BARUFFA

Sparatutto in prima persona per telefono, in HTML: tutti contro tutti o a squadre contro i bot, con mercato delle armi e personaggio personalizzabile in ogni dettaglio.

**Gioca:** https://riccardo99altieri.github.io/baruffa/

- Modalità: tutti contro tutti, 1v1, 2v2, 3v3, 4v4 e 5v5 (i bot completano le squadre, niente fuoco amico)
- Due mappe: Borgo di Natale e Porto Vecchio
- 24 armi con accessori, rarità e livree (ognuna con la sua originale); compri dal mercante, tratti sugli annunci, metti in vendita le tue
- 115 pezzi per il personaggio, 21 proporzioni del corpo, 8 del volto, 18 fantasie, 7 finiture
- Comandi touch oppure tastiera e mouse
- Installabile sul telefono dal pulsante “Installa”

Le monete sono solo di gioco. I progressi restano nel browser del dispositivo.

## Sviluppo

```
npm install
npm run build                 # src/ -> game.js
python -m http.server 8123    # poi apri http://localhost:8123
node tools/test-maps.mjs      # controlla che ogni punto delle mappe sia raggiungibile
```

Personaggi, armi, oggetti e luci delle mappe sono generati con Blender da `tools/blender/` (`characters.py`, `weapons.py`, `textures.py`, `bake.py`). Per rifare le luci di una mappa: `node tools/dump-maps.mjs <cartella>` e poi `blender -b --python tools/blender/bake.py -- <cartella>/borgo.json 140 2048`.

Usa [three.js](https://threejs.org) (MIT) e i caratteri Bowlby One e Barlow Semi Condensed (SIL Open Font License).
