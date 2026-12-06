// Sigillatore per Windows: carica le pagine di www/ e offre alle pagine (tramite preload.js)
// il download delle schede di Golarion, il salvataggio dei file e i dati del Mazzo.
const { app, BrowserWindow, shell, ipcMain, dialog, net } = require('electron');
const path = require('path');
const fs = require('fs');

const fileDati = () => path.join(app.getPath('userData'), 'mazzo.json');

ipcMain.handle('scarica-pagina', async (_e, url) => {
  if (!/^https?:\/\/golarion\.altervista\.org\//i.test(url)) throw new Error('link');
  const r = await net.fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows) Sigillatore' } });
  if (!r.ok) throw new Error('download ' + r.status);
  return await r.text();
});

ipcMain.handle('salva-file', async (e, nome, dati) => {
  const cartella = path.join(app.getPath('documents'), 'Sigillatore');
  try { fs.mkdirSync(cartella, { recursive: true }); } catch (err) { /* si sceglie un'altra cartella */ }
  const w = BrowserWindow.fromWebContents(e.sender);
  const r = await dialog.showSaveDialog(w, { title: 'Salva ' + nome, defaultPath: path.join(cartella, nome) });
  if (r.canceled || !r.filePath) throw new Error('declined');
  fs.writeFileSync(r.filePath, Buffer.from(dati));
  return path.basename(r.filePath);
});

ipcMain.handle('salva-dati', (_e, txt) => { fs.writeFileSync(fileDati(), txt, 'utf8'); });
ipcMain.handle('carica-dati', () => { try { return fs.readFileSync(fileDati(), 'utf8'); } catch (err) { return null; } });

function crea() {
  const w = new BrowserWindow({
    width: 1200, height: 900, minWidth: 380, minHeight: 500,
    title: 'Sigillatore', icon: path.join(__dirname, 'icon.png'),
    autoHideMenuBar: true, backgroundColor: '#F3EFE6',
    webPreferences: { contextIsolation: true, preload: path.join(__dirname, 'preload.js') }
  });
  w.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
  w.loadFile(path.join(__dirname, 'www', 'banco.html'));
}
app.whenReady().then(crea);
app.on('window-all-closed', () => app.quit());
