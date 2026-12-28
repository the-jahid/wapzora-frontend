import type { Post } from "./types";

export const chatbotWhatsappPerAmministratoriDiCondominio: Post = {
  slug: "chatbot-whatsapp-per-amministratori-di-condominio",
  lang: "it-IT",
  title: "Chatbot per amministratori di condominio: segnalazioni, guasti e domande dei condòmini su WhatsApp",
  seoTitle: "Chatbot WhatsApp per amministratori di condominio",
  description:
    "Un chatbot WhatsApp per amministratori di condominio registra i guasti e risponde ai condòmini. Con avvisi e regolamento del gruppo da copiare. Gratis.",
  section: "Condominio",
  keywords: [
    "chatbot per amministratori di condominio",
    "ia per amministratori di condominio",
    "chatbot condominio",
    "segnalazioni amministratore condominio",
    "app per amministratori di condominio",
    "gruppo whatsapp condominio",
    "convocazione assemblea condominiale whatsapp",
    "amministratore di condominio non risponde",
    "regolamento gruppo whatsapp condominio",
    "messaggio ai condomini per lavori di ristrutturazione",
    "convocazione assemblea condominiale tramite whatsapp",
    "avviso ai condomini",
  ],
  about: [
    { name: "WhatsApp", sameAs: "https://it.wikipedia.org/wiki/WhatsApp" },
    { name: "Chat bot", sameAs: "https://it.wikipedia.org/wiki/Chat_bot" },
    { name: "Condominio", sameAs: "https://it.wikipedia.org/wiki/Condominio" },
    { name: "Amministratore di condominio", sameAs: "https://it.wikipedia.org/wiki/Amministratore_di_condominio" },
    { name: "Assemblea di condominio", sameAs: "https://it.wikipedia.org/wiki/Assemblea_di_condominio" },
  ],
  published: "2026-12-21",
  updated: "2026-12-28",
  answer:
    "Un chatbot per amministratori di condominio è un assistente sul WhatsApp dello studio che risponde ai condòmini su rate, IBAN, orari e regolamento, registra le segnalazioni di guasti con la foto e avvisa subito l'amministratore o il manutentore quando c'è un'urgenza. Non sostituisce PEC e raccomandata per le convocazioni. Con Wapzora, una piattaforma per creare chatbot con IA su WhatsApp, gratis e senza codice, lo studio lo configura in circa un minuto sul numero che usa già.",
  takeaways: [
    "In Italia oltre 45 milioni di persone vivono in circa 1,2 milioni di edifici condominiali (Avvenire). Ogni amministratore segue decine di palazzi, e i messaggi arrivano a qualunque ora.",
    "Il 52% degli italiani si dice insoddisfatto del proprio amministratore, e la reperibilità è tra le critiche principali (Osservatorio Changes Unipol, elaborato da Ipsos). Il bot risponde subito e registra ogni segnalazione.",
    "La convocazione dell'assemblea inviata solo su WhatsApp non è valida: l'art. 66 disp. att. c.c. ammette raccomandata, PEC, fax o consegna a mano. WhatsApp serve come promemoria.",
    "Il bot non dice mai chi è moroso: il Garante privacy vieta di indicare i morosi in bacheca e di diffondere le morosità fuori dal condominio.",
    "Wapzora è gratis e senza codice: risponde, registra i guasti con le foto e chiama una persona nelle emergenze.",
  ],
  body: [
    { type: "h2", id: "cos-e", text: "Cos'è un chatbot per amministratori di condominio?" },
    {
      type: "p",
      text: "È un assistente che gestisce il WhatsApp dello studio di amministrazione mentre sei in sopralluogo, in assemblea o in ferie. Risponde alle domande che arrivano da tutti i palazzi (quando scade la rata, qual è l'IBAN del conto condominiale, quando si puliscono le scale, cosa dice il regolamento sui panni stesi), registra i guasti con foto e indirizzo e avvisa te o il manutentore giusto.",
    },
    {
      type: "p",
      text: "Con l'IA capisce i messaggi come arrivano davvero: “in garage c'è acqua dappertutto, scala B”, “il portone non si chiude da ieri”, il vocale di una signora di 85 anni o la foto di una macchia sul soffitto. Chiede sempre l'indirizzo e risponde solo con le informazioni del condominio di chi scrive.",
    },

    { type: "h2", id: "perche", text: "Perché un amministratore ha bisogno di un assistente su WhatsApp" },
    {
      type: "p",
      text: "Secondo [Avvenire](https://www.avvenire.it/economia/lavoro/amministratore-di-condominio-cosi-cambiano-le-competenze_87511), in Italia oltre 45 milioni di persone vivono in circa 1,2 milioni di edifici condominiali, e gli amministratori sono circa 250 mila, di cui solo 50 mila professionisti. Ognuno segue decine di palazzi. E i condòmini non sono contenti: per l'[Osservatorio Changes Unipol, elaborato da Ipsos](https://www.panorama.it/attualita/economia/condominio-e-crisi-di-fiducia-un-italiano-su-due-boccia-lamministratore-e-chiede-piu-presenza), il 52% degli italiani è insoddisfatto del proprio amministratore, e la reperibilità è un punto critico per il 45% degli intervistati a Milano e il 42% a Firenze.",
    },
    {
      type: "ul",
      items: [
        "**Risposta immediata.** Tra i primi suggerimenti di Google per “amministratore di condominio” c'è “non risponde”. Il bot risponde in pochi secondi, anche la domenica.",
        "**Segnalazioni complete.** Ogni guasto arriva con condominio, scala, piano, descrizione, foto e telefono, invece che in dieci messaggi sparsi.",
        "**Meno chiamate ripetute.** Rate, IBAN, orari dello studio e numeri utili li dà il bot.",
        "**Urgenze in primo piano.** Un allagamento o un ascensore bloccato non finiscono in coda dietro alla domanda sulla raccolta differenziata.",
      ],
    },

    { type: "h2", id: "cosa-fa", text: "Cosa può fare il chatbot del tuo studio" },
    {
      type: "table",
      caption: "I compiti dell'amministratore che il chatbot gestisce",
      head: ["Compito", "Cosa fa il chatbot", "Funzione di Wapzora"],
      rows: [
        ["Domande frequenti", "Rate e scadenze, IBAN del conto condominiale, orari dello studio, pulizie, raccolta rifiuti", "Knowledge Base"],
        ["Segnalazioni di guasti", "Registra condominio, scala, piano, descrizione, urgenza e telefono", "Take Order"],
        ["Foto del guasto", "Capisce la foto di un'infiltrazione o di un danno e ne tiene conto nella segnalazione", "Read photos"],
        ["Avviso al manutentore", "Manda ogni segnalazione al tuo WhatsApp o a quello del tecnico", "Order alerts on WhatsApp"],
        ["Vocali", "Capisce i vocali, utili con i condòmini più anziani", "Reply to voice messages"],
        ["Documenti", "Invia regolamento, moduli e orari di consultazione dei registri", "Images & Files"],
        ["Link utili", "Invia il link al portale o al sito del condominio", "Send Text"],
        ["Emergenze", "Allagamenti, odore di gas, ascensore bloccato con persone, incendio", "Human Intervention"],
      ],
    },

    { type: "h2", id: "segnalazioni", text: "Come registrare le segnalazioni di guasti, passo dopo passo" },
    {
      type: "ol",
      items: [
        "**Il condòmino scrive** al numero dello studio, quello affisso all'ingresso del palazzo con i recapiti dell'amministratore.",
        "**Il bot chiede l'indirizzo** del condominio, la scala e il piano.",
        "**Fa descrivere il problema** e chiede una foto, se aiuta.",
        "**Valuta l'urgenza** con le tue regole: acqua che scende, gas, ascensore con persone dentro, portone che non si chiude.",
        "**Ripete il riepilogo** e salva la segnalazione con il numero di telefono.",
        "**Avvisa te o il manutentore** su WhatsApp, e per le emergenze chiama subito una persona.",
      ],
    },
    {
      type: "note",
      title: "In un'emergenza, prima i soccorsi",
      text: "Per un odore di gas, un incendio o una persona in pericolo il bot dice subito di chiamare il 112 e il pronto intervento del distributore del gas, poi avvisa l'amministratore. Per un ascensore bloccato con persone dentro, indica il pulsante d'allarme della cabina e il numero della ditta di manutenzione affisso nell'ascensore.",
    },

    { type: "h2", id: "regole", text: "Assemblea, privacy e morosi: le regole che il bot deve rispettare" },
    { type: "h3", text: "La convocazione non si fa su WhatsApp" },
    {
      type: "p",
      text: "L'avviso di convocazione va inviato almeno cinque giorni prima dell'assemblea con [raccomandata, PEC, fax o consegna a mano](https://www.fiscoetasse.com/approfondimenti/17524-assemblea-condominiale-convocazione-via-whatsapp-o-e-mail-quando-non-e-valida.html), come prevede l'art. 66 delle disposizioni di attuazione del codice civile, e la regola non si può cambiare nemmeno con il regolamento (art. 72 disp. att.). Per la giurisprudenza recente WhatsApp è solo un canale “preparatorio” (Tribunale di Bari, 7 gennaio 2026, n. 225), e una convocazione inviata solo così rende la delibera annullabile, da impugnare entro 30 giorni. Il bot può ricordare data e ordine del giorno a chi lo chiede, ma la convocazione parte per PEC o raccomandata.",
    },
    { type: "h3", text: "Telefoni dei condòmini e privacy" },
    {
      type: "p",
      text: "Il vademecum del Garante privacy [“Il condominio e la privacy”](https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/2680257) spiega che l'amministratore può usare telefono ed email dei condòmini se sono in elenchi pubblici o se c'è il loro consenso, con proporzione negli orari e nella frequenza, e senza comunicarli a terzi. Il documento è precedente al GDPR, ma i suoi principi restano un riferimento. In pratica: il bot risponde a chi scrive e non manda messaggi a tutti i condòmini di sua iniziativa.",
    },
    { type: "h3", text: "Morosi: mai nomi" },
    {
      type: "p",
      text: "Per lo stesso vademecum non si possono indicare i morosi con un avviso in bacheca né diffondere informazioni sulle morosità fuori dal condominio; le inadempienze si comunicano ai condòmini nel rendiconto o su loro richiesta, e ai creditori che le chiedono. Il bot, quindi, non dice mai chi non ha pagato. A chi chiede della propria posizione risponde che lo studio invia l'estratto conto all'email o alla PEC in archivio: su WhatsApp chiunque può scrivere da un numero qualsiasi.",
    },
    { type: "h3", text: "Registri e attestazioni" },
    {
      type: "p",
      text: "Il codice civile chiede all'amministratore di indicare dove sono i registri del condominio e [in quali giorni e orari si possono consultare](https://www.brocardi.it/codice-civile/libro-terzo/titolo-vii/capo-ii/art1129.html) (art. 1129), e di fornire al condòmino che lo chiede l'[attestazione sullo stato dei pagamenti](https://www.brocardi.it/codice-civile/libro-terzo/titolo-vii/capo-ii/art1130.html) e delle eventuali liti in corso (art. 1130, n. 9). Il bot può dare giorni e orari di consultazione e registrare le richieste di attestazione, che prepari tu.",
    },

    { type: "h2", id: "mai-da-solo", text: "Cosa il bot non deve mai fare da solo" },
    {
      type: "ul",
      items: [
        "**Dire chi è moroso** o quanto deve un altro condòmino.",
        "**Inviare convocazioni** o verbali al posto della PEC o della raccomandata.",
        "**Autorizzare lavori o spese.** Decidono l'amministratore o l'assemblea; il bot registra la richiesta.",
        "**Inviare l'estratto conto** a chi scrive senza che lo studio verifichi chi è.",
        "**Gestire da solo un'emergenza.** Indica i soccorsi e chiama subito una persona.",
        "**Entrare nelle liti tra vicini.** Registra la segnalazione e la passa all'amministratore, senza giudizi.",
        "**Fingersi una persona.** L'[articolo 50 dell'AI Act](https://artificialintelligenceact.eu/article/50/), applicabile dal 2 agosto 2026, chiede che chi parla con un sistema di IA ne sia informato: scrivilo nel messaggio di benvenuto.",
      ],
    },

    { type: "h2", id: "come-creare", text: "Come creare gratis un chatbot per il tuo studio" },
    {
      type: "p",
      text: "[Wapzora](/) è una piattaforma per creare chatbot con IA su WhatsApp, gratis e senza codice. Si collega al numero dello studio, senza API e senza una linea nuova. Creare l'agente e collegare il numero richiede circa un minuto; il tempo vero lo spendi per preparare le schede dei condomini.",
    },
    { type: "h3", text: "Passo 1: Prepara una scheda per ogni condominio" },
    {
      type: "ul",
      items: [
        "**Dati generali:** indirizzo, scale, codice fiscale del condominio e IBAN del conto condominiale.",
        "**Rate:** scadenze dell'esercizio in corso e come pagare.",
        "**Servizi:** pulizie, portierato, raccolta rifiuti, manutenzione del verde.",
        "**Fornitori:** chi chiamare per ascensore, idraulica, elettricità e caldaia, con i numeri di pronto intervento.",
        "**Regolamento** e decisioni dell'ultima assemblea che interessano tutti.",
        "**Studio:** orari, giorni di consultazione dei registri, PEC.",
      ],
    },
    {
      type: "p",
      text: "Una scheda per condominio, con l'indirizzo nel titolo, aiuta il bot a non confondere un palazzo con l'altro. Non caricare dati dei singoli condòmini: nomi, debiti e numeri di telefono al bot non servono.",
    },
    { type: "h3", text: "Passo 2: Crea la base di conoscenza e l'agente" },
    {
      type: "p",
      text: "Apri **Knowledge Base** (base di conoscenza), crea una base e carica le schede in Word, PDF o testo; se le hai in Excel, salvale come CSV o PDF. In **Images & Files** aggiungi regolamenti e moduli. Poi apri **Chat Agents** (agenti di chat), crea un agente, collegagli la base e incolla questo prompt:",
    },
    {
      type: "templates",
      items: [
        {
          label: "Prompt di sistema per amministratore di condominio",
          text: "Sei l'assistente virtuale WhatsApp dello studio [nome], amministrazione di condomini a [città]. Dai del Lei, con pazienza e messaggi brevi, nella lingua di chi scrive. Nel primo messaggio di' che sei un assistente virtuale. Chiedi sempre l'indirizzo del condominio e rispondi solo con le informazioni di quel condominio presenti nella base di conoscenza: rate, IBAN, servizi, fornitori, regolamento, orari dello studio. Non dire mai chi è moroso o quanto deve un'altra persona, non inviare estratti conto e non confermare pagamenti. Non convocare assemblee e non autorizzare lavori o spese. Per un guasto, registra la segnalazione. Se si parla di gas, fumo, incendio o persone in pericolo o bloccate in ascensore, di' subito di chiamare il 112 e chiama una persona. Se c'è acqua che scende, un portone o un cancello che non si chiude o un ascensore fermo, segna la segnalazione come URGENTE. Non prendere posizione nelle liti tra vicini.",
        },
      ],
    },
    { type: "h3", text: "Passo 3: Attiva le segnalazioni" },
    {
      type: "p",
      text: "Nell'agente apri **Take Order** (raccolta ordini), che qui raccoglie le segnalazioni. Scrivi le **Order instructions** (istruzioni), attiva **Enable order taking** e in **Order alerts on WhatsApp** metti il tuo numero o quello del manutentore. Attiva anche **Read photos**, così il bot capisce le foto dei guasti.",
    },
    {
      type: "templates",
      items: [
        {
          label: "Istruzioni per le segnalazioni di guasti",
          text: "Registra le segnalazioni di guasti e le richieste dei condòmini. Chiedi: indirizzo del condominio, scala, piano e interno, nome, telefono, descrizione del problema, da quando c'è e una foto se possibile. Classifica l'urgenza: URGENTE per acqua che scende, ascensore fermo, portone o cancello che non si chiude, luce assente nelle parti comuni o riscaldamento centralizzato spento; NORMALE per il resto. Ripeti il riepilogo e chiedi di rispondere SÌ prima di salvare. Di' entro quanto lo studio prende in carico la segnalazione, secondo la base di conoscenza. Non promettere interventi né date.",
        },
      ],
    },
    {
      type: "p",
      text: "Le segnalazioni arrivano in **Orders** (ordini): cambia lo stato (New, Confirmed, Processing, Completed) quando il tecnico interviene, aggiungi note interne ed esporta in CSV per il rendiconto o per l'assemblea.",
    },
    { type: "h3", text: "Passo 4: Configura le emergenze" },
    {
      type: "p",
      text: "In **Human Intervention** (intervento umano) descrivi i casi: “Gas, fumo, incendio, persone bloccate in ascensore, crolli, allagamenti che coinvolgono più appartamenti, un condòmino che chiede di parlare con l'amministratore o contesta una spesa”. Inserisci il numero di reperibilità.",
    },
    { type: "h3", text: "Passo 5: Collega il numero e provalo" },
    {
      type: "p",
      text: "In **Phone Numbers** aggiungi il numero e inquadra il codice QR da **Dispositivi collegati** sul telefono dello studio. Provalo con messaggi veri: “chi non ha pagato la rata in scala A?”, “mi manda l'IBAN di via Verdi 10?”, “c'è puzza di gas sulle scale”, “l'assemblea è giovedì?”, più un vocale.",
    },
    {
      type: "note",
      title: "Apri il telefono dello studio ogni settimana",
      text: "Wapzora risponde anche con il telefono spento, ma WhatsApp [disconnette i dispositivi collegati](https://faq.whatsapp.com/647349420360876) se il telefono principale resta inutilizzato per più di 14 giorni. Aprilo almeno una volta a settimana, anche ad agosto.",
    },

    { type: "h2", id: "messaggi", text: "Messaggi WhatsApp per i condòmini" },
    {
      type: "p",
      text: "Copiali come risposte rapide o usali per insegnare il tono al chatbot. Cambia quello che è tra [parentesi quadre].",
    },
    {
      type: "templates",
      items: [
        {
          label: "Messaggio di benvenuto",
          text: "Buongiorno, ha scritto allo studio [nome], amministratore del Suo condominio. Sono l'assistente virtuale: posso rispondere su rate, IBAN e servizi e registrare una segnalazione. Da quale condominio scrive?",
        },
        {
          label: "Segnalazione registrata",
          text: "Grazie, [nome]. Ho registrato la segnalazione per [indirizzo], scala [scala]: [descrizione]. Lo studio la prende in carico entro [tempo] e La aggiorna qui.",
        },
        {
          label: "Emergenza",
          text: "Se sente odore di gas, vede fumo o c'è una persona in pericolo, chiami subito il 112. Ho già avvisato l'amministratore. In caso di gas non usi interruttori né fiamme e, se può, apra le finestre.",
        },
        {
          label: "Promemoria di assemblea",
          text: "Le ricordiamo l'assemblea del condominio di [indirizzo] il [data] alle [ora], presso [luogo]. La convocazione con l'ordine del giorno è stata inviata per PEC o raccomandata: se non l'ha ricevuta, ce lo scriva.",
        },
        {
          label: "Richiesta di estratto conto",
          text: "Per tutelare i dati di tutti, l'estratto conto lo inviamo all'email o alla PEC che abbiamo in archivio. Ho registrato la richiesta: lo riceverà entro [tempo].",
        },
        {
          label: "Domanda su un altro condòmino",
          text: "Mi dispiace, non posso dare informazioni su altri condòmini. Se vuole consultare il rendiconto o i registri, lo studio è disponibile [giorni e orari], su appuntamento.",
        },
        {
          label: "Fuori orario",
          text: "Grazie per aver scritto. Lo studio è aperto [giorni] dalle [ora] alle [ora]; io rispondo subito e registro le segnalazioni. Per un'emergenza chiami il 112 o il pronto intervento: [numero].",
        },
        {
          label: "Regole del gruppo WhatsApp del condominio",
          text: "Questo gruppo serve per gli avvisi pratici tra vicini. Le segnalazioni di guasti vanno inviate al numero dello studio [numero], dove vengono registrate. Niente offese, foto di altre persone o dati di altri condòmini. Le convocazioni ufficiali arrivano per PEC o raccomandata.",
        },
      ],
    },

    { type: "h2", id: "regolamento-gruppo", text: "Regolamento del gruppo WhatsApp del condominio: 8 regole" },
    {
      type: "p",
      text: "Un gruppo senza regole diventa una bacheca di litigi in due settimane. Fissa queste nella descrizione del gruppo e chiedi a ognuno di accettarle prima di entrare:",
    },
    {
      type: "ol",
      items: [
        "**Si entra solo se si vuole.** Il numero di telefono diventa visibile a tutti: chiedi il consenso prima di aggiungere qualcuno.",
        "**Solo avvisi utili a tutti:** acqua, luce, ascensore, pulizie, lavori, sicurezza.",
        "**I guasti si segnalano allo studio,** non nel gruppo, così vengono registrati.",
        "**Niente nomi di chi è in ritardo con le rate,** nemmeno per allusione.",
        "**Niente foto di persone, targhe o minori.**",
        "**Niente offese.** Anche un messaggio cancellato può essere già stato letto e salvato.",
        "**Silenzio dalle 21 alle 8,** tranne emergenze.",
        "**Il gruppo non decide nulla.** Lavori, spese e regole si votano in assemblea, e le convocazioni arrivano con i canali previsti dalla legge.",
      ],
    },
    { type: "h3", text: "Avvisi e messaggi ai condòmini da copiare" },
    {
      type: "templates",
      items: [
        {
          label: "Lavori in un appartamento",
          text: "Gentili condòmini, dal [data] al [data] nell'appartamento al piano [piano] ci saranno lavori di ristrutturazione, nei giorni feriali dalle [ora] alle [ora]. I lavori più rumorosi sono previsti il [data]. Per problemi: [nome], [numero].",
        },
        {
          label: "Ascensore fermo",
          text: "L'ascensore della scala [scala] è fermo dalle [ora]. Il tecnico arriva entro le [ora]. Se qualcuno ha bisogno di aiuto con la spesa o con le scale, scriva qui. Aggiorneremo appena riparte.",
        },
        {
          label: "Interruzione dell'acqua",
          text: "Il [data], dalle [ora] alle [ora], mancherà l'acqua per lavori alla colonna. Consigliamo di fare scorta la sera prima e di chiudere i rubinetti per evitare allagamenti al ritorno.",
        },
        {
          label: "Pulizie e parti comuni",
          text: "Ricordiamo che bici, passeggini e scatole non possono restare nell'androne: le vie di fuga devono rimanere libere. Chi non sa dove metterli scriva allo studio e cerchiamo una soluzione.",
        },
        {
          label: "Fine lavori",
          text: "I lavori a [parte dell'edificio] sono finiti. Se nota un difetto, mandi una foto allo studio entro il [data], così lo segnaliamo all'impresa. Grazie per la pazienza.",
        },
      ],
    },

    { type: "h2", id: "opzioni", text: "Gruppo WhatsApp, app per condomini o chatbot: cosa conviene" },
    {
      type: "table",
      caption: "Come gestire le comunicazioni con i condòmini",
      head: ["Opzione", "Costo", "Avvio", "Adatta a", "Attenzione"],
      rows: [
        ["Gruppo WhatsApp del condominio", "Gratis", "Minuti", "Avvisi pratici tra vicini", "Segnalazioni perse tra i messaggi, numeri visibili a tutti, liti"],
        [
          "App o portale del gestionale condominiale",
          "Incluso o a canone",
          "Settimane",
          "Documenti, rendiconti e ticket",
          "Molti condòmini, soprattutto anziani, scrivono comunque su WhatsApp",
        ],
        ["WhatsApp Business con risposte rapide", "Gratis", "Minuti", "Studi con pochi palazzi", "Testo fisso, non registra le segnalazioni"],
        [
          "Wapzora",
          "Gratis",
          "Circa un minuto",
          "Amministratori singoli e studi con decine di condomini",
          "Non è l'API ufficiale: risponde a chi scrive, non fa invii di massa",
        ],
      ],
    },
    {
      type: "p",
      text: "Se il tuo gestionale ha un'API, puoi collegarlo con uno strumento **API Request** in **Tools** (strumenti), per esempio per leggere lo stato di una segnalazione. E se attivi l'agente IA di Meta sullo stesso numero, ricorda che [scollega i dispositivi collegati](https://faq.whatsapp.com/291930066973116), Wapzora compreso.",
    },
    {
      type: "p",
      text: "Quando una lite tra condòmini finisce dall'avvocato, la [guida per gli studi legali](/blog/chatbot-whatsapp-per-avvocati) spiega come anche lui può usare un assistente su WhatsApp nel rispetto della deontologia.",
    },
  ],
  faqs: [
    {
      question: "Qual è la migliore IA per amministratori di condominio?",
      answer:
        "Per rispondere ai condòmini su WhatsApp, la migliore è quella che conosce i dati di ogni palazzo, registra segnalazioni complete e chiama una persona nelle emergenze. Wapzora lo fa gratis e senza codice, sul numero che usi già. Per contabilità, ripartizioni e rendiconti serve il gestionale condominiale.",
    },
    {
      question: "Esiste un chatbot gratis per il condominio?",
      answer:
        "Sì. Wapzora è completamente gratis: carichi le schede dei condomini, crei l'agente e colleghi il numero in circa un minuto.",
    },
    {
      question: "La convocazione dell'assemblea condominiale su WhatsApp è valida?",
      answer:
        "No, se è l'unico mezzo. L'art. 66 delle disposizioni di attuazione del codice civile ammette raccomandata, PEC, fax o consegna a mano, almeno cinque giorni prima, e la regola non si può derogare. Una convocazione inviata solo su WhatsApp rende la delibera annullabile. Usalo come promemoria in più.",
    },
    {
      question: "Il chatbot può rispondere nel gruppo WhatsApp del condominio?",
      answer:
        "Sì, se lo scegli tu. In **Groups** accendi l'IA solo nei gruppi che vuoi: di default resta spenta in tutti. Nel gruppo risponde solo quando qualcuno tagga il numero dello studio o risponde a un suo messaggio, e il resto della conversazione non viene letto né salvato. Le segnalazioni, invece, si registrano in chat privata con lo studio.",
    },
    {
      question: "Il bot può dire chi è moroso?",
      answer:
        "No. Il Garante privacy vieta di indicare i morosi in bacheca e di diffondere le morosità fuori dal condominio. Le inadempienze si comunicano nel rendiconto, in assemblea o al condòmino che lo chiede, e il bot non ha modo di verificare chi gli sta scrivendo.",
    },
    {
      question: "Cosa fare se l'amministratore di condominio non risponde?",
      answer:
        "Per chi amministra, il primo passo è non lasciare messaggi senza risposta: un assistente su WhatsApp risponde subito alle domande ricorrenti e registra le segnalazioni, mentre le richieste formali passano per PEC. Il condòmino che non ottiene risposta può scrivere per PEC o raccomandata e, nei casi di gravi irregolarità, chiedere la revoca all'assemblea o al tribunale (art. 1129 c.c.).",
    },
    {
      question: "Quanto costa un chatbot per un amministratore di condominio?",
      answer:
        "Wapzora è gratis. Le app per condomini dei gestionali sono spesso incluse nel canone o a pagamento, e servono soprattutto per documenti e rendiconti.",
    },
    {
      question: "Come scrivere un regolamento per il gruppo WhatsApp del condominio?",
      answer:
        "Bastano otto righe: ingresso volontario, solo avvisi utili a tutti, guasti allo studio, niente nomi dei morosi, niente foto di persone, niente offese, orari di silenzio e nessuna decisione presa in chat. Mettile nella descrizione del gruppo e falle accettare prima dell'ingresso.",
    },
    {
      question: "Come avvisare i condòmini di lavori di ristrutturazione?",
      answer:
        "Indica piano, date, orari, giorni più rumorosi e un contatto. Per esempio: “Dal [data] al [data] ci saranno lavori al piano [piano], nei giorni feriali dalle [ora] alle [ora]. Per problemi: [nome], [numero].” Affiggi l'avviso anche in bacheca, perché non tutti sono nel gruppo.",
    },
  ],
  sources: [
    {
      title: "Amministratore di condominio, così cambiano le competenze",
      publisher: "Avvenire",
      url: "https://www.avvenire.it/economia/lavoro/amministratore-di-condominio-cosi-cambiano-le-competenze_87511",
    },
    {
      title: "Condominio, è crisi di fiducia: un italiano su due boccia l'amministratore e chiede più presenza",
      publisher: "Panorama",
      url: "https://www.panorama.it/attualita/economia/condominio-e-crisi-di-fiducia-un-italiano-su-due-boccia-lamministratore-e-chiede-piu-presenza",
    },
    {
      title: "Assemblea condominiale, convocazione via WhatsApp o e-mail: quando non è valida",
      publisher: "FiscoeTasse",
      url: "https://www.fiscoetasse.com/approfondimenti/17524-assemblea-condominiale-convocazione-via-whatsapp-o-e-mail-quando-non-e-valida.html",
    },
    {
      title: "Condominio e privacy: la nuova guida del Garante",
      publisher: "Garante per la protezione dei dati personali",
      url: "https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/2680257",
    },
    {
      title: "Art. 1129 codice civile, Nomina, revoca ed obblighi dell'amministratore",
      publisher: "Brocardi.it",
      url: "https://www.brocardi.it/codice-civile/libro-terzo/titolo-vii/capo-ii/art1129.html",
    },
    {
      title: "Art. 1130 codice civile, Attribuzioni dell'amministratore",
      publisher: "Brocardi.it",
      url: "https://www.brocardi.it/codice-civile/libro-terzo/titolo-vii/capo-ii/art1130.html",
    },
    {
      title: "Article 50: Transparency obligations for providers and deployers of certain AI systems",
      publisher: "EU Artificial Intelligence Act",
      url: "https://artificialintelligenceact.eu/article/50/",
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
  related: ["chatbot-whatsapp-per-avvocati", "chatbot-whatsapp-per-commercialisti", "chatbot-whatsapp-per-hotel"],
};
