# Reminder Plus

Fork personalizzato di [Obsidian Reminder](https://github.com/uphy/obsidian-reminder) di **uphy** (base upstream `v1.10.4`), pensato per utilizzo personale con visualizzazione e modifica interattiva dei promemoria anche in **Modalità lettura**, personalizzazione grafica delle pillole e traduzione completa in **italiano**.

> **Attribuzione e licenza**: Reminder Plus deriva dal progetto open-source [uphy/obsidian-reminder](https://github.com/uphy/obsidian-reminder) e mantiene integralmente la [licenza MIT](LICENSE) originale e le relative attribuzioni.

---

## Principio fondamentale

Reminder Plus **non modifica mai la sintassi Markdown** delle note:

```markdown
- [ ] Effettuare il tuning dei font (@2026-12-23 11:00)
- [ ] Preparare le immagini dei nuovi piloti (@2026-12-24)
```

Nessun attributo HTML, delimitatore proprietario o stile inline viene scritto nei file `.md`. Tutte le note rimangono compatibili al 100% con il plugin originale, Obsidian Tasks, Kanban e Dataview.

---

## Differenze rispetto all'upstream (`uphy/obsidian-reminder`)

Tutte le funzionalità originali sono conservate integralmente (notifiche, elenco laterale, calendario, snooze, formati Reminder/Tasks/Kanban/Dataview, Note reminders da frontmatter, TaskNotes, ntfy). Reminder Plus introduce:

1. **Pillole automatiche in Modalità lettura (Desktop e Mobile)**
   - Riconoscimento automatico di tutti i formati supportati dal parser originale (Reminder, Tasks, Kanban, Dataview), incluse checklist annidate, callout, link, tag e date linkate alle note giornaliere (`(@[[2026-12-23]])`).
   - Impostazione dedicata **Mostra promemoria in Modalità lettura** (attiva per impostazione predefinita).
2. **Modifica interattiva dalla Modalità lettura**
   - Cliccando o toccando una pillola in Modalità lettura si apre il calendario originale precompilato con data e orario correnti.
   - Aggiornamento atomico tramite `Vault.process()` con verifica Compare-And-Swap sulla riga sorgente (nessuna dipendenza da CodeMirror `EditorView`, preservazione di formattazione, link, tag, indentazione e modifiche concorrenti da Obsidian Sync).
   - Aggiornamento immediato della pillola (senza uscire dalla Modalità lettura), dell'elenco laterale e delle notifiche.
3. **Personalizzazione grafica delle pillole (Reading View + Live Preview)**
   - Sezione **Impostazioni → Aspetto → Aspetto dei promemoria** con **anteprima live**.
   - Colori automatici dal tema Obsidian (chiaro/scuro) oppure personalizzati (sfondo, testo, bordo).
   - Dimensione testo, padding orizzontale/verticale e raggio degli angoli.
   - Icone personalizzabili (differenziate per promemoria con orario e con sola data, o disattivabili).
   - Stati visivi discreti configurabili: **Futuro**, **In scadenza** (oggi) e **Scaduto**.
   - Selezione formato data della pillola (`DD/MM/YYYY HH:mm`, `DD/MM/YYYY`, `YYYY-MM-DD HH:mm`, `YYYY-MM-DD`, oppure formato configurato nel plugin).
   - Tutte le personalizzazioni sono applicate via variabili CSS (`--rp-pill-*`) salvate in `data.json`.
4. **Localizzazione italiana completa (IT / EN)**
   - Interfaccia, impostazioni, calendario, notifiche, comandi e avvisi tradotti integralmente in italiano (`src/i18n/it.ts`), con rilevamento automatico di `it` / `it-IT` e supporto a `English`.
   - Localizzazione date applicata per singola istanza tramite `DateTime.formatForDisplay()` senza mai modificare `moment.locale()` globale.
5. **Co-installazione separata**
   - ID plugin `reminder-plus`, vista `reminder-plus-list`, hover source `reminder-plus`.
   - Installabile in `.obsidian/plugins/reminder-plus/` senza sovrascrivere `obsidian-reminder-plugin`.
   - **Nota d'uso**: i due plugin possono restare installati nello stesso vault, ma **va tenuto abilitato uno solo dei due per volta** per evitare notifiche e pillole duplicate.

---

## Installazione manuale (uso personale)

1. Eseguire la build di produzione:
   ```bash
   ELECTRON_SKIP_BINARY_DOWNLOAD=1 npm install
   npm run build
   ```
2. Copiare (o collegare via symlink) nella cartella del vault di test:
   ```bash
   ln -s /Users/etrosh/Documents/Finanze/Reminder-Plus \
     /PERCORSO/VAULT_TEST/.obsidian/plugins/reminder-plus
   ```
   Oppure copiare manualmente i file generati `main.js`, `styles.css` e `manifest.json` in `.obsidian/plugins/reminder-plus/`.
3. Installare e abilitare [Hot Reload](https://github.com/pjeby/hot-reload) nel vault di test per ricaricare automaticamente il plugin ad ogni salvataggio con `npm run dev`.
4. Abilitare **Reminder Plus** nelle impostazioni dei plugin della community (disabilitando temporaneamente l'eventuale `Reminder` originale nello stesso vault).

---

## Sviluppo e test

Richiede Node.js `>= 22.0.0`:

```bash
ELECTRON_SKIP_BINARY_DOWNLOAD=1 npm install   # installa le dipendenze
npm run dev                                    # build in watch mode
npm run build                                  # build di produzione (main.js + styles.css)
npm run test                                   # esegue la suite Jest
npm run lint                                   # eslint + tsc --noEmit + svelte-check
npm run lint:fix                               # formatta/corregge e verifica
node scripts/check-versions.mjs                # verifica coerenza manifest/versions
```

---

## Sincronizzazione con l'upstream

Il remote `upstream` punta a `https://github.com/uphy/obsidian-reminder.git` (branch `main`). Per integrare aggiornamenti futuri dell'upstream:

```bash
git fetch upstream
git checkout main
git merge --ff-only upstream/main
git checkout development
git merge main
# Risolvere eventuali conflitti, poi verificare:
npm run lint && npm run test && npm run build
```

> **Distribuzione**: questo fork (`https://github.com/etrosh/reminder-plus`) è destinato esclusivamente a utilizzo personale. I workflow GitHub Actions di pubblicazione automatica non devono essere attivati verso il catalogo Community Plugins.

---

## Licenza e attribuzioni

- **Progetto originale**: [Obsidian Reminder](https://github.com/uphy/obsidian-reminder) di **uphy**.
- **Licenza**: rilasciato sotto [licenza MIT](LICENSE), mantenuta integralmente dal progetto upstream.
