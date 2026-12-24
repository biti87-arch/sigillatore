# Sigillatore per Android e Windows

App Android e Windows con il **Banco del Sigillatore** e il **Mazzo del Sigillatore** (Collana v2.4).

## Scaricare e installare l'app
1. Apri la pagina **Releases** di questo repository dal telefono.
2. Tocca il file `Sigillatore-N.apk` dell'ultima versione per scaricarlo.
3. Aprilo dalle notifiche o dalla cartella Download. Android chiederà di consentire l'installazione da questa fonte: consentila solo per il browser che hai usato.
4. Le versioni successive si installano sopra la precedente e i dati del Mazzo restano.

## App per Windows
Nella pagina **Releases** ci sono le versioni `win-1.0.N` con due file: `Sigillatore-1.0.N-portatile.exe` (si avvia con un doppio clic) e `Sigillatore-1.0.N-installazione.exe` (installa l'app con il collegamento nel menu Start). I PDF e i file esportati si salvano dove scegli (proposta: Documenti\Sigillatore); i dati del Mazzo restano sul PC fra un aggiornamento e l'altro.

## Come nasce l'APK
Ogni volta che si aggiorna il ramo `main`, GitHub Actions compila l'app (file `.github/workflows/apk.yml`) e pubblica una nuova release con l'APK. Si può avviare anche a mano da **Actions → Crea APK Android → Run workflow**.

## Struttura
- Regole e testi allineati al manuale Sigillatore v2.4.6 (Potenziamento meccanico dell'Artefice compreso).
- `www/` — le pagine dell'app (banco.html, mazzo.html), jsPDF e font locali, `js/bridge.js` (download da Golarion, salvataggio file, dati del Mazzo).
- `android/` — progetto Android generato da Capacitor 6.
- `desktop/` — app Windows (Electron 31): `main.js` apre `banco.html`; `preload.js` offre alle pagine la stessa interfaccia di `js/bridge.js` (schede di Golarion, salvataggio dei file, dati del Mazzo). Workflow `windows.yml`, release `win-1.0.N`.
- `sorgenti/icone.py` — rigenera tutte le icone da `sorgenti/icona.jpg`.
- `android/app/sigillatore.keystore` — chiave di firma: serve per installare gli aggiornamenti sopra la versione precedente. Non cancellarla.

## Licenza
Si può scaricare, usare e modificare gratuitamente; il programma e i testi originali non si possono vendere. Le regole di gioco sono distribuite con la Open Game License 1.0a. Dettagli in [LICENZE.md](LICENZE.md), testo completo in [OGL.md](OGL.md).
