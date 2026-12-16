// Italian strings (adapted, not literal). Web copy uses informal "tu".
// Source: the pre-migration HTML in site/. Same shape as en.ts (type-checked).
import type { Dict } from './en';

const solutionBlock = (
  summary: string, title: string, problem: string, does: string, get: [string, string, string],
) => ({ summary, title, problem, does, get });

export const it: Dict = {
  lang: 'it',
  meta: {
    siteName: 'Merln AI',
  },
  a11y: {
    skip: 'Vai al contenuto',
    menu: 'Menu',
    mainNav: 'Navigazione principale',
    breadcrumb: 'Breadcrumb',
    brand: 'Merln AI',
  },
  nav: {
    solutions: 'Soluzioni',
    products: 'Prodotti',
    trust: 'Dati e sicurezza',
    custom: 'Su misura',
    about: 'Chi siamo',
    blog: 'Blog',
    langShort: 'IT',
    cta: 'Prenota una call',
  },
  footer: {
    tagline: 'Intelligenza, raffinata.',
    colExplore: 'Esplora',
    colSolutions: 'Soluzioni',
    colCompany: 'Azienda',
    colLegal: 'Legale',
    solutions: 'Soluzioni',
    products: 'Prodotti',
    trust: 'Dati e sicurezza',
    custom: 'Su misura',
    about: 'Chi siamo',
    blog: 'Blog',
    contact: 'Prenota una call',
    privacy: 'Informativa Privacy',
    cookies: 'Cookie Policy',
    terms: 'Termini e Condizioni',
    accessibility: 'Dichiarazione di accessibilità',
    legalNotice: 'Note legali',
    manageCookies: 'Gestisci i cookie',
    liteMode: 'Animazioni leggere',
    legal: '© {year} {legalName}. Sede legale: {address}. P.IVA {vat}. {rea}',
  },
  placeholders: {
    legalName: '[Ragione sociale]',
    address: '[indirizzo]',
    vat: '[numero]',
    rea: '[N. REA / Registro Imprese]',
  },
  cookie: {
    title: 'La scelta è tua.',
    close: 'Chiudi e continua senza accettare',
    body: 'Usiamo cookie tecnici per far funzionare il sito. Con il tuo consenso useremo anche cookie di analisi. Puoi cambiare idea in qualsiasi momento.',
    analytics: 'Cookie di analisi',
    save: 'Salva le scelte',
    acceptAll: 'Accetta tutti',
    rejectAll: 'Rifiuta tutti',
    customise: 'Personalizza',
  },
  crumbsHome: 'Home',

  ui: {
    solutionsMenu: 'Menu soluzioni',
    closeMenu: 'Chiudi menu',
    langName: 'Italiano',
    langLabel: 'Lingua',
    required: 'Compila questo campo.',
    invalidEmail: 'Inserisci un indirizzo email valido.',
    consentRequired: 'Spunta questa casella per continuare.',
    sending: 'Invio in corso…',
    requiredMark: 'obbligatorio',
  },
  // TO REVIEW (native speaker): Italian service names translated from Appendix C for the menu.
  services: {
    groups: { capture: 'Acquisire', run: 'Gestire', industry: 'Agenti di settore' },
    names: [
      'Sviluppo siti web', 'Sviluppo app mobile con AI', 'Sistemi ERP con AI', 'Gestionali aziendali con AI',
      'Sviluppo e automazione CRM', 'Agenti vocali AI (in entrata e in uscita)', 'Chatbot AI per siti web',
      'Chatbot WhatsApp AI per cliniche', 'Chatbot WhatsApp AI per e-commerce e distributori B2B',
      'Assistenti personali AI su WhatsApp', 'Gestione AI dei lead delle campagne Meta', 'Automazione dei social media',
      'Gestore AI delle operazioni per ristoranti', 'Gestore AI per negozi retail', 'Gestore AI per negozi Shopify',
      'Gestore AI per magazzino e distribuzione', 'Gestore AI per logistica e consegne', 'Assistente AI per le operazioni delle cliniche',
    ],
    all: 'Tutte le soluzioni',
  },

  home: {
    title: 'Merln AI | AI e software per le imprese',
    description: 'Soluzioni AI e software progettati intorno al modo di lavorare delle imprese. Scopri Merln AI e prenota una call.',
    hero: {
      eyebrow: 'AI · SOFTWARE · IMPRESE',
      h1: 'AI e software, al servizio della tua attività.',
      lead: 'Dalle conversazioni con i clienti alle attività quotidiane, creiamo strumenti adatti al tuo modo di lavorare.',
      cta: 'Prenota una call',
      secondary: 'Scopri le soluzioni',
      honesty: 'Saprai sempre quando stai parlando con un’AI.',
    },
    loom: {
      description: 'Chiamate, messaggi, richieste e ordini entrano in un flusso AI connesso e diventano appuntamenti, contatti qualificati, preventivi o sistemi aggiornati.',
      inputs: ['Chiamata', 'Messaggio', 'Richiesta', 'Ordine'],
      outcomes: ['Prenotato', 'Qualificato', 'Preventivo', 'Aggiornato'],
      feed: ['Chiamata risposta', 'Prenotato', 'CRM aggiornato'],
      stage: 'Illustrazione animata delle richieste dei clienti elaborate da un flusso AI.',
      activity: 'Attività del flusso',
      pause: 'Metti in pausa l’animazione',
      play: 'Riprendi l’animazione',
    },
    flow: {
      title: 'Dalla richiesta all’azione.',
      source: 'Chiamata · WhatsApp · Web',
      assistant: 'Assistente AI',
      outputs: ['Appuntamento', 'Passaggio al team'],
      replay: 'Rivedi il flusso',
      description: 'Una richiesta del cliente arriva a un assistente AI e può portare a un appuntamento o al passaggio della richiesta al team.',
    },
    flap: {
      label: 'Ogni chiamata persa è fatturato che esce dalla porta.',
      before: 'Ogni',
      after: 'persa è fatturato che esce dalla porta.',
      words: ['CHIAMATA', 'CONTATTO', 'MESSAGGIO', 'ORDINE'],
    },
    problem: {
      eyebrow: 'Sai già come va.',
      lines: [
        'Il telefono squilla mentre sei con un cliente. Non squillerà una seconda volta.',
        'Un contatto arriva alle 23. La mattina dopo ha già chiamato la concorrenza.',
        'Il tuo team risponde ogni giorno alle stesse venti domande.',
        "Scopri com'è andato il mese quando il mese è già finito.",
      ],
      close: 'Non sono piccoli problemi. Sono ricavi che se ne vanno in silenzio.',
    },
    pillars: {
      eyebrow: 'Cosa facciamo',
      h2: 'Tre cose. Fatte bene.',
      explore: 'Scopri →',
      items: [
        { tag: '01', title: 'Acquisire', strong: 'Non perdere più un cliente per colpa del silenzio.', body: 'Agenti vocali, assistenti WhatsApp e follow-up dei contatti che rispondono in pochi secondi, a qualsiasi ora.', anchor: 'capture' },
        { tag: '02', title: 'Gestire', strong: 'Vedi e guida tutta la tua azienda.', body: 'CRM, gestionali e app che ti mostrano la situazione in tempo reale e si occupano del lavoro ripetitivo.', anchor: 'run' },
        { tag: '03', title: 'Agenti di settore', strong: "Un'AI che parla già la lingua del tuo mestiere.", body: 'Agenti addestrati su come funzionano davvero cliniche, ristoranti, retail e logistica.', anchor: 'industry' },
      ],
    },
    how: {
      eyebrow: 'Come funziona',
      h2: 'Dal problema al lancio.',
      stepLabel: 'STEP',
      steps: [
        { title: 'Ascoltiamo', body: 'Individuiamo dove la tua azienda perde tempo e denaro. Senza paroloni e senza report da 40 pagine.' },
        { title: 'Costruiamo', body: 'Progettiamo la soluzione intorno ai tuoi strumenti, alla tua lingua e al tuo team.' },
        { title: 'Lanciamo e miglioriamo', body: 'Andiamo online, misuriamo cosa succede e continuiamo a perfezionare.' },
      ],
    },
    industries: {
      eyebrow: 'Agenti di settore',
      h2: "Un'AI che parla già la lingua del tuo mestiere.",
      items: [
        { title: 'Cliniche e studi', body: 'Appuntamenti, promemoria e segreteria.' },
        { title: 'Ristoranti', body: 'Vendite, magazzino e sprechi in un report al giorno.' },
        { title: 'Retail e Shopify', body: 'Scorte, riordini e schede prodotto.' },
        { title: 'Magazzino', body: 'Movimenti, discrepanze e rifornimenti.' },
        { title: 'Logistica', body: 'Avvisi sui ritardi e aggiornamenti ai clienti.' },
      ],
    },
    outcomes: {
      eyebrow: 'Cosa cambia',
      h2: 'Come ti senti dopo.',
      items: [
        { title: 'Più fatturato', body: 'Ogni richiesta ha una risposta. Ogni contatto viene seguito.' },
        { title: 'Più velocità', body: 'Le attività di routine si chiudono in secondi, non in ore.' },
        { title: 'Più precisione', body: 'Meno errori, numeri più chiari, meno sorprese.' },
        { title: 'Più tranquillità', body: 'Le tue persone fanno ciò che solo una persona sa fare.' },
      ],
    },
    custom: {
      eyebrow: 'Soluzioni su misura',
      h2: 'Software su misura, costruito intorno alla tua azienda.',
      body: 'Dai sistemi interni ai prodotti SaaS personalizzati: raccontaci cosa vuoi creare. Progettiamo il software intorno alle tue esigenze.',
      cta: 'Racconta il tuo problema',
    },
    mindset: {
      h2: "Porta la tua mente. Noi portiamo l'intelligenza.",
      body: 'Tu decidi cosa conta. Noi lo facciamo succedere più in fretta, con più precisione e a qualsiasi ora. Insieme sblocchiamo ciò che nessuno dei due otterrebbe da solo.',
    },
    faq: {
      h2: 'Domande frequenti.',
      items: [
        { q: "I miei clienti sapranno di parlare con un'AI?", a: "Sì. Glielo diciamo in modo chiaro e fin dall'inizio. La trasparenza crea fiducia ed è anche un obbligo di legge nell'Unione Europea." },
        { q: 'Dove sono conservati i miei dati?', a: '[Conferma il tuo hosting prima di pubblicare questa risposta.]' },
        { q: 'Devo cambiare i miei strumenti attuali?', a: 'No. Dove possibile, Merln si collega ai calendari, ai CRM e ai software che usi già.' },
        { q: "E se l'AI non sa rispondere?", a: 'Passa la richiesta a una persona o fissa una richiamata, con un riepilogo chiaro, così nessuno chiede due volte la stessa cosa.' },
      ],
    },
    closing: {
      eyebrow: 'Il prossimo passo',
      h2: 'Raccontaci cosa vuoi far funzionare meglio.',
      body: 'Parlaci del processo, della domanda o del percorso cliente che vuoi migliorare. Partiamo dal problema.',
      cta: 'Parla con Merln',
    },
  },

  ctaLeak: {
    h2: 'Scopriamo dove la tua azienda sta perdendo tempo.',
    body: 'Una call di 30 minuti. Tu descrivi il problema, noi ti mostriamo da dove partire. Senza impegno.',
    cta: 'Prenota una call',
  },

  solutions: {
    title: 'Soluzioni AI per aziende | Merln AI',
    description: "Acquisisci ogni contatto, tieni sotto controllo l'azienda e scegli agenti AI per il tuo settore.",
    crumb: 'Soluzioni',
    h1: 'Soluzioni che si guadagnano il loro posto.',
    lead: 'Tutto ciò che costruiamo fa uno di tre lavori: acquisisce clienti, gestisce le tue attività, oppure fa entrambe le cose per il tuo settore.',
    labels: { problem: 'Il problema', does: 'Cosa fa Merln', get: 'Cosa ottieni' },
    groups: [
      {
        id: 'capture', eyebrow: 'Acquisire', items: [
          solutionBlock('Agenti vocali AI', 'Ogni chiamata ha una risposta. Ogni cliente ha un nome.', 'Una chiamata persa è un appuntamento che salta.', "Risponde giorno e notte, qualifica chi chiama, fissa l'appuntamento e passa la mano al tuo team quando serve. Dice sempre di essere un'AI.", ['Chiamate gestite subito', 'Appuntamenti nel tuo calendario', 'Riepilogo scritto di ogni chiamata']),
          solutionBlock('Assistenti AI su WhatsApp', 'Sii dove sono già i tuoi clienti.', 'I clienti scrivono a ogni ora. Le risposte lente fanno perdere vendite.', 'Risponde alle domande, invia cataloghi e prezzi, fissa appuntamenti e passa la chat a una persona quando serve.', ['Risposte immediate, 24 ore su 24', 'Cataloghi e disponibilità dai tuoi sistemi', 'Passaggio pulito al tuo staff']),
          solutionBlock('Acquisizione e follow-up dei lead', 'Chi risponde per primo, di solito vince.', 'Paghi per i contatti e li perdi tra richiesta e risposta.', 'Risponde in pochi secondi su sito, Facebook e Instagram, qualifica ogni contatto e avvisa il tuo team.', ['Risposte in secondi', 'Contatti qualificati, non solo nomi', 'CRM aggiornato in automatico']),
        ],
      },
      {
        id: 'run', eyebrow: 'Gestire', items: [
          solutionBlock('CRM e automazione vendite', 'Una pipeline che fa follow-up al posto tuo.', 'Le trattative muoiono in silenzio: un follow-up dimenticato, una nota persa.', 'Un CRM costruito sul tuo modo di vendere, con follow-up automatici, segmenti e avvisi immediati al team.', ['Una pipeline che il team usa davvero', 'Follow-up personalizzati', 'Avvisi quando una trattativa richiede attenzione']),
          solutionBlock('Gestionale ed ERP con AI', "Tutta l'azienda in una sola schermata.", 'Scopri una rottura di stock o una sede debole dopo che è costata.', "Pannelli di controllo ed ERP per sedi, magazzino, personale e conti, con un'AI che segnala i problemi in anticipo.", ['KPI in tempo reale su ogni sede', 'Responsabilità chiare', 'Intuizioni AI e suggerimenti di riordino']),
          solutionBlock('Siti web e app con AI', 'Un sito che lavora mentre lavori tu.', 'La maggior parte dei siti è una brochure: dice troppo e converte poco.', 'Siti veloci e multilingua e app pensati perché chi arriva ti capisca in cinque secondi.', ['Messaggi chiari, costruiti sui problemi reali', 'Acquisizione contatti e prenotazioni integrate', 'App collegate ai tuoi sistemi']),
        ],
      },
      {
        id: 'industry', eyebrow: 'Agenti di settore', items: [
          solutionBlock('Agenti per il tuo mestiere', "Un'AI che parla già la lingua del tuo mestiere.", 'Gli strumenti generici non sanno come funziona la tua attività.', 'Agenti specializzati per cliniche, ristoranti, retail e Shopify, magazzini e logistica.', ['Cliniche: appuntamenti e promemoria', 'Ristoranti: vendite, magazzino e sprechi', 'Retail, magazzino e logistica: avvisi e rifornimenti']),
        ],
      },
    ],
    cta: { h2: 'Non è in questa lista? Raccontaci il problema.', button: 'Racconta il tuo problema' },
  },

  custom: {
    title: 'Soluzioni AI su misura | Merln AI',
    description: "Il tuo processo è unico. Costruiamo l'AI intorno a lui. Raccontaci il problema.",
    crumb: 'Su misura',
    h1: 'Il tuo processo è unico. La tua AI deve esserlo altrettanto.',
    lead: 'Raccontaci il problema. Noi progettiamo la soluzione.',
    steps: [
      { title: 'Tu descrivi il problema', body: 'Con le tue parole. "Questa cosa la facciamo a mano e ci sta uccidendo" è un brief perfetto.' },
      { title: 'Mappiamo il processo', body: 'Chi fa cosa, con quali strumenti, dove si perdono tempo e denaro.' },
      { title: 'Prototipiamo e testiamo', body: 'Il tuo team lo prova subito, così correggiamo prima del lancio ciò che non funziona.' },
      { title: 'Lanciamo e miglioriamo', body: 'I risultati li vedi in numeri, non in promesse.' },
    ],
    h2: "Partiamo dal problema, non dalla tecnologia. Se l'AI non è la risposta giusta, te lo diciamo.",
    cta: 'Prenota una call',
  },

  about: {
    title: 'Chi siamo | Merln AI',
    description: 'Chi siamo, come lavoriamo e perché costruiamo AI che si guadagna il suo posto in azienda.',
    crumb: 'Chi siamo',
    h1: 'Costruiamo AI che si guadagna il suo posto.',
    lead: "Merln AI progetta l'intelligenza dietro le chiamate, i contatti e le attività che fanno crescere un'azienda.",
    why: { h2: 'Perché "Merln"', body: 'Un mago e un motore. Qualcosa che sembra magia e si comporta come precisione.' },
    values: [
      { title: 'Calma, non rumore', body: 'La buona tecnologia è silenziosa. Fa il suo lavoro e non si mette in mezzo.' },
      { title: 'Prove, non promesse', body: 'Misuriamo ciò che costruiamo e ti mostriamo i numeri.' },
      { title: 'Le persone prima di tutto', body: "L'AI si occupa del ripetitivo, le tue persone di ciò che conta." },
      { title: 'Onestà fin dal progetto', body: "I clienti sanno sempre quando parlano con un'AI." },
    ],
    teamNote: '[Nome del fondatore ed esperienza reale. Nome del partner ed esperienza reale. Usa foto vere.]',
  },

  blog: {
    title: 'Blog: AI per le aziende | Merln AI',
    description: 'Idee concrete per automatizzare chiamate, lead e operatività senza perdere il tocco umano.',
    crumb: 'Blog',
    h1: "Idee concrete sull'AI per le aziende vere.",
    lead: 'Niente slogan. Solo cosa funziona, cosa no e quanto ti costa aspettare.',
    posts: [
      { img: '/assets/img/blog-calls.webp', tag: 'ACQUISIRE · PRESTO', title: 'Ogni chiamata persa è fatturato che esce dalla porta', excerpt: 'Come misurare quanto ti costano le chiamate senza risposta e come fermarle.' },
      { img: '/assets/img/blog-whatsapp.webp', tag: 'ACQUISIRE · PRESTO', title: 'Il tuo team risponde ogni giorno alle stesse venti domande', excerpt: 'Quali domande automatizzare su WhatsApp e quali lasciare a una persona.' },
      { img: '/assets/img/blog-dashboard.webp', tag: 'GESTIRE · PRESTO', title: "Scopri com'è andato il mese quando il mese è già finito", excerpt: "Cinque numeri in tempo reale che cambiano il modo di gestire l'azienda." },
    ],
    soon: 'Gli articoli completi arrivano con la prossima versione.',
  },

  contact: {
    title: 'Prenota una call | Merln AI',
    description: 'Raccontaci dove la tua azienda perde tempo o clienti. Ti mostriamo da dove partire.',
    crumb: 'Prenota una call',
    h1: 'Raccontaci dove ti fa male.',
    lead: 'Una call di 30 minuti. Tu descrivi il problema, noi ti mostriamo da dove partire.',
    form: {
      name: 'Nome e cognome',
      company: 'Azienda',
      email: 'Email di lavoro',
      phone: 'Telefono (facoltativo)',
      topic: 'Cosa vorresti risolvere?',
      topics: ['Chiamate perse', 'Contatti e follow-up', 'Gestione e reportistica', 'Sito o app', 'Altro'],
      message: 'Raccontaci di più (facoltativo)',
      consent: "Ho letto l'Informativa Privacy e acconsento a essere ricontattato da Merln AI in merito alla mia richiesta.",
      submit: 'Prenota la mia call',
      ok: 'Grazie. Ti risponderemo entro un giorno lavorativo.',
      err: 'Qualcosa non ha funzionato. Riprova o scrivici via email.',
      fallback: "Apro il tuo programma di posta. L'endpoint del modulo non è ancora collegato.",
    },
  },

  legal: {
    updated: 'Ultimo aggiornamento: [data]',
    note: "Struttura in bozza. Sostituisci ogni sezione con il testo rivisto dall'avvocato, preso dal documento Pagine legali, prima del lancio.",
    empty: '[…]',
    pages: {
      privacy: {
        title: 'Informativa Privacy',
        sections: ['1. Titolare del trattamento', '2. A chi si rivolge questa informativa', '3. Quali dati trattiamo', '4. Perché li trattiamo e su quale base giuridica', '5. I nostri assistenti AI', '6. A chi comunichiamo i dati', '7. Trasferimenti fuori dallo SEE', '8. I tuoi diritti', '9. Obbligo di fornire i dati', '10. Minori', '11. Sicurezza', '12. Modifiche'],
      },
      cookies: {
        title: 'Cookie Policy',
        sections: ['1. Che cosa sono i cookie', '2. Che cookie usiamo', '3. Come gestire le tue scelte', '4. Terze parti', '5. Contatti'],
      },
      terms: {
        title: 'Termini e Condizioni',
        sections: ['1. Chi siamo e a chi ci rivolgiamo', '2. Come funzionano questi Termini', '3. I servizi', '4. Natura dei sistemi di intelligenza artificiale', '5. Obblighi del Cliente', '6. Servizi e strumenti di terze parti', '7. Corrispettivi e pagamenti', '8. Durata, recesso e sospensione', '9. Proprietà intellettuale', '10. Protezione dei dati personali', '11. Riservatezza', '12. Garanzie e limitazioni di responsabilità', '13. Forza maggiore', '14. Uso del sito', '15. Modifiche', '16. Legge applicabile e foro competente', '17. Approvazione specifica delle clausole'],
      },
      accessibility: {
        title: 'Dichiarazione di accessibilità',
        sections: ['1. Il nostro impegno', '2. Stato di conformità', '3. Contenuti non ancora accessibili', '4. Come abbiamo valutato il sito', '5. Segnalazioni e richieste', '6. Se non sei soddisfatto della risposta'],
      },
      legalNotice: {
        title: 'Note legali',
        sections: ['1. Titolare del sito', '2. Proprietà intellettuale', '3. Limitazione di responsabilità', '4. Legge applicabile'],
      },
    },
  },

  // The 404 is a single shared English page today; IT strings mirror EN until an IT 404 exists.
  notFound: {
    title: '404 | Merln AI',
    description: 'Page not found',
    body: 'This page took a different route.',
    cta: 'Back to home',
  },
};
