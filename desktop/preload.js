// Espone window.sigillatoreDesktop alle pagine del Banco e del Mazzo (stessa interfaccia di www/js/bridge.js su Android).
const { contextBridge, ipcRenderer } = require('electron');

function htmlATesto(html) {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const radice = doc.querySelector('#mw-content-text .mw-parser-output') || doc.querySelector('#mw-content-text') || doc.body;
  radice.querySelectorAll('script,style,noscript,.mw-editsection,.toc').forEach(e => e.remove());
  const BLOCCHI = new Set(['P','DIV','BR','TR','LI','H1','H2','H3','H4','H5','H6','TABLE','UL','OL','DL','DT','DD','HR','CENTER']);
  let out = '';
  (function giro(n) {
    for (const c of n.childNodes) {
      if (c.nodeType === 3) out += c.nodeValue.replace(/\s+/g, ' ');
      else if (c.nodeType === 1) {
        if (c.tagName === 'BR') { out += '\n'; continue; }
        if (c.tagName === 'TD' || c.tagName === 'TH') { giro(c); out += '\t'; continue; }
        const b = BLOCCHI.has(c.tagName); if (b) out += '\n'; giro(c); if (b) out += '\n';
      }
    }
  })(radice);
  const titolo = ((doc.querySelector('#firstHeading') || {}).textContent || '').trim();
  return (titolo ? titolo + '\n' : '') + out.split('\n').map(r => r.replace(/[ \t]+$/g, '').replace(/^ +/, '')).filter((r, i, a) => r || (a[i - 1] || '')).join('\n');
}

contextBridge.exposeInMainWorld('sigillatoreDesktop', {
  fetchPagina: async url => htmlATesto(await ipcRenderer.invoke('scarica-pagina', url)),
  salvaFile: (nome, arrayBuffer) => ipcRenderer.invoke('salva-file', nome, new Uint8Array(arrayBuffer)),
  salvaDati: txt => ipcRenderer.invoke('salva-dati', txt),
  caricaDati: () => ipcRenderer.invoke('carica-dati')
});
