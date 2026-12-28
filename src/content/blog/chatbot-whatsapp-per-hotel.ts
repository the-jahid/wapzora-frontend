import type { Post } from "./types";

export const chatbotWhatsappPerHotel: Post = {
  slug: "chatbot-whatsapp-per-hotel",
  lang: "it-IT",
  title: "Chatbot per hotel e B&B: rispondi agli ospiti su WhatsApp nella loro lingua e aumenta le prenotazioni dirette",
  seoTitle: "Chatbot per hotel e B&B su WhatsApp, gratis",
  description:
    "Un chatbot per hotel, B&B e case vacanza risponde agli ospiti su WhatsApp nella loro lingua. Con messaggi di benvenuto per B&B pronti da copiare. Gratis.",
  section: "Hotel e B&B",
  keywords: [
    "chatbot per hotel",
    "chatbot per strutture ricettive",
    "chatbot per b&b",
    "whatsapp business per hotel",
    "agente ia per hotel",
    "chatbot ai per hotel",
    "messaggio di benvenuto per ospiti hotel",
    "self check in b&b",
    "messaggio di benvenuto b&b",
    "messaggio di benvenuto casa vacanze",
    "messaggio conferma prenotazione b&b",
  ],
  about: [
    { name: "WhatsApp", sameAs: "https://it.wikipedia.org/wiki/WhatsApp" },
    { name: "Chat bot", sameAs: "https://it.wikipedia.org/wiki/Chat_bot" },
    { name: "Albergo", sameAs: "https://it.wikipedia.org/wiki/Albergo" },
    { name: "Bed and breakfast", sameAs: "https://it.wikipedia.org/wiki/Bed_and_breakfast" },
    { name: "Struttura ricettiva", sameAs: "https://it.wikipedia.org/wiki/Struttura_ricettiva" },
  ],
  published: "2026-12-21",
  updated: "2026-12-28",
  answer:
    "Un chatbot per hotel è un receptionist automatico sul WhatsApp della struttura: risponde subito su camere, prezzi, check-in, colazione, parcheggio e come arrivare, nella lingua dell'ospite, raccoglie le richieste di prenotazione e passa alla reception quello che richiede una persona. Con Wapzora, una piattaforma per creare chatbot con IA su WhatsApp, gratis e senza codice, carichi le informazioni della struttura, colleghi il numero che usi già e parti in circa un minuto.",
  takeaways: [
    "Nel 2024 l'Italia ha registrato il record storico di 466,2 milioni di presenze, il 54,5% di turisti stranieri, e nel 2025 le presenze sono cresciute ancora del 2,3% (Istat). Il bot risponde a ogni ospite nella sua lingua.",
    "Dal 2017 sono nulli i patti che vietano a una struttura di offrire prezzi migliori sui propri canali: sul tuo WhatsApp puoi proporre una tariffa diretta più conveniente di quella delle OTA.",
    "Il bot raccoglie richieste di prenotazione; la reception controlla la disponibilità e conferma. Nessuna camera viene promessa senza un controllo.",
    "Non chiedere documenti d'identità in chat. Ad aprile 2026 il Garante privacy ha chiesto di non fotografarli e di non riceverli su app di messaggistica, e di cancellare le copie appena inviati i dati ad Alloggiati Web.",
    "Wapzora è gratis e senza codice, non conferma mai una camera da solo e non dice mai se una persona soggiorna nella struttura.",
  ],
  body: [
    { type: "h2", id: "cos-e", text: "Cos'è un chatbot per hotel?" },
    {
      type: "p",
      text: "È un receptionist automatico sul WhatsApp della struttura. Risponde prima, durante e dopo il soggiorno: tipi di camera e prezzi, orari di check-in e check-out, colazione, parcheggio, animali, tassa di soggiorno e come arrivare. Raccoglie le richieste di prenotazione e di servizio e chiama una persona dello staff quando serve.",
    },
    {
      type: "p",
      text: "Con l'IA il bot capisce i messaggi veri, come “avete una matrimoniale con lettino per un bimbo di 2 anni a Ferragosto? Si può portare il cane?”, capisce i vocali e risponde nella lingua dell'ospite: inglese, tedesco, francese o italiano. Funziona per hotel indipendenti, B&B, agriturismi, case vacanza, ostelli e villaggi turistici.",
    },

    { type: "h2", id: "perche", text: "Perché una struttura perde prenotazioni su WhatsApp" },
    {
      type: "p",
      text: "L'ospite scrive su WhatsApp prima di prenotare, e spesso vince chi risponde per primo. Il chatbot ti aiuta in quattro punti:",
    },
    {
      type: "ul",
      items: [
        "**Ospiti da tutto il mondo.** Nel 2024 l'Italia ha toccato il [record di 466,2 milioni di presenze](https://www.istat.it/comunicato-stampa/i-flussi-turistici-anno-2024/), il 54,5% di stranieri, e nel 2025 [le presenze sono salite ancora del 2,3%](https://www.istat.it/comunicato-stampa/flussi-turistici-iv-trimestre-2025/), quelle straniere del 4,3%. Un ospite tedesco che scrive alle 23 riceve subito una risposta in tedesco.",
        "**Prenotazione diretta.** Dal 29 agosto 2017 la [legge annuale sulla concorrenza](https://www.osborneclarke.com/insights/hotel-price-parity-clauses-in-italy) (L. 124/2017, art. 1, comma 166) rende nullo ogni patto che impedisce alla struttura di offrire ai clienti prezzi e condizioni migliori di quelli praticati tramite terzi. Puoi quindi proporre su WhatsApp una tariffa diretta, senza la commissione dell'OTA.",
        "**Meno lavoro alla reception.** Parcheggio, colazione, orari e Wi-Fi li gestisce il bot; lo staff si dedica agli ospiti che ha davanti.",
        "**Notte e bassa stagione.** Chi gestisce un B&B da solo non può rispondere alle 2 di notte. Il bot sì.",
      ],
    },

    { type: "h2", id: "cosa-fa", text: "Cosa può fare il chatbot della tua struttura" },
    {
      type: "table",
      caption: "I compiti di hotel e B&B che il chatbot gestisce",
      head: ["Compito", "Cosa fa il chatbot", "Funzione di Wapzora"],
      rows: [
        ["Domande prima della prenotazione", "Camere, prezzi indicativi, servizi, animali, parcheggio, come arrivare", "Knowledge Base"],
        ["Richieste di prenotazione", "Segna date, tipo di camera, adulti, bambini e nome, per la reception", "Take Order"],
        ["Inviare link", "Manda il link del booking engine, del pagamento o del check-in online", "Send Text"],
        ["Disponibilità in tempo reale", "Consulta le date sul gestionale, se ha un'API", "API Request"],
        ["Servizi durante il soggiorno", "Segna richieste di asciugamani, transfer, late check-out o cena", "Take Order, Order alerts on WhatsApp"],
        ["Foto e brochure", "Invia foto delle camere, mappa e regole della casa", "Images & Files"],
        ["Vocali", "Capisce i messaggi vocali in più lingue", "Reply to voice messages"],
        ["Recuperare la prenotazione", "Prepara un messaggio per chi ha chiesto un prezzo e non ha prenotato", "Follow-ups"],
        ["Chiamare lo staff", "Reclami, rimborsi, gruppi, eventi ed emergenze", "Human Intervention"],
      ],
    },

    { type: "h2", id: "prenotazioni", text: "Il chatbot può fare le prenotazioni dell'hotel?" },
    {
      type: "p",
      text: "Può raccogliere richieste di prenotazione, ed è il modo sicuro per cominciare. Il bot chiede date, tipo di camera, numero di adulti e bambini, nome e richieste particolari, ripete tutto e salva la richiesta. La reception controlla la disponibilità sul gestionale o sul channel manager, conferma e invia il link di pagamento. L'ospite riceve subito una risposta e nessuna camera viene promessa senza un controllo.",
    },
    { type: "p", text: "Quando vuoi fare un passo in più:" },
    {
      type: "ul",
      items: [
        "**Inviare il booking engine.** Crea uno strumento **Send Text** con il link del tuo motore di prenotazione, che il bot invia quando l'ospite vuole chiudere.",
        "**Controllare la disponibilità dal vivo.** Se il tuo gestionale o il booking engine ha un'API, crea in **Tools** (strumenti) uno strumento **API Request** che interroga le date richieste, e selezionalo nell'agente.",
      ],
    },

    { type: "h2", id: "regole", text: "Documenti, Alloggiati Web e CIN: le regole italiane che il bot deve conoscere" },
    { type: "h3", text: "Documenti d'identità: mai in chat" },
    {
      type: "p",
      text: "Il 29 aprile 2026 il [Garante privacy](https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/10244195) ha ricordato ad alberghi, B&B e affittacamere che non possono conservare copie dei documenti degli ospiti oltre il tempo strettamente necessario a comunicarne i dati all'autorità di pubblica sicurezza. Nella [nota alle associazioni di categoria](https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/10244289) chiede di identificare gli ospiti senza fare foto con il telefono e senza usare app di messaggistica come WhatsApp. Le copie vanno cancellate appena il sistema rilascia la ricevuta della comunicazione; i dati li conserva per cinque anni il Ministero dell'Interno, non la struttura.",
    },
    {
      type: "p",
      text: "Per questo il bot non chiede mai la foto del documento. Se un ospite la invia comunque, risponde che il documento si mostra all'arrivo o si inserisce nel check-in online, e chiama lo staff, che cancella il file dalla chat.",
    },
    { type: "h3", text: "Alloggiati Web: entro 24 ore, o 6 per i soggiorni brevi" },
    {
      type: "p",
      text: "I dati degli ospiti vanno comunicati alla Questura con Alloggiati Web entro 24 ore dall'arrivo, ed [entro 6 ore per i soggiorni non superiori alle 24 ore](https://www.brocardi.it/testo-unico-pubblica-sicurezza/titolo-iii/capo-ii/art109.html) (art. 109 TULPS). È un compito dello staff, non del bot, che però può chiedere all'ospite l'orario di arrivo per organizzare l'accoglienza.",
    },
    { type: "h3", text: "Self check-in e keybox" },
    {
      type: "p",
      text: "Nel maggio 2025 il TAR del Lazio ha [annullato la circolare del Viminale](https://www.altroconsumo.it/vita-privata-famiglia/viaggi-tempo-libero/news/sentenza-affitti-brevi) del 18 novembre 2024 che imponeva il riconoscimento di persona degli ospiti: l'art. 109 TULPS non lo prevede. Il self check-in è di nuovo possibile, ma alcuni comuni hanno regole proprie sulle keybox. Scrivi nella base di conoscenza come funziona il tuo check-in, così il bot lo spiega senza improvvisare.",
    },
    { type: "h3", text: "CIN negli annunci e all'ingresso" },
    {
      type: "p",
      text: "Strutture ricettive e affitti brevi devono avere il CIN, il codice identificativo nazionale, ed esporlo: senza codice la sanzione va [da 800 a 8.000 euro](https://www.fiscoetasse.com/domande-e-risposte/12574-cin-affitti-brevi-quali-sono-le-sanzioni-per-chi-non-provvede.html), se manca l'esposizione da 500 a 5.000 euro. Mettilo anche nel messaggio di benvenuto e nel profilo WhatsApp Business: per un ospite straniero è un segnale di affidabilità.",
    },

    { type: "h2", id: "mai-da-solo", text: "Cosa il bot non deve mai fare da solo" },
    {
      type: "ul",
      items: [
        "**Confermare una camera** senza che la reception controlli la disponibilità.",
        "**Dire se una persona soggiorna** nella struttura o in quale camera. Può scrivere chiunque.",
        "**Chiedere o raccogliere documenti d'identità.** Si mostrano all'arrivo o si inseriscono nel check-in online.",
        "**Chiedere i dati della carta.** Lo standard PCI DSS [vieta di inviarli in chat senza protezione](https://www.pcisecuritystandards.org/faq/articles/Frequently_Asked_Question/can-unencrypted-pans-be-sent-over-e-mail-instant-messaging-sms-or-chat/): invia un link di pagamento.",
        "**Dare per pagata una caparra** perché è arrivato lo screenshot di un bonifico.",
        "**Promettere rimborsi o eccezioni** alle condizioni di cancellazione.",
        "**Fingersi una persona.** L'[articolo 50 dell'AI Act](https://artificialintelligenceact.eu/article/50/), applicabile dal 2 agosto 2026, chiede che chi parla con un sistema di IA ne sia informato, salvo che sia evidente. Basta una riga nel messaggio di benvenuto.",
      ],
    },

    { type: "h2", id: "come-creare", text: "Come creare gratis un chatbot per il tuo hotel o B&B" },
    {
      type: "p",
      text: "[Wapzora](/) è una piattaforma per creare chatbot con IA su WhatsApp, gratis e senza codice. Si collega al numero che usi già, senza API e senza un numero nuovo. Creare l'agente e collegare il numero richiede circa un minuto.",
    },
    { type: "h3", text: "Passo 1: Prepara le informazioni" },
    {
      type: "ul",
      items: [
        "**Camere:** tipi, posti letto, servizi, foto e prezzi indicativi per stagione.",
        "**Regole:** orari di check-in e check-out, animali, bambini, fumo, feste e cauzione.",
        "**Servizi:** colazione, parcheggio, transfer, Wi-Fi, ristorante, piscina.",
        "**Costi extra:** tassa di soggiorno del comune, pulizie finali, culla.",
        "**Condizioni:** caparra, cancellazione, no-show e metodi di pagamento.",
        "**Come arrivare:** indirizzo, parcheggi, ZTL e mezzi pubblici.",
      ],
    },
    { type: "h3", text: "Passo 2: Crea la base di conoscenza e l'agente" },
    {
      type: "p",
      text: "Apri **Knowledge Base** (base di conoscenza), crea una base e carica i documenti in Word, PDF o testo. In **Images & Files** aggiungi le foto delle camere e la mappa. Poi apri **Chat Agents** (agenti di chat), crea un agente, collegagli la base e incolla un prompt come questo:",
    },
    {
      type: "templates",
      items: [
        {
          label: "Prompt di sistema per hotel o B&B",
          text: "Sei l'assistente WhatsApp di [nome della struttura], [hotel/B&B/agriturismo] a [località]. Rispondi nella lingua dell'ospite, con cortesia e messaggi brevi; con gli ospiti italiani dai del Lei. Nel primo messaggio di' che sei l'assistente virtuale della struttura. Informa su camere, servizi, orari, regole, tassa di soggiorno, parcheggio e come arrivare, solo con la base di conoscenza. Quando un ospite vuole prenotare, raccogli la richiesta e di' che la reception conferma la disponibilità e invia il link di pagamento. Non confermare mai camere, prezzi definitivi o rimborsi. Non chiedere documenti d'identità né dati della carta: se un ospite invia un documento, spiega che va mostrato all'arrivo o inserito nel check-in online, e chiama una persona. Non dire mai se una persona soggiorna da noi. Se l'ospite si lamenta, chiede un rimborso, segnala un problema di salute o sicurezza o vuole più di [numero] camere, chiama una persona.",
        },
      ],
    },
    { type: "h3", text: "Passo 3: Attiva le richieste di prenotazione e di servizio" },
    {
      type: "p",
      text: "Nell'agente apri **Take Order** (raccolta ordini), che serve anche per le richieste di prenotazione. Scrivi le **Order instructions** (istruzioni), attiva **Enable order taking** e in **Order alerts on WhatsApp** metti il numero della reception, che riceverà ogni richiesta.",
    },
    {
      type: "templates",
      items: [
        {
          label: "Istruzioni per le richieste di prenotazione",
          text: "Raccogli richieste di prenotazione e di servizio. Per una prenotazione chiedi: date di arrivo e di partenza, tipo di camera, numero di adulti e bambini con l'età dei bambini, nome e cognome, orario di arrivo previsto e richieste particolari (culla, animale, piano basso). Per un servizio chiedi il numero di camera e cosa serve. Ripeti il riepilogo e chiedi all'ospite di rispondere SÌ prima di salvare. Di' che la reception conferma entro [tempo]. Non chiedere documenti né dati della carta.",
        },
      ],
    },
    {
      type: "p",
      text: "Ogni richiesta arriva in **Orders** (ordini). Cambia lo stato (New, Confirmed, Processing, Completed) mentre lo staff la gestisce, usa le note interne ed esporta in CSV quando ti serve. Crea anche uno strumento **Send Text** con il link del check-in online del tuo gestionale, da inviare agli ospiti con prenotazione confermata.",
    },
    { type: "h3", text: "Passo 4: Decidi quando entra una persona" },
    {
      type: "p",
      text: "In **Human Intervention** (intervento umano) descrivi quando chiamare qualcuno: “L'ospite si lamenta, chiede un rimborso, segnala un problema di salute o sicurezza, invia la foto di un documento, chiede di un altro ospite o vuole prenotare più di 5 camere o un evento”. Inserisci il numero del responsabile di turno e, se preferisci che sia lo staff a chiudere la conversazione, attiva **Turn the AI off for that customer after calling a person**.",
    },
    { type: "h3", text: "Passo 5: Collega il numero e fai le prove" },
    {
      type: "p",
      text: "In **Phone Numbers** aggiungi il numero e inquadra il codice QR da **Dispositivi collegati** nel WhatsApp della reception. Provalo come un ospite vero: “do you have parking?”, “posso arrivare alle 23?”, “ist der Hund erlaubt?”, “quanto costa la tassa di soggiorno per due bambini?”.",
    },
    {
      type: "note",
      title: "Il telefono della reception va usato",
      text: "Wapzora risponde anche con il telefono spento, ma WhatsApp [disconnette i dispositivi collegati](https://faq.whatsapp.com/647349420360876) se il telefono principale resta inutilizzato per più di 14 giorni. Nelle strutture stagionali, apri WhatsApp su quel telefono almeno una volta a settimana anche a struttura chiusa.",
    },

    { type: "h2", id: "messaggi", text: "Messaggi WhatsApp per gli ospiti: benvenuto, prenotazione e check-in" },
    {
      type: "p",
      text: "Copiali come risposte rapide di WhatsApp Business o usali per insegnare il tono al chatbot. Cambia quello che è tra [parentesi quadre].",
    },
    {
      type: "templates",
      items: [
        {
          label: "Messaggio di benvenuto",
          text: "Buongiorno e grazie per aver scritto a [struttura]! Sono l'assistente virtuale e rispondo anche in English, Deutsch e Français. Per quali date e quante persone sta cercando? CIN: [codice]",
        },
        {
          label: "Richiesta di prenotazione ricevuta",
          text: "Grazie, [nome]! Ho registrato la richiesta: [camera], dal [data] al [data], [adulti] adulti e [bambini] bambini. La reception controlla la disponibilità e Le scrive entro [tempo] con la conferma e il link di pagamento.",
        },
        {
          label: "Tariffa diretta",
          text: "Prenotando direttamente con noi su WhatsApp o sul nostro sito ha [vantaggio: colazione inclusa, parcheggio gratuito, check-out posticipato]. Vuole che Le prepariamo la proposta?",
        },
        {
          label: "Prima dell'arrivo",
          text: "Gentile [nome], La aspettiamo il [data]! Il check-in è dalle [ora] alle [ora]. Per velocizzare l'arrivo può compilare qui il check-in online: [link]. Non serve inviare documenti su WhatsApp.",
        },
        {
          label: "All'arrivo",
          text: "Benvenuto a [struttura], [nome]! Wi-Fi: [rete] / [password]. Colazione dalle [ora] alle [ora]. Per qualsiasi cosa scriva qui, a qualunque ora.",
        },
        {
          label: "Documento inviato in chat",
          text: "Grazie, [nome]. Per proteggere i Suoi dati non trattiamo documenti su WhatsApp: lo mostri pure all'arrivo o lo inserisca nel check-in online [link]. Il nostro staff cancella il file che ci ha inviato.",
        },
        {
          label: "Fuori orario",
          text: "Grazie per il messaggio! La reception è aperta dalle [ora] alle [ora], ma io rispondo subito alle domande su camere, servizi e come arrivare. Per un'urgenza durante il soggiorno chiami il [numero].",
        },
        {
          label: "Dopo la partenza",
          text: "Grazie per aver soggiornato da noi, [nome]! Se si è trovato bene, una recensione ci aiuta molto: [link]. La aspettiamo di nuovo.",
        },
      ],
    },

    { type: "h2", id: "benvenuto-bb", text: "Messaggio di benvenuto per B&B e casa vacanze: 6 esempi" },
    {
      type: "p",
      text: "Chi arriva in un B&B spesso non trova una reception. Il messaggio di benvenuto fa quel lavoro: come si entra, dove si parcheggia, chi chiamare. Tutto il resto può aspettare il giorno dopo.",
    },
    {
      type: "templates",
      items: [
        {
          label: "Conferma della prenotazione",
          text: "Gentile [nome], la Sua prenotazione è confermata: [camera], dal [data] al [data], [numero] ospiti. Totale [importo] euro, tassa di soggiorno [inclusa/esclusa]. A che ora pensa di arrivare?",
        },
        {
          label: "Benvenuto in B&B",
          text: "Benvenuti da [struttura]! La camera è [nome o numero], al piano [piano]. Wi-Fi: [rete], password [password]. La colazione è dalle [ora] alle [ora]. Io sono [nome]: per qualsiasi cosa mi scriva qui.",
        },
        {
          label: "Casa vacanze",
          text: "Ciao [nome], la casa è pronta! Indirizzo: [indirizzo]. Per il parcheggio: [indicazioni]. Ci vediamo alle [ora] per le chiavi e i documenti. Se fai tardi, basta un messaggio.",
        },
        {
          label: "Arrivo in tarda serata",
          text: "Gentile [nome], La aspettiamo anche se arriva tardi. Mi scriva quando esce dall'aeroporto: ci vogliono circa [minuti] minuti. Il mio numero è [numero].",
        },
        {
          label: "Guida della zona",
          text: "Buongiorno [nome]! Vicino a voi: il forno [nome] apre alle [ora], la farmacia è in [via], e per cena consiglio [ristorante]. Preferite mare, musei o una passeggiata?",
        },
        {
          label: "Giorno della partenza",
          text: "Buongiorno [nome], il check-out è entro le [ora]. Lasci le chiavi [luogo]. Se vuole tenere i bagagli da noi fino a sera, nessun problema. Buon viaggio!",
        },
      ],
    },
    {
      type: "p",
      text: "Manda codici e password solo nella chat privata dell'ospite e tienili fuori dalla base di conoscenza del chatbot. Per gli ospiti stranieri, il chatbot risponde nella loro lingua.",
    },

    { type: "h2", id: "follow-up", text: "Follow-up: recupera chi ha chiesto un preventivo" },
    {
      type: "p",
      text: "Molti chiedono il prezzo, confrontano e spariscono. In **Follow-ups**, Wapzora legge le conversazioni recenti e prepara un messaggio breve e personale per chi rientra nelle tue regole. Tu controlli ogni bozza prima dell'invio. Scrivi solo a chi ti ha contattato per primo e fermati appena te lo chiedono.",
    },
    {
      type: "templates",
      items: [
        {
          label: "Regola di follow-up per hotel e B&B",
          text: "Fai follow-up, dopo 24 ore, con chi ha chiesto disponibilità o prezzo ma non ha inviato una richiesta di prenotazione. Cita le date e la camera richieste e ricorda il vantaggio della prenotazione diretta. Al massimo due frasi. Non scrivere a chi ha già prenotato, si è lamentato o ha detto di aver scelto un'altra struttura.",
        },
      ],
    },

    { type: "h2", id: "opzioni", text: "WhatsApp Business, piattaforme o chatbot: cosa conviene a una struttura" },
    {
      type: "table",
      caption: "Come gestire il WhatsApp di hotel, B&B e case vacanza",
      head: ["Opzione", "Costo", "Avvio", "Adatta a", "Attenzione"],
      rows: [
        ["Risposte rapide di WhatsApp Business", "Gratis", "Minuti", "B&B con pochi messaggi al giorno", "Testo fisso, in una lingua"],
        [
          "Messaggistica del gestionale o di una piattaforma per hotel",
          "Canone mensile",
          "Giorni",
          "Hotel che usano già un PMS con modulo ospiti",
          "Spesso passa dall'API ufficiale, con le tariffe di Meta",
        ],
        [
          "Meta Business Agent",
          "Secondo le condizioni di Meta",
          "Minuti, se l'account è abilitato",
          "Domande frequenti dal profilo e dal catalogo",
          "Attivarlo scollega i dispositivi collegati",
        ],
        [
          "Piattaforma con l'API ufficiale",
          "Canone del fornitore più le tariffe di Meta",
          "Giorni o settimane",
          "Catene e gruppi con più strutture",
          "Dal 1° ottobre 2026 Meta fa pagare anche i messaggi di servizio",
        ],
        [
          "Wapzora",
          "Gratis",
          "Circa un minuto",
          "Hotel indipendenti, B&B, agriturismi e case vacanza",
          "Non è l'API ufficiale: risponde a chi scrive, non fa invii di massa",
        ],
      ],
    },
    {
      type: "p",
      text: "Il costo dei messaggi di servizio [riguarda la piattaforma ufficiale](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing), oltre i 1.000 gratuiti al mese, non l'app gratuita. E se pensi di attivare l'agente IA di Meta, ricorda che [scollega i dispositivi collegati](https://faq.whatsapp.com/291930066973116): non può convivere con WhatsApp Web o con Wapzora sullo stesso numero.",
    },
    {
      type: "p",
      text: "Hai anche un ristorante aperto al pubblico? La [guida per ristoranti e pizzerie](/blog/chatbot-whatsapp-per-ristoranti) spiega come prendere ordini su WhatsApp e gestire gli allergeni.",
    },

    { type: "h2", id: "controlli", text: "Cosa controllare ogni mese" },
    {
      type: "ul",
      items: [
        "**Richieste di prenotazione:** quante arrivano in **Orders** e quante la reception ha confermato.",
        "**Prenotazioni dirette:** confrontale con quelle arrivate dalle OTA, mese per mese.",
        "**Lingue:** leggi qualche chat in lingua straniera in **Conversations** e correggi le informazioni che il bot ha frainteso.",
        "**Prezzi e regole aggiornati:** a ogni cambio di stagione, di tassa di soggiorno o di condizioni di cancellazione, aggiorna la base.",
      ],
    },
  ],
  faqs: [
    {
      question: "Qual è il miglior chatbot per hotel?",
      answer:
        "Per WhatsApp, il migliore è quello che conosce camere, orari e regole della struttura, risponde nella lingua dell'ospite e chiama la reception quando serve. Wapzora è una piattaforma per creare chatbot con IA su WhatsApp, gratis e senza codice, che risponde e raccoglie richieste di prenotazione sul numero che usi già. Le catene che devono integrare il gestionale spesso usano una piattaforma sull'API ufficiale.",
    },
    {
      question: "Esiste un chatbot gratis per B&B e case vacanza?",
      answer:
        "Sì. Wapzora è completamente gratis: carichi le informazioni, crei l'agente e colleghi il numero in circa un minuto. Anche le risposte rapide di WhatsApp Business sono gratis, ma inviano solo testo fisso.",
    },
    {
      question: "Il chatbot può prendere le prenotazioni?",
      answer:
        "Raccoglie richieste con date, camera, ospiti e nome, e la reception conferma la disponibilità e invia il pagamento. Può anche inviare il link del tuo booking engine con uno strumento **Send Text**, o controllare la disponibilità dal vivo se colleghi l'API del gestionale con uno strumento **API Request**.",
    },
    {
      question: "Risponde agli ospiti stranieri nella loro lingua?",
      answer:
        "Sì. Wapzora risponde nella lingua in cui scrive l'ospite: chi scrive in tedesco riceve la risposta in tedesco. Se nelle istruzioni scrivi “rispondi sempre in italiano”, userà solo l'italiano.",
    },
    {
      question: "Posso chiedere la foto del documento su WhatsApp per il check-in online?",
      answer:
        "Meglio di no. Ad aprile 2026 il Garante privacy ha chiesto alle strutture di identificare gli ospiti senza fotografare i documenti con il telefono e senza app di messaggistica, e di cancellare subito le copie dopo la comunicazione ad Alloggiati Web. Usa il check-in online del gestionale o il riconoscimento all'arrivo.",
    },
    {
      question: "L'ospite può pagare la prenotazione in chat?",
      answer:
        "Invia un link di pagamento e non chiedere mai il numero della carta in chat. Lo staff controlla l'incasso prima di garantire la camera, perché lo screenshot di un bonifico si può falsificare.",
    },
    {
      question: "Posso offrire su WhatsApp un prezzo più basso di Booking.com?",
      answer:
        "In Italia sì: dal 29 agosto 2017 la legge annuale sulla concorrenza rende nulli i patti che vietano a una struttura di offrire prezzi e condizioni migliori sui propri canali. Molte strutture usano WhatsApp proprio per proporre una tariffa diretta con un vantaggio in più, come la colazione inclusa.",
    },
    {
      question: "Cosa scrivere nel messaggio di benvenuto di un B&B?",
      answer:
        "Camera, Wi-Fi, orario della colazione e un contatto. Per esempio: “Benvenuti da [struttura]! La camera è [numero]. Wi-Fi: [rete], password [password]. Colazione dalle [ora]. Per qualsiasi cosa mi scriva qui.” I consigli sulla zona possono aspettare il giorno dopo.",
    },
  ],
  sources: [
    {
      title: "I flussi turistici, anno 2024",
      publisher: "Istat",
      url: "https://www.istat.it/comunicato-stampa/i-flussi-turistici-anno-2024/",
    },
    {
      title: "Flussi turistici, IV trimestre 2025",
      publisher: "Istat",
      url: "https://www.istat.it/comunicato-stampa/flussi-turistici-iv-trimestre-2025/",
    },
    {
      title: "Hotel price parity clauses in Italy",
      publisher: "Osborne Clarke",
      url: "https://www.osborneclarke.com/insights/hotel-price-parity-clauses-in-italy",
    },
    {
      title: "Garante privacy ad albergatori: no alla conservazione di copia dei documenti degli ospiti (comunicato del 29 aprile 2026)",
      publisher: "Garante per la protezione dei dati personali",
      url: "https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/10244195",
    },
    {
      title: "Nota di chiarimento in materia di trattamento dei documenti di identità degli ospiti di esercizi alberghieri o di altre strutture ricettive",
      publisher: "Garante per la protezione dei dati personali",
      url: "https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/10244289",
    },
    {
      title: "Art. 109 Testo unico delle leggi di pubblica sicurezza",
      publisher: "Brocardi.it",
      url: "https://www.brocardi.it/testo-unico-pubblica-sicurezza/titolo-iii/capo-ii/art109.html",
    },
    {
      title: "Affitti brevi: il Tar annulla l'obbligo di riconoscimento de visu e riapre al self check-in",
      publisher: "Altroconsumo",
      url: "https://www.altroconsumo.it/vita-privata-famiglia/viaggi-tempo-libero/news/sentenza-affitti-brevi",
    },
    {
      title: "CIN affitti brevi e sanzioni: quando scattano?",
      publisher: "FiscoeTasse",
      url: "https://www.fiscoetasse.com/domande-e-risposte/12574-cin-affitti-brevi-quali-sono-le-sanzioni-per-chi-non-provvede.html",
    },
    {
      title: "Can unencrypted PANs be sent over e-mail, instant messaging, SMS or chat?",
      publisher: "PCI Security Standards Council",
      url: "https://www.pcisecuritystandards.org/faq/articles/Frequently_Asked_Question/can-unencrypted-pans-be-sent-over-e-mail-instant-messaging-sms-or-chat/",
    },
    {
      title: "Article 50: Transparency obligations for providers and deployers of certain AI systems",
      publisher: "EU Artificial Intelligence Act",
      url: "https://artificialintelligenceact.eu/article/50/",
    },
    {
      title: "Pricing on the WhatsApp Business Platform",
      publisher: "Meta for Developers",
      url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing",
    },
    {
      title: "About using Meta Business Agent to chat with customers",
      publisher: "WhatsApp Help Center",
      url: "https://faq.whatsapp.com/291930066973116",
    },
    {
      title: "About linked devices on the WhatsApp Business app",
      publisher: "WhatsApp Help Center",
      url: "https://faq.whatsapp.com/647349420360876",
    },
  ],
  related: ["chatbot-whatsapp-per-ristoranti", "chatbot-whatsapp-per-amministratori-di-condominio", "chatbot-whatsapp-per-commercialisti"],
};
