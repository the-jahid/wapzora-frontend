import type { MessageLanguage } from "./messageLanguage";

// The wording behind the payment reminder and follow-up generator. Reminders
// stay polite to the last one: they never threaten, mention other people or
// invent a fee.

export type PaymentStage = "before" | "due" | "late" | "overdue" | "final";

/** When each reminder goes out, in days from the due date. */
export const paymentStages: { stage: PaymentStage; label: string; offset: number }[] = [
  { stage: "before", label: "3 days before", offset: -3 },
  { stage: "due", label: "On the due date", offset: 0 },
  { stage: "late", label: "3 days late", offset: 3 },
  { stage: "overdue", label: "7 days late", offset: 7 },
  { stage: "final", label: "Last reminder", offset: 14 },
];

export type PaymentDetails = {
  customer: string;
  business: string;
  amount: string;
  invoice: string;
  howToPay: string;
  /** Dates already written in the message's language. */
  due: string;
  deadline: string;
};

type PaymentCopy = {
  placeholders: { customer: string; business: string; amount: string; date: string };
  /** "invoice 123 (*$50*)", or "your payment of *$50*" without a number. */
  what: (amount: string, invoice: string) => string;
  howToPay: string;
  stages: Record<PaymentStage, (d: { customer: string; business: string; what: string; due: string; deadline: string }) => [string, string]>;
};

const paymentCopy: Record<MessageLanguage, PaymentCopy> = {
  en: {
    placeholders: { customer: "[customer]", business: "[business name]", amount: "[amount]", date: "[date]" },
    what: (amount, invoice) => (invoice ? `invoice ${invoice} (*${amount}*)` : `your payment of *${amount}*`),
    howToPay: "How to pay",
    stages: {
      before: (d) => [
        `Hi ${d.customer}, this is ${d.business}. A quick reminder that ${d.what} is due on *${d.due}*.`,
        "If you've already paid, please ignore this message. Thank you!",
      ],
      due: (d) => [`Hi ${d.customer}, a reminder from ${d.business} that ${d.what} is due today.`, "Once it's done, send us the receipt here."],
      late: (d) => [
        `Hi ${d.customer}, ${d.what} was due on ${d.due} and is still open. It may have slipped your mind.`,
        "Already paid? Send us the receipt and we'll update our records.",
      ],
      overdue: (d) => [
        `Hi ${d.customer}, ${d.what} is now 7 days late.`,
        "If something went wrong or you need more time, reply here and we'll agree on a new date.",
      ],
      final: (d) => [
        `Hello ${d.customer}, this is our last reminder: ${d.what} was due on ${d.due}. Please pay it or reply by *${d.deadline}*.`,
        "If we don't hear from you, we'll call to agree on the next steps.",
      ],
    },
  },
  pt: {
    placeholders: { customer: "[cliente]", business: "[nome da empresa]", amount: "[valor]", date: "[data]" },
    what: (amount, invoice) => (invoice ? `a fatura ${invoice} (*${amount}*)` : `o seu pagamento de *${amount}*`),
    howToPay: "Como pagar",
    stages: {
      before: (d) => [
        `Olá, ${d.customer}! Aqui é da ${d.business}. Passando para lembrar que ${d.what} vence em *${d.due}*.`,
        "Se já pagou, desconsidere esta mensagem. Obrigado!",
      ],
      due: (d) => [`Olá, ${d.customer}! Aqui é da ${d.business}. Lembrando que ${d.what} vence hoje.`, "Assim que pagar, envie o comprovante por aqui."],
      late: (d) => [
        `Olá, ${d.customer}! Vimos que ${d.what} venceu em ${d.due} e ainda está em aberto. Pode ter passado despercebido.`,
        "Já pagou? Envie o comprovante e atualizamos o seu cadastro.",
      ],
      overdue: (d) => [
        `Olá, ${d.customer}. Vimos que ${d.what} está com 7 dias de atraso.`,
        "Se houve algum problema ou você precisa de mais prazo, responda aqui e combinamos uma nova data.",
      ],
      final: (d) => [
        `Olá, ${d.customer}. Este é o nosso último lembrete: ${d.what} venceu em ${d.due}. Pedimos que pague ou responda até *${d.deadline}*.`,
        "Se não tivermos retorno, vamos ligar para combinar os próximos passos.",
      ],
    },
  },
  es: {
    placeholders: { customer: "[cliente]", business: "[nombre del negocio]", amount: "[monto]", date: "[fecha]" },
    what: (amount, invoice) => (invoice ? `la factura ${invoice} (*${amount}*)` : `tu pago de *${amount}*`),
    howToPay: "Cómo pagar",
    stages: {
      before: (d) => [
        `Hola, ${d.customer}. Te escribimos de ${d.business}. Te recordamos que ${d.what} vence el *${d.due}*.`,
        "Si ya pagaste, ignora este mensaje. ¡Gracias!",
      ],
      due: (d) => [`Hola, ${d.customer}. Te escribimos de ${d.business} para recordarte que ${d.what} vence hoy.`, "Cuando pagues, envíanos el comprobante por aquí."],
      late: (d) => [
        `Hola, ${d.customer}. Vimos que ${d.what} venció el ${d.due} y sigue pendiente. Quizá se te pasó.`,
        "¿Ya pagaste? Envíanos el comprobante y actualizamos tu cuenta.",
      ],
      overdue: (d) => [
        `Hola, ${d.customer}. Vimos que ${d.what} tiene 7 días de retraso.`,
        "Si hubo algún problema o necesitas más tiempo, respóndenos y acordamos una nueva fecha.",
      ],
      final: (d) => [
        `Hola, ${d.customer}. Este es nuestro último recordatorio: ${d.what} venció el ${d.due}. Te pedimos pagar o respondernos a más tardar el *${d.deadline}*.`,
        "Si no tenemos respuesta, te llamaremos para acordar los siguientes pasos.",
      ],
    },
  },
  it: {
    placeholders: { customer: "[cliente]", business: "[nome dell'attività]", amount: "[importo]", date: "[data]" },
    what: (amount, invoice) => (invoice ? `la fattura ${invoice} (*${amount}*)` : `il pagamento di *${amount}*`),
    howToPay: "Come pagare",
    stages: {
      before: (d) => [
        `Buongiorno ${d.customer}, siamo ${d.business}. Ricordiamo che ${d.what} scade il *${d.due}*.`,
        "Se il pagamento è già stato fatto, questo messaggio si può ignorare. Grazie!",
      ],
      due: (d) => [`Buongiorno ${d.customer}, siamo ${d.business}. Ricordiamo che ${d.what} scade oggi.`, "A pagamento fatto, basta inviare qui la ricevuta."],
      late: (d) => [
        `Buongiorno ${d.customer}, ${d.what} aveva scadenza il ${d.due} ed è ancora in sospeso. Forse è sfuggito.`,
        "Già pagato? Basta inviarci la ricevuta e aggiorniamo subito la posizione.",
      ],
      overdue: (d) => [
        `Buongiorno ${d.customer}, ${d.what} è in ritardo di 7 giorni.`,
        "Se c'è stato un problema o serve più tempo, basta rispondere qui e concordiamo una nuova data.",
      ],
      final: (d) => [
        `Buongiorno ${d.customer}, questo è il nostro ultimo promemoria: ${d.what} aveva scadenza il ${d.due}. Chiediamo di pagare o di rispondere entro il *${d.deadline}*.`,
        "Senza risposta, chiameremo per concordare i prossimi passi.",
      ],
    },
  },
};

export function paymentReminder(stage: PaymentStage, language: MessageLanguage, details: PaymentDetails) {
  const text = paymentCopy[language];
  const blank = text.placeholders;
  const [opening, closing] = text.stages[stage]({
    customer: details.customer.trim() || blank.customer,
    business: details.business.trim() || blank.business,
    what: text.what(details.amount.trim() || blank.amount, details.invoice.trim()),
    due: details.due || blank.date,
    deadline: details.deadline || blank.date,
  });
  const pay = details.howToPay.trim();
  return [opening, pay && `${text.howToPay}: ${pay}`, closing].filter(Boolean).join("\n\n");
}

// ---------- Follow-ups ----------

export type FollowUpKind = "quote" | "question" | "order" | "after";

export const followUpKinds: { value: FollowUpKind; label: string; days: [number, number, number] }[] = [
  { value: "quote", label: "Sent a quote", days: [1, 3, 7] },
  { value: "question", label: "Asked, then went quiet", days: [1, 3, 7] },
  { value: "order", label: "Didn't finish the order", days: [1, 3, 7] },
  { value: "after", label: "Already bought", days: [2, 7, 30] },
];

export type FollowUpDetails = { customer: string; business: string; product: string; offer: string };

type FollowUpCopy = {
  placeholders: { customer: string; business: string; product: string };
  messages: Record<FollowUpKind, [string, string, string]>;
};

// {c} customer, {b} business, {p} product.
const followUpCopy: Record<MessageLanguage, FollowUpCopy> = {
  en: {
    placeholders: { customer: "[customer]", business: "[business name]", product: "[product or service]" },
    messages: {
      quote: [
        "Hi {c}, it's {b}. Did you get a chance to look at the quote for *{p}*? I'm happy to answer any questions.",
        "Hi {c}, about the quote for *{p}*: is there anything you'd like to change, such as the quantity, the options or the date? I can send a new version.",
        "Hi {c}, should I keep the quote for *{p}* open? A yes or no is fine. If now isn't the right time, tell me when to write again.",
      ],
      question: [
        "Hi {c}, it's {b}. You asked about *{p}*. Did you find what you needed, or is there something I can check for you?",
        "Hi {c}, are you still interested in *{p}*? I can send photos, prices or delivery times. Which would help?",
        "Hi {c}, this is my last message about *{p}*. If you're still interested, reply here any time and we'll pick up where we left off.",
      ],
      order: [
        "Hi {c}, it's {b}. Your order for *{p}* isn't confirmed yet. Would you like me to complete it?",
        "Hi {c}, was something missing to finish your order for *{p}*? I can help with payment, delivery or sizes.",
        "Hi {c}, I'll close the open order for *{p}* today. Reply here if you'd like to keep it.",
      ],
      after: [
        "Hi {c}, it's {b}. Is everything all right with *{p}*? If anything isn't as expected, tell me and we'll fix it.",
        "Hi {c}, thanks again for choosing {b}. How was your experience with *{p}*? Your honest review helps other customers.",
        "Hi {c}, it's been a month since you bought *{p}*. Do you need more, or can we help with anything else?",
      ],
    },
  },
  pt: {
    placeholders: { customer: "[cliente]", business: "[nome da empresa]", product: "[produto ou serviço]" },
    messages: {
      quote: [
        "Olá, {c}! Aqui é da {b}. Conseguiu ver o orçamento de *{p}*? Se tiver alguma dúvida, é só perguntar.",
        "Olá, {c}! Sobre o orçamento de *{p}*: quer mudar alguma coisa, como a quantidade, as opções ou a data? Posso enviar uma nova versão.",
        "Olá, {c}! Mantenho o orçamento de *{p}* em aberto? Pode responder só sim ou não. Se agora não for um bom momento, me diga quando posso escrever de novo.",
      ],
      question: [
        "Olá, {c}! Aqui é da {b}. Você perguntou sobre *{p}*. Encontrou o que precisava ou quer que eu confira algo?",
        "Olá, {c}! Ainda tem interesse em *{p}*? Posso enviar fotos, preços ou prazos de entrega. O que ajuda mais?",
        "Olá, {c}! Esta é a minha última mensagem sobre *{p}*. Se ainda tiver interesse, é só responder aqui e continuamos de onde paramos.",
      ],
      order: [
        "Olá, {c}! Aqui é da {b}. Seu pedido de *{p}* ainda não foi confirmado. Quer que eu finalize?",
        "Olá, {c}! Faltou alguma coisa para fechar o pedido de *{p}*? Posso ajudar com pagamento, entrega ou tamanho.",
        "Olá, {c}! Hoje vou encerrar o pedido de *{p}* que ficou em aberto. Se quiser manter, é só responder aqui.",
      ],
      after: [
        "Olá, {c}! Aqui é da {b}. Deu tudo certo com *{p}*? Se algo não saiu como esperado, me avise e resolvemos.",
        "Olá, {c}! Obrigado por escolher a {b}. Como foi sua experiência com *{p}*? Sua avaliação sincera ajuda outros clientes.",
        "Olá, {c}! Já faz um mês que você comprou *{p}*. Precisa de mais ou podemos ajudar com outra coisa?",
      ],
    },
  },
  es: {
    placeholders: { customer: "[cliente]", business: "[nombre del negocio]", product: "[producto o servicio]" },
    messages: {
      quote: [
        "Hola, {c}. Te escribo de {b}. ¿Pudiste ver la cotización de *{p}*? Si tienes dudas, con gusto te ayudo.",
        "Hola, {c}. Sobre la cotización de *{p}*: ¿quieres cambiar algo, como la cantidad, las opciones o la fecha? Te puedo enviar una nueva versión.",
        "Hola, {c}. ¿Dejo abierta la cotización de *{p}*? Con un sí o un no basta. Si no es buen momento, dime cuándo te escribo de nuevo.",
      ],
      question: [
        "Hola, {c}. Te escribo de {b}. Preguntaste por *{p}*. ¿Encontraste lo que necesitabas o te reviso algo?",
        "Hola, {c}. ¿Te sigue interesando *{p}*? Te puedo enviar fotos, precios o tiempos de entrega. ¿Qué te sirve más?",
        "Hola, {c}. Este es mi último mensaje sobre *{p}*. Si te sigue interesando, responde aquí cuando quieras y seguimos donde nos quedamos.",
      ],
      order: [
        "Hola, {c}. Te escribo de {b}. Tu pedido de *{p}* todavía no está confirmado. ¿Quieres que lo complete?",
        "Hola, {c}. ¿Faltó algo para terminar tu pedido de *{p}*? Te ayudo con el pago, la entrega o la talla.",
        "Hola, {c}. Hoy voy a cerrar el pedido de *{p}* que quedó pendiente. Si lo quieres conservar, respóndeme por aquí.",
      ],
      after: [
        "Hola, {c}. Te escribo de {b}. ¿Todo bien con *{p}*? Si algo no salió como esperabas, dime y lo resolvemos.",
        "Hola, {c}. Gracias de nuevo por elegir {b}. ¿Cómo te fue con *{p}*? Tu reseña sincera ayuda a otros clientes.",
        "Hola, {c}. Ya pasó un mes desde que compraste *{p}*. ¿Necesitas más o te ayudamos con otra cosa?",
      ],
    },
  },
  it: {
    placeholders: { customer: "[cliente]", business: "[nome dell'attività]", product: "[prodotto o servizio]" },
    messages: {
      quote: [
        "Ciao {c}, siamo {b}. Hai avuto modo di vedere il preventivo per *{p}*? Se hai domande, chiedi pure.",
        "Ciao {c}, sul preventivo per *{p}*: vuoi cambiare qualcosa, come la quantità, le opzioni o la data? Posso inviarti una nuova versione.",
        "Ciao {c}, tengo aperto il preventivo per *{p}*? Basta un sì o un no. Se non è il momento giusto, dimmi quando riscriverti.",
      ],
      question: [
        "Ciao {c}, siamo {b}. Ci avevi chiesto informazioni su *{p}*. Hai trovato quello che cercavi o posso verificare qualcosa?",
        "Ciao {c}, ti interessa ancora *{p}*? Posso mandarti foto, prezzi o tempi di consegna. Cosa ti serve?",
        "Ciao {c}, questo è il mio ultimo messaggio su *{p}*. Se ti interessa ancora, rispondi qui quando vuoi e riprendiamo da dove eravamo rimasti.",
      ],
      order: [
        "Ciao {c}, siamo {b}. Il tuo ordine di *{p}* non è ancora confermato. Vuoi che lo completi?",
        "Ciao {c}, mancava qualcosa per finire l'ordine di *{p}*? Posso aiutarti con pagamento, consegna o taglie.",
        "Ciao {c}, oggi chiudo l'ordine di *{p}* rimasto in sospeso. Se vuoi tenerlo, rispondi qui.",
      ],
      after: [
        "Ciao {c}, siamo {b}. Tutto bene con *{p}*? Se qualcosa non è andato come previsto, scrivici e risolviamo.",
        "Ciao {c}, grazie ancora per aver scelto {b}. Com'è andata con *{p}*? Una recensione sincera aiuta gli altri clienti.",
        "Ciao {c}, è passato un mese dall'acquisto di *{p}*. Ti serve altro o possiamo aiutarti in qualche modo?",
      ],
    },
  },
};

/** The three messages of a follow-up. An offer or link the visitor typed goes under the last two. */
export function followUps(kind: FollowUpKind, language: MessageLanguage, details: FollowUpDetails) {
  const text = followUpCopy[language];
  const values: Record<string, string> = {
    c: details.customer.trim() || text.placeholders.customer,
    b: details.business.trim() || text.placeholders.business,
    p: details.product.trim() || text.placeholders.product,
  };
  const offer = details.offer.trim();
  return text.messages[kind].map((message, index) => {
    const filled = message.replace(/\{([cbp])\}/g, (_match, key: string) => values[key]);
    return offer && index > 0 ? `${filled}\n\n${offer}` : filled;
  });
}
