// Installazione sul telefono. Android/Chrome offre il prompt nativo; altrove si spiegano i passaggi.
let prompt = null, onChange = () => { };
// valutato una volta sola: il tutto schermo di partita non deve contare come "installato"
let installed = matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches || navigator.standalone === true;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); prompt = e; installed = false; onChange(); });
addEventListener('appinstalled', () => { prompt = null; installed = true; onChange(); });
export const watch = f => { onChange = f; };
export const available = () => !installed && (!!prompt || matchMedia('(pointer:coarse)').matches);
export const ios = () => /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
/** apre il prompt nativo; false se non c'e' e servono le istruzioni */
export async function native() {
  if (!prompt) return false;
  const p = prompt; prompt = null; // si puo' usare una volta sola
  try { await p.prompt(); } catch { return false; }
  return true;
}
