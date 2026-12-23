# Changelog

Tutte le modifiche rilevanti di **Reminder Plus** sono documentate in questo file.

## [0.1.0] — 2026-12-23

Prima versione personale di **Reminder Plus**, basata su [`uphy/obsidian-reminder` v1.10.4](https://github.com/uphy/obsidian-reminder).

### Aggiunto
- **Identità indipendente**: plugin `reminder-plus` (`Reminder Plus`), view type `reminder-plus-list`, hover link source `reminder-plus`, co-installabile accanto al plugin originale.
- **Pillole in Modalità lettura (Desktop e Mobile)**: rendering automatico tramite Markdown post-processor su tutti i formati supportati (Reminder, Tasks, Kanban, Dataview), supporto a date spezzate su più nodi HTML (es. link a note giornaliere `(@[[YYYY-MM-DD]])`), idempotenza e impostazione dedicata *Mostra promemoria in Modalità lettura*.
- **Modifica interattiva dalla Modalità lettura**: integrazione del calendario originale senza dipendere da CodeMirror `EditorView`, con scrittura atomica via `Vault.process()`, verifica Compare-And-Swap sulla riga sorgente, serializzazione per file e gestione sicura di modifiche concorrenti (es. Obsidian Sync).
- **Personalizzazione grafica delle pillole**: nuova sezione *Aspetto dei promemoria* nelle impostazioni (applicata sia in Modalità lettura sia in Anteprima live) con anteprima live, colori automatici/personalizzati, dimensioni/padding/raggio, icone personalizzabili per data+ora e sola data, stati visivi (*Futuro*, *In scadenza*, *Scaduto*) e 5 opzioni di formato data.
- **Localizzazione italiana completa**: dizionario `src/i18n/it.ts` (329 chiavi), rilevamento automatico `it`/`it-IT`, nomi italiani di mesi e giorni nel calendario e formattazione date per singola istanza.

### Modificato
- Rimossi i dizionari `ja` e `zh-cn` per mantenere esclusivamente **Italiano** e **Inglese**.
- Spostata la registrazione del Markdown post-processor fuori dal blocco `Platform.isDesktopApp` per abilitare le pillole in Modalità lettura anche su Obsidian Mobile.
