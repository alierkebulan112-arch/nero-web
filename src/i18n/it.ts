import type { Dictionary } from "./en";

const it: Dictionary = {
  tagline: "Agente IA per Windows",
  ui: {
    language: "Lingua",
    skip: "Vai al contenuto",
    menu: "Apri il menu",
    close: "Chiudi",
    pause: "Metti in pausa il video",
    play: "Riproduci il video",
  },
  nav: {
    how: "Come funziona",
    safety: "Sicurezza",
    pricing: "Prezzo",
    about: "Chi siamo",
    faq: "Domande",
  },
  actions: {
    download: "Scarica Nero",
    send: "Invia il link al mio computer",
    seeHow: "Guarda come funziona",
  },
  hero: {
    titleA: "Di’ l’obiettivo.",
    titleB: "Nero lo realizza.",
    body: "Un agente IA per il tuo computer Windows. Lavora con i tuoi file, le app e il codice, e chiede prima di ogni azione rischiosa.",
    film: "Dimostrazione preparata e velocizzata. Il risultato dipende dal modello di IA che scegli.",
  },
  examples: {
    label: "Che cosa puoi chiedere",
    items: [
      ["Creare una presentazione", "Di’ l’argomento. Nero scrive le diapositive e ti dà un vero file PowerPoint."],
      ["Correggere un errore", "Nero trova la riga sbagliata, ti mostra la modifica ed esegue i controlli."],
      ["Spiegare quello che è sullo schermo", "Seleziona un testo e premi Alt+G. Nero lo spiega, lo traduce o lo accorcia proprio lì."],
    ],
  },
  how: {
    label: "Come funziona",
    title: "Tu chiedi, Nero lavora, tu decidi",
    items: [
      ["Di’ che cosa ti serve", "Scrivilo come lo diresti a un collega. Non ci sono comandi da imparare."],
      ["Guarda prima il piano", "Nero divide il compito in passaggi e mostra a quale è arrivato."],
      ["Approva le parti rischiose", "Eliminare, inviare, installare e i comandi del terminale aspettano il tuo clic. Stop o Esc ferma subito il lavoro."],
      ["Controlla o annulla", "Nero salva un punto di ripristino prima di modificare i file e poi controlla il risultato. Con un solo passaggio torni indietro."],
    ],
  },
  code: {
    title: "File, codice e agente in una sola finestra",
    body: "Nero Code apre il tuo progetto, lo legge, modifica le righe giuste ed esegue i comandi. La pagina che stai creando resta accanto alla chat.",
    points: [
      ["Elenco dei file", "Tutto il progetto a vista, ogni file a un clic di distanza."],
      ["Editor", "Ogni riga cambiata dall’agente è evidenziata."],
      ["Terminale", "Nero chiede prima di eseguire un comando."],
      ["Risultato", "Vedi la pagina finita nella stessa finestra."],
    ],
    cli: ["Anche in qualsiasi terminale", "Scrivi nero in VS Code o in qualsiasi terminale e l’agente parte nella cartella in cui ti trovi."],
    connect: ["Con i servizi che usi", "Collega GitHub, Notion, Slack, database e i tuoi server MCP."],
  },
  browser: {
    title: "Un browser per Windows basato su Chromium",
    body: "Nero Browser usa lo stesso motore di Chrome ed Edge, quindi i siti che conosci si aprono come sempre. È un’app separata che si installa insieme a Nero AI.",
  },
  safety: {
    title: "Dove vanno i tuoi dati",
    items: [
      ["Modello locale", "Con Ollama tutto viene elaborato sul tuo computer."],
      ["Modello online", "La tua richiesta va solo al fornitore che hai scelto, e solo dopo che hai aggiunto una chiave."],
      ["Password e chiavi", "Le chiavi SSH, i file con le credenziali e i campi password sono chiusi per l’agente."],
      ["Isolamento", "Se vuoi, i comandi girano in un ambiente isolato: senza rete e senza uscire dalla cartella del progetto."],
    ],
  },
  setup: {
    title: "Inizia in tre passaggi",
    steps: [
      ["Scarica e installa", "Nero e Nero Browser arrivano in un unico programma di installazione per Windows."],
      ["Collega un modello", "Installa Ollama e scarica un modello, oppure incolla la tua chiave API."],
      ["Assegna un compito", "Apri Chat o Agent e scrivi che cosa ti serve."],
    ],
    note: "I modelli di IA non sono inclusi nel programma di installazione. I fornitori online possono far pagare i loro.",
    youtube: "Guarda Nero al lavoro su YouTube",
  },
  pricing: {
    title: "Inizia gratis",
    soonBody: "Oggi Nero è gratuito. Il piano Pro apre presto.",
    freePoints: ["Chat, agente e widget", "Un modello locale o la tua chiave API", "Nero Browser si installa insieme"],
    proPoints: ["Tutto quello che c’è in Free", "Nero Code: l’editor (IDE) e il terminale", "Sostieni lo sviluppo di Nero"],
    per: "al mese",
    soon: "In arrivo",
    soonNote: "Il pagamento di Pro non è ancora aperto. Quando lo sarà, pagherai con Kaspi; non viene addebitato nulla in automatico.",
    soonAnswer:
      "Sì, oggi Nero si scarica e si usa gratis. Presto arriverà il piano Pro a {price} al mese. I modelli di IA e le API di terze parti possono avere un costo proprio.",
  },
  about: {
    title: "Stiamo creando un agente che fa il lavoro al computer",
    body: "Nero non si limita a rispondere: lavora con i file, il terminale e le app, e chiede prima di un’azione rischiosa. L’interfaccia è in kazako, russo e inglese.",
    cards: [
      ["Obiettivo", "Un assistente a cui chiunque possa dare un compito nella propria lingua e ricevere un risultato finito."],
      ["Modello di business", "Il download e le funzioni principali sono gratuiti. Il piano Pro costa {price} al mese."],
      ["Oggi", "La demo di Nero 1.0.0 per Windows si può scaricare da questo sito."],
      ["Prossimi passi", "Un modello che funzioni senza chiave subito dopo l’accesso, i documenti da ufficio e una versione web."],
    ],
    team: "Team",
    founder: "Fondatore",
    contact: "Contatti",
  },
  faq: {
    title: "Domande e risposte",
    free: "Nero è gratuito?",
    terminal: ["Posso usarlo in un terminale?", "Sì. Dopo l’installazione apri un nuovo terminale o una finestra di VS Code e scrivi nero."],
    items: [
      ["Funziona senza internet?", "Sì, con un modello locale in Ollama. La ricerca sul web e i modelli online hanno bisogno della connessione."],
      ["I modelli di IA sono inclusi?", "No. Installa Ollama e scarica un modello, oppure collega un fornitore online con la tua chiave."],
      ["Quale Windows serve?", "Windows 10 o 11 a 64 bit. Non c’è ancora una versione per Mac o Linux."],
      [
        "Perché Windows mostra un avviso durante l’installazione?",
        "Il programma di installazione non ha ancora una firma digitale, quindi Windows non lo riconosce. Scaricalo solo da questo sito o dalla nostra pagina GitHub e confronta il codice SHA-256 con quello pubblicato lì.",
      ],
      [
        "Nero può agire senza il mio permesso?",
        "Per impostazione predefinita chiede prima di eliminare, inviare, installare ed eseguire comandi nel terminale. C’è anche l’interruttore Auto-approve, che solo tu puoi attivare.",
      ],
      ["Quali lingue ci sono?", "Questo sito è in 27 lingue. L’interfaccia di Nero 1.0.0 è in kazako, russo e inglese."],
      ["Dove vengono conservate le mie chiavi API?", "Sul tuo computer, separate dalle impostazioni della chat."],
    ],
  },
  final: "Dai a Nero il primo compito",
  footer: {
    follow: "Seguici",
    privacy: "Privacy",
  },
  privacy: {
    app: "In Nero: con un modello locale tutto viene elaborato sul tuo computer. La ricerca sul web e i modelli online funzionano solo dopo che li hai attivati. Le chiavi API sono conservate separatamente dalle impostazioni della chat.",
    site: "Su questo sito: nessuna analisi delle visite e nessuna pubblicità. La lingua scelta resta nel tuo browser e i caratteri vengono caricati da Google Fonts.",
  },
  alt: {
    film: "Breve filmato: Nero crea il sito di un fioraio, prepara le diapositive, corregge un errore e cattura una schermata",
    slides: "Diapositive del piano aziendale di un fioraio, create da Nero",
    fix: "Una correzione di codice in Nero: una riga tolta, una aggiunta, controlli superati",
    explain: "Il pannello di Nero spiega una riga selezionata di un rapporto trimestrale",
    goal: "Una richiesta scritta a Nero: crea un sito per il mio negozio di fiori",
    plan: "Il piano di Nero per il sito, in quattro passaggi",
    approval: "Nero chiede di poter controllare il computer, con i pulsanti Approve e Reject",
    checks: "Un file modificato e un controllo superato in Nero",
    window: "La finestra di Nero Code: la chat, il sito della caffetteria completato e l’elenco dei file",
    cli: "Nero, in un terminale, disattiva l’audio del portatile su richiesta",
    browser: "Una nuova scheda in Nero Browser",
  },
};

export default it;
