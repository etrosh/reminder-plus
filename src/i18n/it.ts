/**
 * Italian translations for Reminder Plus, keyed by the English UI text.
 *
 * Placeholders (`{count}`, `{file}`, ...) must be kept verbatim: `t()` fills
 * them in after the lookup. English is the source language and needs no
 * dictionary, so a missing entry here falls back to the English text.
 */
export const it: Record<string, string> = {
  // --- Settings tab: pages and groups -------------------------------------
  Display: "Aspetto",
  Editor: "Editor",
  Notifications: "Notifiche",
  "Reminder formats": "Formati promemoria",
  Advanced: "Avanzate",
  ntfy: "ntfy",
  "Reminder plugin format": "Formato plugin Reminder",
  "Tasks plugin format": "Formato plugin Tasks",
  "Task statuses": "Stati delle attività",
  "Dataview format": "Formato Dataview",
  "Kanban plugin format": "Formato plugin Kanban",

  // --- Settings tab: language --------------------------------------------
  Language: "Lingua",
  "Automatic (follow Obsidian)": "Automatica (segui Obsidian)",
  "Language of this plugin's own interface: settings, notices, reminder popups, the reminder list and command names. Automatic follows Obsidian's own UI language. Month and weekday names follow the selected language as well where the display formats use them.":
    "Lingua dell'interfaccia del plugin: impostazioni, avvisi, popup dei promemoria, elenco promemoria e nomi dei comandi. Automatica segue la lingua configurata in Obsidian. Anche i nomi dei mesi e dei giorni della settimana seguono la lingua selezionata nei formati di visualizzazione.",

  // --- Settings tab: notifications ---------------------------------------
  "Reminder time": "Orario del promemoria",
  "Time when a reminder with no time part will show":
    "Orario in cui verrà mostrato un promemoria privo di orario",
  "Time (hh:mm)": "Orario (hh:mm)",
  "Reminder time step (minutes)": "Intervallo orario del promemoria (minuti)",
  "Step of time for reminder time (minutes)":
    "Intervallo in minuti per la selezione dell'orario del promemoria",
  "Enable reminder notifications": "Abilita notifiche dei promemoria",
  "If disabled, reminder popups and system notifications are not shown. The reminder list view keeps working.":
    "Se disabilitato, i popup e le notifiche di sistema non vengono mostrati. L'elenco dei promemoria continua a funzionare.",
  "Re-notify muted reminders on startup":
    "Rinotifica i promemoria silenziati all'avvio",
  'When enabled, reminders you previously muted are notified again the next time Obsidian starts. Useful if you rely on startup notifications to review overdue reminders. If many reminders are overdue, they are shown one after another — use the "Mute all current notifications" command to silence them again.':
    "Se abilitato, i promemoria silenziati in precedenza vengono notificati di nuovo al successivo avvio di Obsidian. Utile per rivedere i promemoria scaduti all'avvio. Se molti promemoria sono scaduti, verranno mostrati uno dopo l'altro — usa il comando \"Silenzia tutte le notifiche correnti\" per silenziarli di nuovo.",
  "Reminder popup style": "Stile popup del promemoria",
  "Toast: a card in the corner of the window that does not interrupt your work. Modal: a dialog in the center of the window that takes focus.":
    "Toast: una scheda nell'angolo della finestra che non interrompe il lavoro. Modale: una finestra di dialogo al centro che acquisisce il focus.",
  "Toast (corner card)": "Toast (scheda nell'angolo)",
  "Modal (center dialog)": "Modale (finestra centrale)",
  "Open note on reminder click": "Apri la nota al clic sul promemoria",
  "When clicking a reminder in the reminder list or a system notification, open the note directly instead of showing the reminder popup.":
    "Cliccando un promemoria nell'elenco o in una notifica di sistema, apre direttamente la nota invece di mostrare il popup del promemoria.",
  "Always open notes in a new tab": "Apri sempre le note in una nuova scheda",
  "When opening a reminder's note from the reminder list, the reminder popup, or a system notification, open it in a new tab instead of replacing the current one. A tab already showing the note is reused. Ctrl/Cmd-click opens a new tab even when this is off.":
    "Quando apri la nota di un promemoria dall'elenco, dal popup o da una notifica di sistema, la apre in una nuova scheda invece di sostituire quella corrente. Se una scheda mostra già la nota, viene riutilizzata. Ctrl/Cmd-clic apre comunque una nuova scheda anche se l'opzione è disattivata.",
  "Use system notification": "Usa notifiche di sistema",
  "Use system notification for reminder notifications":
    "Usa le notifiche di sistema del sistema operativo per i promemoria",
  "Show popup together with system notification":
    "Mostra popup insieme alla notifica di sistema",
  "When using system notification, also show the built-in reminder popup at the same time. The popup handles the reminder actions; the system notification acts as an alert only.":
    "Quando usi le notifiche di sistema, mostra contemporaneamente anche il popup integrato. Il popup gestisce le azioni del promemoria; la notifica di sistema funge solo da avviso.",
  "Keep system notification on screen":
    "Mantieni la notifica di sistema sullo schermo",
  "Keep the system notification on screen until you interact with it, instead of it disappearing after a few seconds. Only effective on Windows and Linux; ignored on macOS. Enable this if you use the same vault on multiple devices (e.g. via Obsidian Sync): it allows the plugin to dismiss the notification when you complete or snooze the reminder on another device.":
    "Mantiene la notifica di sistema sullo schermo finché non interagisci con essa, invece di farla scomparire dopo pochi secondi. Valido solo su Windows e Linux; ignorato su macOS. Abilitalo se usi lo stesso vault su più dispositivi (es. con Obsidian Sync): permette al plugin di chiudere la notifica quando completi o rimandi il promemoria da un altro dispositivo.",
  "Focus Done button on popup":
    'Imposta il focus sul pulsante "Completato" nel popup',
  "Automatically focus the Done button when a reminder popup opens, so pressing Enter completes the task. Off by default to prevent accidentally completing a reminder you haven't read.":
    "Imposta automaticamente il focus sul pulsante \"Completato\" all'apertura del popup, così premendo Invio l'attività viene completata. Disattivato per impostazione predefinita per evitare completamenti accidentali.",
  "Play a sound": "Riproduci un suono",
  "Play a short chime when a reminder popup appears. Not played when a system notification is shown, because the OS already plays its own sound.":
    "Riproduce un breve suono quando appare un popup di promemoria. Non viene riprodotto con le notifiche di sistema, poiché il sistema operativo usa già il proprio suono.",
  "Show overdue count in status bar":
    "Mostra il conteggio degli scaduti nella barra di stato",
  "Show the number of overdue reminders in the status bar. Click it to open the reminder list.":
    "Mostra il numero di promemoria scaduti nella barra di stato. Cliccalo per aprire l'elenco dei promemoria.",
  "Remind me later": "Opzioni di rimando",
  "Line-separated list of remind me later items":
    'Elenco (uno per riga) delle opzioni per "Rimanda"',

  // --- Settings tab: editor ----------------------------------------------
  "Calendar popup trigger": "Sequenza di attivazione del calendario",
  "Trigger text to show calendar popup":
    "Testo che apre automaticamente il popup del calendario durante la scrittura",
  "Popup is enabled": "Il popup è abilitato",
  "Popup is disabled": "Il popup è disabilitato",
  "Convert non-task lines when inserting a reminder":
    "Converti le righe non-attività quando inserisci un promemoria",
  'When inserting a reminder from the calendar popup on a line that is not a task, convert the line into a task list item ("- [ ] ") automatically. When disabled, a notice is shown instead.':
    'Quando inserisci un promemoria dal calendario su una riga che non è un\'attività, converte automaticamente la riga in una voce di checklist ("- [ ] "). Se disabilitato, viene mostrato un avviso.',
  "Primary reminder format": "Formato principale del promemoria",
  "Reminder format for generated reminder by calendar popup":
    "Formato utilizzato quando un promemoria viene inserito tramite il calendario",
  "Show reminder pills in editor":
    "Mostra pillole promemoria in Anteprima live",
  "Render each reminder's time as a clickable pill (⏰) in Live Preview. Clicking a pill opens the date/time chooser to change it. Disable to show the raw reminder text instead.":
    "Visualizza data e orario di ogni promemoria come pillola cliccabile (⏰) in Anteprima live. Cliccandola si apre il calendario per modificarla. Disabilita per mostrare il testo Markdown originale.",
  "Show reminder pills in Reading View":
    "Mostra promemoria in Modalità lettura",
  "Render reminder dates as graphical pills in Reading View. Disable to show the raw reminder text instead.":
    "Visualizza le date dei promemoria come pillole grafiche nella Modalità lettura. Disabilita per ripristinare il testo originale.",
  "Enable {format}": "Abilita {format}",
  "Recognize reminders written in this format.":
    "Riconosce i promemoria scritti in questo formato.",
  "Example: {example}": "Esempio: {example}",
  "Distinguish between reminder date and due date":
    "Distingui tra data del promemoria e data di scadenza",
  "Use custom emoji ⏰ instead of 📅 and distinguish between reminder date/time and Tasks Plugin's due date.":
    "Usa l'emoji personalizzata ⏰ invece di 📅 per distinguere tra data/orario del promemoria e data di scadenza del plugin Tasks.",
  "Fall back to due, scheduled, or start date":
    "Usa in alternativa data di scadenza, pianificata o di inizio",
  "When the reminder date (⏰) is missing, use the due date (📅), then the scheduled date (⏳), then the start date (🛫), in that order.":
    "Quando manca la data del promemoria (⏰), usa nell'ordine la data di scadenza (📅), la data pianificata (⏳) o la data di inizio (🛫).",
  "Remove tags from reminder title": "Rimuovi i tag dal titolo del promemoria",
  "If checked, tags(#xxx) and the Tasks plugin's global filter are removed from the reminder list view and notification.":
    "Se attivo, i tag (#xxx) e il filtro globale del plugin Tasks vengono rimossi dall'elenco promemoria e dalle notifiche.",
  "One status per line: [symbol] -> [next symbol] TYPE, where TYPE is TODO, IN_PROGRESS, DONE, CANCELLED, ON_HOLD or NON_TASK. Decides which lines count as done (DONE/CANCELLED/NON_TASK never remind) and which symbol the Done button writes (the next symbol, when it lands on a done status). Applies to every reminder format and to the 'Toggle checklist status' command. Lines here extend the defaults (the Tasks plugin's status settings when that plugin is enabled, the built-in [ ]/[x]/[-] set otherwise) and win over them on a duplicate symbol. Leave empty to follow the defaults alone.":
    "Uno stato per riga: [simbolo] -> [simbolo successivo] TIPO, dove TIPO è TODO, IN_PROGRESS, DONE, CANCELLED, ON_HOLD o NON_TASK. Determina quali righe sono considerate completate (DONE/CANCELLED/NON_TASK non inviano notifiche) e quale simbolo scrive il pulsante Completato. Si applica a tutti i formati e al comando 'Alterna stato checklist'. Le righe estendono i valori predefiniti (quelli del plugin Tasks se attivo, altrimenti [ ]/[x]/[-]) e prevalgono in caso di duplicati. Lascia vuoto per usare solo i predefiniti.",
  "Unknown status types (treated as TODO): {types}":
    "Tipi di stato sconosciuti (trattati come TODO): {types}",
  "Reminder field name": "Nome del campo promemoria",
  "The inline field (e.g. [reminder:: 2021-09-08]) read as the reminder date. On a line that also has a due field, this field takes precedence.":
    "Il campo inline (es. [reminder:: 2021-09-08]) letto come data del promemoria. Se sulla stessa riga è presente anche un campo due, questo ha la precedenza.",

  // --- Settings tab: display ---------------------------------------------
  "Year & month format": "Formato anno e mese",
  "Month & day format": "Formato mese e giorno",
  "Short date with weekday format": "Formato data breve con giorno",
  "Time format": "Formato orario",
  "Week start": "Inizio della settimana",
  "Select the first day of the week":
    "Seleziona il primo giorno della settimana",
  "Moment style year and month format:\nhttps://momentjs.com/docs/#/displaying/format/":
    "Formato anno e mese in stile Moment:\nhttps://momentjs.com/docs/#/displaying/format/",
  "Moment style month and day format:\nhttps://momentjs.com/docs/#/displaying/format/":
    "Formato mese e giorno in stile Moment:\nhttps://momentjs.com/docs/#/displaying/format/",
  "Moment style short date with weekday format:\nhttps://momentjs.com/docs/#/displaying/format/":
    "Formato data breve con giorno in stile Moment:\nhttps://momentjs.com/docs/#/displaying/format/",
  "Moment style time format:\nhttps://momentjs.com/docs/#/displaying/format/":
    "Formato orario in stile Moment:\nhttps://momentjs.com/docs/#/displaying/format/",
  "moment style date format: https://momentjs.com/docs/#/displaying/format/":
    "Formato data in stile moment: https://momentjs.com/docs/#/displaying/format/",
  "moment() style date time format: https://momentjs.com/docs/#/displaying/format/":
    "Formato data e ora in stile moment(): https://momentjs.com/docs/#/displaying/format/",

  // --- Settings tab: pill appearance (Reminder Plus) ---------------------
  "Reminder appearance": "Aspetto dei promemoria",
  "Live preview": "Anteprima live",
  Upcoming: "Futuro",
  "Due soon": "In scadenza",
  "Pill date format": "Formato data delle pillole",
  "Date and time format displayed inside reminder pills.":
    "Formato di data e orario mostrato all'interno delle pillole promemoria.",
  "23/12/2026 11:00 (DD/MM/YYYY HH:mm)": "23/12/2026 11:00 (DD/MM/YYYY HH:mm)",
  "23/12/2026 (DD/MM/YYYY)": "23/12/2026 (DD/MM/YYYY)",
  "2026-12-23 11:00 (YYYY-MM-DD HH:mm)": "2026-12-23 11:00 (YYYY-MM-DD HH:mm)",
  "2026-12-23 (YYYY-MM-DD)": "2026-12-23 (YYYY-MM-DD)",
  "Use plugin date format": "Usa il formato configurato nel plugin",
  "Show pill icon": "Mostra icona nella pillola",
  "Display an icon inside reminder pills.":
    "Mostra un'icona all'interno delle pillole promemoria.",
  "Icon for reminders with time": "Icona per promemoria con orario",
  "Icon displayed on pills when the reminder includes a time.":
    "Icona mostrata nelle pillole quando il promemoria include un orario.",
  "Icon for date-only reminders": "Icona per promemoria con sola data",
  "Icon displayed on pills when the reminder has only a date.":
    "Icona mostrata nelle pillole quando il promemoria ha solo la data.",
  "Use custom pill colors": "Usa colori personalizzati per le pillole",
  "Override the automatic Obsidian theme colors for reminder pills. Leave disabled to adapt automatically to light and dark themes.":
    "Sostituisce i colori automatici del tema Obsidian per le pillole. Lascia disattivato per adattare automaticamente la pillola a temi chiari e scuri.",
  "Background color": "Colore di sfondo",
  "Custom pill background color. Leave empty for theme default.":
    "Colore di sfondo personalizzato. Lascia vuoto per il valore automatico del tema.",
  "Text color": "Colore del testo",
  "Custom pill text color. Leave empty for theme default.":
    "Colore del testo personalizzato. Lascia vuoto per il valore automatico del tema.",
  "Border color": "Colore del bordo",
  "Custom pill border color. Leave empty for theme default.":
    "Colore del bordo personalizzato. Lascia vuoto per il valore automatico del tema.",
  "Auto (theme)": "Automatico (tema)",
  Reset: "Ripristina",
  "Enter a valid CSS color (e.g. #4f46e5) or leave empty.":
    "Inserisci un colore CSS valido (es. #4f46e5) oppure lascia vuoto.",
  "Text size (%)": "Dimensione del testo (%)",
  "Pill text size relative to the task text (60–140%). Default is 90%.":
    "Dimensione del testo della pillola rispetto al testo dell'attività (60–140%). Predefinito: 90%.",
  "Horizontal padding (px)": "Padding orizzontale (px)",
  "Left and right inner spacing of reminder pills (0–24 px).":
    "Spaziatura interna sinistra e destra delle pillole (0–24 px).",
  "Vertical padding (px)": "Padding verticale (px)",
  "Top and bottom inner spacing of reminder pills (0–12 px).":
    "Spaziatura interna superiore e inferiore delle pillole (0–12 px).",
  "Corner radius (px)": "Raggio degli angoli (px)",
  "Border radius of reminder pills (0–24 px).":
    "Arrotondamento degli angoli delle pillole (0–24 px).",
  "Highlight visual states": "Evidenzia stati visivi",
  "Apply subtle visual distinction between upcoming, due-soon (today), and overdue reminders.":
    "Applica una distinzione grafica discreta tra promemoria futuri, in scadenza oggi e scaduti.",
  "Upcoming accent color": "Colore accento (futuri)",
  "Optional border accent for future reminders. Empty uses default.":
    "Colore opzionale del bordo per i promemoria futuri. Vuoto usa il predefinito.",
  "Due-soon accent color": "Colore accento (in scadenza)",
  "Optional accent color for reminders due today. Empty uses a subtle theme accent.":
    "Colore accento opzionale per i promemoria in scadenza oggi. Vuoto usa un accento discreto del tema.",
  "Overdue accent color": "Colore accento (scaduti)",
  "Optional accent color for overdue reminders. Empty uses a subtle theme accent.":
    "Colore accento opzionale per i promemoria scaduti. Vuoto usa un accento discreto del tema.",

  // --- Settings tab: date format presets ---------------------------------
  "US Style (12h)": "Stile USA (12h)",
  "US Style (24h)": "Stile USA (24h)",
  "EU Style (24h)": "Stile europeo (24h)",
  "EU Style (12h)": "Stile europeo (12h)",
  "JP Style (24h)": "Stile giapponese (24h)",
  "JP Style (12h)": "Stile giapponese (12h)",
  "Year/Month: {value}": "Anno/Mese: {value}",
  "Month/Day: {value}": "Mese/Giorno: {value}",
  "Short: {value}": "Breve: {value}",
  "Time: {value}": "Orario: {value}",

  // --- Settings tab: ntfy -------------------------------------------------
  "Enable ntfy scheduled notifications (experimental)":
    "Abilita notifiche programmate ntfy (sperimentale)",
  "Publish upcoming reminders to the ntfy server below as scheduled push notifications, so you're notified even when Obsidian isn't running (useful on mobile, where plugins can't run in the background). This sends reminder titles to that server, so only enable this if you trust it. Requires an ntfy server running v2.16.0 or later (needed for sequence-ID based scheduled message replacement/deletion). Only reminders due within the next 24 hours are registered — ntfy itself allows scheduling at most 3 days ahead, and this plugin periodically re-registers reminders to roll that 24-hour window forward.":
    "Pubblica i promemoria imminenti sul server ntfy indicato come notifiche push programmate, così ricevi gli avvisi anche quando Obsidian è chiuso (utile su mobile). I titoli dei promemoria vengono inviati al server, quindi abilita l'opzione solo se ti fidi del server. Richiede ntfy v2.16.0 o successivo. Vengono registrati solo i promemoria nelle prossime 24 ore, aggiornati periodicamente.",
  "ntfy server URL": "URL del server ntfy",
  "The ntfy server to publish scheduled notifications to.":
    "Il server ntfy su cui pubblicare le notifiche programmate.",
  "ntfy topic": "Topic ntfy",
  "Topic to publish reminders to. Anyone who knows this topic name can subscribe to it and read your reminder titles, so use a long, hard-to-guess name rather than something predictable. May only contain letters, digits, dashes and underscores (1-64 characters).":
    "Topic su cui pubblicare i promemoria. Chiunque conosca il nome del topic può iscriversi e leggere i titoli: scegli un nome lungo e non prevedibile. Sono ammessi solo lettere, cifre, trattini e underscore (1-64 caratteri).",
  "A topic may only contain letters, digits, dashes and underscores (1-64 characters).":
    "Un topic può contenere solo lettere, cifre, trattini e underscore (1-64 caratteri).",
  "ntfy access token": "Token di accesso ntfy",
  "Only needed for a server that requires authentication (a self-hosted instance with access control, for example); leave it empty otherwise. Create one with `ntfy token add <user>` or from the ntfy web app under Account → Access tokens. The token needs read-write access to the topic above, because this plugin reads, publishes and deletes scheduled messages. It is stored in plain text in this plugin's data.json, which is synced along with your vault if you sync your Obsidian configuration folder.":
    "Necessario solo per server con autenticazione (es. istanza self-hosted); altrimenti lascia vuoto. Puoi crearlo con `ntfy token add <user>` o dall'app web ntfy in Account → Access tokens. Richiede permessi di lettura e scrittura sul topic indicato. Viene salvato in chiaro nel file data.json del plugin.",
  Test: "Verifica",
  "Testing…": "Verifica in corso…",
  "Set the ntfy server URL first.": "Imposta prima l'URL del server ntfy.",
  "Set the ntfy topic first.": "Imposta prima il topic ntfy.",
  "The ntfy topic is not a valid topic name: use only letters, digits, dashes and underscores (1-64 characters).":
    "Il topic ntfy non è valido: usa solo lettere, cifre, trattini e underscore (1-64 caratteri).",
  "Reading the topic": "Lettura del topic",
  "Publishing a test message": "Invio del messaggio di prova",
  "Deleting the test message": "Eliminazione del messaggio di prova",
  "{step} was refused ({detail}). Check the access token, and that it has read-write access to this topic.":
    "{step} rifiutata ({detail}). Verifica il token di accesso e che abbia permessi di lettura e scrittura su questo topic.",
  "{step} failed ({detail}). Check the server URL.":
    "{step} non riuscita ({detail}). Verifica l'URL del server.",
  "{step} failed ({detail}).": "{step} non riuscita ({detail}).",
  "{step} It stays scheduled until the next sync removes it.":
    "{step} Resterà programmato finché la prossima sincronizzazione non lo rimuoverà.",
  "Connected. Reading, publishing and deleting all succeeded.":
    "Connesso. Lettura, pubblicazione ed eliminazione riuscite.",
  "Could not reach {serverUrl}: {error}":
    "Impossibile raggiungere {serverUrl}: {error}",

  // --- Settings tab: advanced --------------------------------------------
  "Excluded files/folders": "File e cartelle esclusi",
  "Reminders in these files/folders are ignored. One vault-relative path per line (e.g. Templates or Archive/2020).":
    "I promemoria in questi file o cartelle vengono ignorati. Un percorso relativo al vault per riga (es. Templates o Archivio/2020).",
  "Edit detection time": "Tempo di rilevamento modifica",
  "The minimum amount of time (in seconds) after a key is typed that it will be identified as notifiable. Only applies to the Modal popup style; Toast reminders are shown immediately even while typing.":
    "Tempo minimo (in secondi) dopo la pressione di un tasto prima di mostrare una notifica. Vale solo per lo stile Modale; i Toast vengono mostrati subito anche durante la scrittura.",
  "Reminder check interval": "Intervallo di controllo promemoria",
  "Interval(in seconds) to periodically check whether or not you should be notified of reminders.  You will need to restart Obsidian for this setting to take effect.":
    "Intervallo (in secondi) con cui controllare se ci sono promemoria da notificare. Richiede il riavvio di Obsidian.",
  "Please enter a valid number.": "Inserisci un numero valido.",

  // --- Commands -----------------------------------------------------------
  "Rescan all files": "Riscansiona tutti i file",
  "Open list view": "Apri elenco promemoria",
  "Convert time format": "Converti formato orario",
  "Show calendar popup": "Mostra popup calendario",
  "Toggle checklist status": "Alterna stato checklist",
  "Set date display format": "Imposta formato visualizzazione data",
  "Pause notifications": "Metti in pausa le notifiche",
  "Resume notifications": "Riprendi le notifiche",
  "Mute all current notifications": "Silenzia tutte le notifiche correnti",
  "Convert reminder time format": "Converti formato data/ora dei promemoria",
  "This command rewrite reminder dates in all markdown files.  You should make a backup of your vault before you execute this.  May I continue to convert?":
    "Questo comando riscrive le date dei promemoria in tutti i file Markdown. È consigliabile fare un backup del vault prima di procedere. Vuoi continuare?",
  OK: "OK",
  Cancel: "Annulla",

  // --- Notices ------------------------------------------------------------
  "Reminder notifications paused until {time}":
    "Notifiche dei promemoria in pausa fino alle {time}",
  "Reminder notifications resumed": "Notifiche dei promemoria riprese",
  "Muted {count} reminder": "{count} promemoria silenziato",
  "Muted {count} reminders": "{count} promemoria silenziati",
  'Cannot insert a reminder here.  Reminders can only be added to task lines such as "- [ ] task".':
    'Impossibile inserire un promemoria qui. I promemoria possono essere aggiunti solo alle righe di attività come "- [ ] attività".',
  '"{title}" in {file} changed or was removed, so the reminder was not updated':
    '"{title}" in {file} è stato modificato o rimosso nel frattempo, quindi il promemoria non è stato aggiornato',

  // --- Reminder list, popup and status bar -------------------------------
  Reminders: "Promemoria",
  Overdue: "Scaduto",
  Today: "Oggi",
  Tomorrow: "Domani",
  "Over 1 week": "Oltre 1 settimana",
  "No reminders": "Nessun promemoria",
  Done: "Completato",
  Mute: "Silenzia",
  Snooze: "Rimanda",
  Close: "Chiudi",
  "Pause all notifications…": "Metti in pausa tutte le notifiche…",
  "Mute all reminders…": "Silenzia tutti i promemoria…",
  "Pause all notifications for a chosen duration. Reminders are not muted: anything still overdue notifies you again after the pause ends.":
    "Mette in pausa tutte le notifiche per la durata scelta. I promemoria non vengono silenziati: quelli ancora scaduti verranno notificati al termine della pausa.",
  "Mute every currently overdue reminder. Muted reminders stay silent (even across restarts) until you snooze them or change their date.":
    "Silenzia tutti i promemoria attualmente scaduti. I promemoria silenziati restano muti (anche dopo il riavvio) finché non li rimandi o modifichi la data.",
  "Pause reminder notifications for...":
    "Metti in pausa le notifiche dei promemoria per...",
  "Overdue reminders — click to open the reminder list":
    "Promemoria scaduti — clicca per aprire l'elenco promemoria",
  "Click to resume reminder notifications":
    "Clicca per riprendere le notifiche dei promemoria",
  "🔕 Until {time}": "🔕 Fino alle {time}",
  "Reminder: {title}": "Promemoria: {title}",

  // --- Date and time picker ----------------------------------------------
  "Show quick date picks": "Mostra scelte rapide",
  "Show calendar": "Mostra calendario",
  "Time:": "Orario:",
  'Filter or "in 20 minutes"': 'Filtra o scrivi "in 20 minutes"',

  // --- Snooze options -----------------------------------------------------
  "In {count} {unit}": "Tra {count} {unit}",
  minute: "minuto",
  minutes: "minuti",
  hour: "ora",
  hours: "ore",
  day: "giorno",
  days: "giorni",
  week: "settimana",
  weeks: "settimane",
  month: "mese",
  months: "mesi",
  year: "anno",
  years: "anni",
  "Next week": "Settimana prossima",
  "Next month": "Mese prossimo",
  "Next year": "Anno prossimo",
  "Next Sunday": "Domenica prossima",
  "Next Monday": "Lunedì prossimo",
  "Next Tuesday": "Martedì prossimo",
  "Next Wednesday": "Mercoledì prossimo",
  "Next Thursday": "Giovedì prossimo",
  "Next Friday": "Venerdì prossimo",
  "Next Saturday": "Sabato prossimo",
  "Unsupported format.  Should be 'In N (minutes|hours)'":
    "Formato non supportato. Deve essere 'In N (minutes|hours)'",
  "Unsupported format: {format}": "Formato non supportato: {format}",
  "Unsupported weekday: {weekday}":
    "Giorno della settimana non supportato: {weekday}",

  // --- System notification ------------------------------------------------
  "Obsidian Reminder": "Reminder Plus",
  "Mark as Done": "Segna come completato",

  // --- Validation messages ------------------------------------------------
  "Unexpected format time({time}). Time must be HH:mm.":
    "Formato orario non valido ({time}). L'orario deve essere nel formato HH:mm.",
  "hour must be 0~23": "l'ora deve essere compresa tra 0 e 23",
  "minute must be 0~59": "i minuti devono essere compresi tra 0 e 59",
  "Link dates to daily notes": "Collega le date alle note giornaliere",
  "When toggled, Dates link to daily notes.":
    "Se attivo, le date vengono collegate alle note giornaliere.",
  "Date format": "Formato data",
  "Date and time format": "Formato data e ora",
  "Strict date format": "Formato data rigoroso",
  "Strictly parse the date and time": "Analizza data e ora in modo rigoroso",

  // --- Note reminders --------------------------------------------------------
  "Note reminders": "Promemoria delle note",
  "Properties to remind from": "Proprietà da leggere come promemoria",
  'Add the name of a date or date & time property. A note with a value in it gets a reminder at that time. "Done" records the handled date in "<property>-done" and leaves the property itself alone.':
    'Aggiungi il nome di una proprietà di tipo data o data e ora. Ogni nota con quel valore riceverà un promemoria a quell\'orario. "Completato" registra la data gestita in "<proprietà>-done" senza alterare la proprietà originale.',
  Add: "Aggiungi",
  Managed: "Gestita",
  '"Set reminder for this note" creates and edits this property. When off, the property is only read: its value is never created or removed here.':
    '"Imposta promemoria per questa nota" crea e modifica questa proprietà. Se disattivato, la proprietà viene solo letta e mai creata o rimossa.',
  "Values dated earlier are not read.":
    "I valori con data precedente non vengono letti.",
  "Earlier values in the vault that are ignored: {count}.":
    "Valori precedenti nel vault ignorati: {count}.",
  '"{property}" already holds other values (notes: {count}), so "Done" can\'t be recorded there.':
    '"{property}" contiene già altri valori (note: {count}), quindi non è possibile registrarvi "Completato".',
  "Ignore dates before": "Ignora date precedenti al",
  "Enter a property name.": "Inserisci il nome di una proprietà.",
  "This property is already listed.": "Questa proprietà è già presente.",
  "This name is used by another listed property for its done or title value.":
    "Questo nome è già usato da un'altra proprietà dell'elenco per lo stato completato o il titolo.",
  Remove: "Rimuovi",
  "Could not update the reminder in {file}":
    "Impossibile aggiornare il promemoria in {file}",
  '"{title}" in {file} changed after the reminder was shown, so "Done" was not recorded':
    '"{title}" in {file} è cambiato dopo la visualizzazione del promemoria, quindi "Completato" non è stato registrato',
  '"{title}" in {file} changed after the reminder was shown, so "Snooze" was not recorded':
    '"{title}" in {file} è cambiato dopo la visualizzazione del promemoria, quindi "Rimanda" non è stato registrato',
  '"{title}" in {file} could not be updated, so "Done" was not recorded':
    'Impossibile aggiornare "{title}" in {file}, quindi "Completato" non è stato registrato',
  '"{title}" in {file} could not be updated, so "Snooze" was not recorded':
    'Impossibile aggiornare "{title}" in {file}, quindi "Rimanda" non è stato registrato',
  '"{property}" in {file} holds a value that is not a date, so "Done" was not recorded':
    '"{property}" in {file} contiene un valore che non è una data, quindi "Completato" non è stato registrato',
  "Property name": "Nome proprietà",
  "Note reminder": "Promemoria della nota",
  "Edit this note's reminder": "Modifica il promemoria di questa nota",
  "Show a bell in every note's header":
    "Mostra una campanella nell'intestazione di ogni nota",
  "A note without a reminder gets a faint bell that opens the reminder dialog. When off, the bell is shown only while a reminder is waiting.":
    "Le note senza promemoria mostrano una campanella discreta per aprire la finestra del promemoria. Se disattivato, appare solo quando è presente un promemoria attivo.",
  "Set a time": "Imposta un orario",
  "Set reminder for this note": "Imposta promemoria per questa nota",
  "Reminder for {note}": "Promemoria per {note}",
  "Scheduled: {time}": "Pianificato: {time}",
  "Done: {time}": "Completato: {time}",
  "Not shown (before the cut-off): {time}":
    "Non mostrato (prima della data limite): {time}",
  Property: "Proprietà",
  Title: "Titolo",
  "Remove reminder": "Rimuovi promemoria",
  "Remind again": "Ricorda di nuovo",
  "Reminder: {time} ({property})": "Promemoria: {time} ({property})",
  "Reminder: {time}": "Promemoria: {time}",
  '"{property}" holds "{value}", which is not a date. Change it in the note\'s properties before setting a reminder here.':
    '"{property}" contiene "{value}", che non è una data. Correggilo nelle proprietà della nota prima di impostare un promemoria qui.',
  'Note reminders are kept in a property of the note. No property is set up for this yet. Use "{property}"?':
    'I promemoria delle note sono salvati in una proprietà della nota. Nessuna proprietà è ancora configurata. Vuoi usare "{property}"?',
  'Use "{property}"': 'Usa "{property}"',
  'Saved, but it will not be shown: dates before {date} are ignored for "{property}" (Settings → Note reminders).':
    'Salvato, ma non verrà mostrato: le date precedenti al {date} sono ignorate per "{property}" (Impostazioni → Promemoria delle note).',
  '"{property}" can\'t be used: another listed property uses that name. Add a property under Settings → Note reminders and turn on "Managed".':
    'Impossibile usare "{property}": un\'altra proprietà in elenco usa quel nome. Aggiungi una proprietà in Impostazioni → Promemoria delle note e attiva "Gestita".',

  // --- Note reminders: recurrence --------------------------------------------
  Repeat: "Ripetizione",
  "Does not repeat": "Non si ripete",
  'This rule is not understood. Examples: "every day", "every week on Monday", "every month".':
    'Regola non riconosciuta. Esempi: "every day", "every week on Monday", "every month".',
  'The repeat rule in "{property}" of {file} is not understood, so the reminder will not repeat':
    'La regola di ripetizione in "{property}" di {file} non è riconosciuta, quindi il promemoria non si ripeterà',

  // --- Note reminders: TaskNotes ---------------------------------------------
  "TaskNotes plugin": "Plugin TaskNotes",
  "Read TaskNotes reminders": "Leggi promemoria di TaskNotes",
  "Show the reminders the TaskNotes plugin keeps in its task notes. TaskNotes shows its own notifications for the same reminders, so turn notifications off in one of the two plugins. The settings below follow TaskNotes' own settings; fill one in only to use another value.":
    "Mostra i promemoria gestiti dal plugin TaskNotes nelle sue note attività. Poiché TaskNotes mostra le proprie notifiche per gli stessi promemoria, disattiva le notifiche in uno dei due plugin. Le impostazioni seguenti seguono quelle di TaskNotes; compilale solo per usare un valore diverso.",
  "Task tag": "Tag attività",
  "The tag that marks a note as a TaskNotes task. A tag nested under it counts as well.":
    "Il tag che identifica una nota come attività di TaskNotes (inclusi i sottotag).",
  "Completed statuses": "Stati completati",
  "Status values that mean a task is completed, separated by commas. Completed tasks have no reminders. Empty uses the statuses TaskNotes marks as completed.":
    "Valori di stato che indicano un'attività completata, separati da virgola. Le attività completate non generano promemoria. Vuoto usa gli stati di TaskNotes.",
  "Ignore TaskNotes reminders before": "Ignora promemoria TaskNotes prima del",
  "Reminders dated earlier are not read. Set to the day TaskNotes reading was turned on, so that past reminders do not all notify at once. Empty reads every date.":
    "I promemoria con data precedente non vengono letti. Impostato al giorno di attivazione per evitare notifiche di massa dal passato. Vuoto legge tutte le date.",
  "Identify tasks by": "Identifica le attività tramite",
  "How TaskNotes tells a task note from other notes (TaskNotes: Task identification).":
    "Come TaskNotes distingue una nota attività dalle altre note (TaskNotes: Task identification).",
  Tag: "Tag",
  "Task property": "Proprietà attività",
  "The property that marks a note as a TaskNotes task.":
    "La proprietà che identifica una nota come attività di TaskNotes.",
  "Task property value": "Valore proprietà attività",
  "The value the task property holds in a task note. Empty means any note that has the property.":
    "Il valore della proprietà attività in una nota TaskNotes. Vuoto include qualsiasi nota che possiede la proprietà.",
  "Archive tag": "Tag archivio",
  "The tag of an archived task. Archived tasks have no reminders.":
    "Il tag di un'attività archiviata. Le attività archiviate non hanno promemoria.",
  "Reminders property": "Proprietà promemoria",
  'The list of a task\'s reminders. Handled reminders are recorded in this name with "-done" appended.':
    "L'elenco dei promemoria dell'attività. Quelli gestiti sono registrati nello stesso nome con suffisso \"-done\".",
  "Due property": "Proprietà data di scadenza",
  'The date a reminder "before due" counts from.':
    'La data da cui viene calcolato un promemoria "before due".',
  "Scheduled property": "Proprietà data pianificata",
  'The date a reminder "before scheduled" counts from.':
    'La data da cui viene calcolato un promemoria "before scheduled".',
  "Status property": "Proprietà stato",
  "Compared with the completed statuses.":
    "Confrontata con gli stati completati.",
  "Title property": "Proprietà titolo",
  "Shown as the notification's title. Without it, the note's name is shown.":
    "Mostrata come titolo della notifica. Se assente, viene mostrato il nome della nota.",
  "Recurrence property": "Proprietà ricorrenza",
  "A task with a value here is recurring: a completed date does not complete it, and occurrences completed or skipped in TaskNotes have no reminder.":
    "Un'attività con questo valore è ricorrente: una data di completamento non la chiude e le occorrenze completate o saltate in TaskNotes non inviano promemoria.",
  "Same as TaskNotes": "Come TaskNotes",
  "TaskNotes is not enabled here. Using its settings as last seen.":
    "TaskNotes non è attivo qui. Uso le ultime impostazioni rilevate.",
  "TaskNotes is not enabled here and its settings were never seen. Using TaskNotes' defaults.":
    "TaskNotes non è attivo qui e le sue impostazioni non sono mai state rilevate. Uso i valori predefiniti di TaskNotes.",
  'TaskNotes: tag "{tag}"': 'TaskNotes: tag "{tag}"',
  'TaskNotes: property "{property}"': 'TaskNotes: proprietà "{property}"',
  'TaskNotes: property "{property}" with value "{value}"':
    'TaskNotes: proprietà "{property}" con valore "{value}"',
  "Completed date property": "Proprietà data completamento",
  "A task with a date here is completed, like one with a completed status.":
    "Un'attività con una data in questo campo è considerata completata, come una con stato completato.",
};
