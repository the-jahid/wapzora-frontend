import type { Message } from "./chatParser";

// Turns exported chats into what a business wants to know: how long customers
// wait, which messages got no answer, and what they keep asking about.

export type Chat = { file: string; messages: Message[] };

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
// The business's next message after this long is a new conversation, not a reply.
const ANSWER_WINDOW = 72 * HOUR;

/** Lower case without accents, so one pattern covers "preço", "Preco" and "PREÇO". */
const plain = (text: string) =>
  text
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[’`]/g, "'");

const words = (list: string) => new RegExp(`(?<![\\p{L}\\p{N}])(?:${list})(?![\\p{L}\\p{N}])`, "u");

// English, Portuguese, Spanish, Italian and common Hinglish, all without accents.
const topics: { id: string; label: string; advice: string; pattern: RegExp }[] = [
  {
    id: "price",
    label: "Prices",
    advice: "Put your price list in a quick reply and in your catalog.",
    pattern: words("prices?|pricing|costs?|how much|rates?|fees?|quote|quotation|kitna|kitne|kitni|rate kya|preco|precos|quanto (?:custa|e|fica|sai|esta|vale)|valor|valores|orcamento|precio|precios|cuanto (?:cuesta|cuestan|vale|sale|es|seria)|costo|costos|cotizacion|prezzo|prezzi|quanto (?:costa|costano|viene|vengono)|preventivo"),
  },
  {
    id: "stock",
    label: "Availability and stock",
    advice: "Keep stock up to date where you answer from, and say when items come back.",
    pattern: words("available|availability|in stock|out of stock|do you have|you have any|still have|restock(?:ed|ing)?|milega|hai kya|disponivel|disponiveis|tem em estoque|voces tem|ainda tem|disponible|disponibles|tienen|tienes|hay en|todavia hay|disponibile|disponibili|avete|disponibilita"),
  },
  {
    id: "delivery",
    label: "Delivery and shipping",
    advice: "Write down your delivery areas, fees and times in one short message.",
    pattern: words("deliver|delivery|delivered|ship|shipping|courier|home delivery|entrega|entregam|entregas|frete|envio|envios|envian|domicilio|reparto|consegna|consegne|consegnate|spedizione|spedite"),
  },
  {
    id: "order",
    label: "Order status",
    advice: "Send an update when an order ships, before customers ask.",
    pattern: words("where is my|my order|order status|tracking|track|not (?:arrived|received)|when will it (?:arrive|come)|meu pedido|cade|rastreio|rastreamento|nao chegou|mi pedido|rastreo|guia|no ha llegado|no llego|mio ordine|tracciamento|non e arrivato"),
  },
  {
    id: "hours",
    label: "Opening hours",
    advice: "Add your hours to your business profile and your greeting message.",
    pattern: words("open(?:ing)?(?: today| now| on| hours| until| at)?|clos(?:e|ed|ing)|business hours|what time|timings?|horario|horarios|que horas|aberto|abertos|abre|abrem|fecha|fecham|a que hora|abierto|abiertos|abren|cierran|cierra|orari|orario|a che ora|aperti|aperto|chiudete|aprite"),
  },
  {
    id: "place",
    label: "Location",
    advice: "Save your address and map link as a quick reply.",
    pattern: words("where are you|address|location|located|directions|how (?:do i|to) (?:get|reach)|kahan|endereco|localizacao|onde (?:fica|ficam|voces)|direccion|ubicacion|ubicados|donde (?:estan|esta|queda|quedan)|indirizzo|dove (?:siete|vi trovate|si trova)|posizione"),
  },
  {
    id: "payment",
    label: "Payment",
    advice: "List the ways to pay, with any link or account details, in a quick reply.",
    pattern: words("pay|payments?|card|cash|cod|cash on delivery|upi|gpay|google pay|bank transfer|installments?|invoice|pix|pagamento|pagar|cartao|boleto|parcela|parcelar|parcelado|pago|pagos|tarjeta|efectivo|transferencia|meses sin intereses|factura|pagare|carta|contanti|bonifico|satispay|fattura"),
  },
  {
    id: "size",
    label: "Sizes, colors and options",
    advice: "Add a size guide and photos of every color to your catalog.",
    pattern: words("sizes?|size chart|colou?rs?|small|medium|large|xl|xxl|measurements?|tamanho|tamanhos|cor|cores|medida|medidas|talla|tallas|color|colores|taglia|taglie|colore|colori|misura|misure"),
  },
  {
    id: "photos",
    label: "Photos, menu or catalog",
    advice: "Share your catalog or menu link in your greeting message.",
    pattern: words("photos?|pictures?|pics?|images?|catalogue?|menu|brochure|foto|fotos|imagens?|catalogo|cardapio|imagenes|imagen|carta|immagini|listino"),
  },
  {
    id: "booking",
    label: "Bookings and appointments",
    advice: "Say which days and times are free, or send a booking link.",
    pattern: words("book|booking|appointments?|reserv(?:e|ation|ations)|slots?|schedule|agendar|agendamento|marcar|reserva|reservar|reservas|horario livre|cita|citas|agendar|turno|prenotare|prenotazione|prenotazioni|appuntamento"),
  },
  {
    id: "discount",
    label: "Discounts and offers",
    advice: "Decide what you offer, and until when, so every customer hears the same answer.",
    pattern: words("discounts?|offers?|coupon|promo|promotion|cheaper|best price|last price|desconto|descontos|promocao|cupom|mais barato|descuento|descuentos|promocion|promociones|oferta|ofertas|mas barato|sconto|sconti|offerta|offerte|promozione"),
  },
  {
    id: "returns",
    label: "Returns and warranty",
    advice: "Put your return and warranty rules in one short message.",
    pattern: words("returns?|refund|exchange|warranty|guarantee|damaged|broken|defective|troca|trocar|devolucao|devolver|reembolso|garantia|defeito|cambio|cambiar|devolucion|garantia|defectuoso|reso|resi|rimborso|garanzia|difettoso|cambiare"),
  },
];

const QUESTION_START =
  /^(?:(?:hi|hello|hey|ola|oi|hola|ciao|bom dia|boa tarde|boa noite|buenos dias|buenas tardes|buenas|buongiorno|salve|good (?:morning|afternoon|evening))[\s,!.]*)*(?:how|what|when|where|which|who|why|can|could|do|does|is|are|will|would|qual|quais|quanto|quando|onde|como|voces|tem|pode|posso|cual|cuales|cuanto|cuando|donde|tienen|puedo|pueden|hacen|hay|quale|quali|dove|come|avete|posso|potete|fate|siete|c'e|kya|kitna|kab|kahan|kaise)(?![\p{L}])/u;

// "Ok", "thanks" and the like close a chat; nobody is waiting for an answer to them.
const CLOSING =
  /^(?:(?:ok|okay|okey|k|kk|thanks?|thank you|thx|ty|great|perfect|cool|nice|sure|yes|no|done|got it|bye|welcome|you'?re welcome|no problem|see you|obrigad[oa]|valeu|blz|beleza|perfeito|otimo|certo|sim|nao|combinado|tchau|ate (?:logo|mais|amanha)|gracias|muchas gracias|vale|listo|perfecto|excelente|si|de acuerdo|adios|hasta (?:luego|manana)|grazie|grazie mille|va bene|perfetto|ottimo|a dopo|a domani|ciao|dhanyavad|shukriya|so much|very much|muito|mil|again|then|all good|haha+)[\s,.!]*)+$/u;

const MEDIA =
  /^<?(?:attached:|media omitted|(?:image|video|audio|sticker|gif|document|contact card|video note) omitted|midia oculta|(?:imagem|video|audio|figurinha|documento) (?:ocultad[oa]|omitid[oa])|multimedia omitido|(?:imagen|audio|video|sticker|documento) omitid[oa]|media omessi|(?:immagine|audio|video|sticker|documento) omess[oa])|\.(?:jpe?g|png|webp|mp4|opus|pdf|vcf) \(/u;
const REMOVED =
  /^(?:this message was deleted|you deleted this message|(?:esta )?mensagem (?:foi )?apagada|voce apagou|(?:se )?elimino este mensaje|eliminaste este mensaje|questo messaggio e stato eliminato|hai eliminato|missed (?:voice|video) call|(?:voice|video) call)/u;

type Turn = { chat: string; customer: string; at: number; text: string; wait: number | null };

export type Topic = { id: string; label: string; advice: string; count: number; examples: string[] };

export type BusinessReport = {
  chats: number;
  customers: number;
  customerMessages: number;
  businessMessages: number;
  first: number;
  last: number;
  /** Times a customer wrote and waited for the business. */
  turns: number;
  answered: number;
  /** Minutes. */
  medianWait: number | null;
  medianWaitOpen: number | null;
  withinFive: number;
  withinHour: number;
  overHour: number;
  slowest: { chat: string; customer: string; at: number; text: string; minutes: number }[];
  unanswered: { chat: string; customer: string; at: number; text: string }[];
  unansweredCount: number;
  /** Customer messages by hour of the day. */
  hours: number[];
  closedMessages: number;
  topics: Topic[];
  questions: number;
};

function median(values: number[]) {
  if (!values.length) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const middle = sorted.length >> 1;
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
}

/** Everyone who wrote, most messages first. */
export function authorsOf(chats: Chat[]) {
  const counts = new Map<string, { messages: number; chats: Set<string> }>();
  for (const { file, messages } of chats) {
    for (const { author } of messages) {
      const entry = counts.get(author) ?? { messages: 0, chats: new Set<string>() };
      entry.messages += 1;
      entry.chats.add(file);
      counts.set(author, entry);
    }
  }
  return [...counts].map(([name, { messages, chats: files }]) => ({ name, messages, chats: files.size })).sort((a, b) => b.messages - a.messages);
}

/**
 * Who the business probably is: the name in the most files. In a single chat,
 * the one who didn't write first, since customers usually start.
 */
export function guessBusiness(chats: Chat[]): string {
  const authors = authorsOf(chats);
  const most = Math.max(...authors.map((author) => author.chats));
  const everywhere = authors.filter((author) => author.chats === most);
  if (chats.length > 1 && everywhere.length === 1) return everywhere[0].name;
  const starters = new Set(chats.map((chat) => chat.messages[0]?.author));
  return (everywhere.find((author) => !starters.has(author.name)) ?? everywhere[0] ?? authors[0])?.name ?? "";
}

const isOpen = (at: number, open: number, close: number) => {
  const date = new Date(at);
  const hour = date.getHours() + date.getMinutes() / 60;
  return open <= close ? hour >= open && hour < close : hour >= open || hour < close;
};

export function businessReport(chats: Chat[], business: ReadonlySet<string>, open: number, close: number): BusinessReport | null {
  const turns: Turn[] = [];
  const hours = Array<number>(24).fill(0);
  const customers = new Set<string>();
  const topicHits = new Map(topics.map((topic) => [topic.id, { count: 0, examples: new Map<string, string>() }]));
  let customerMessages = 0;
  let businessMessages = 0;
  let closedMessages = 0;
  let questions = 0;
  let first = Infinity;
  let last = -Infinity;

  for (const { file, messages } of chats) {
    let waiting: { at: number; customer: string; texts: string[] } | null = null;
    const finish = (repliedAt: number | null) => {
      if (!waiting) return;
      const answered = repliedAt !== null && repliedAt - waiting.at <= ANSWER_WINDOW;
      if (answered || waiting.texts.length) {
        turns.push({
          chat: file,
          customer: waiting.customer,
          at: waiting.at,
          text: waiting.texts.join("\n"),
          wait: answered ? Math.max(0, repliedAt - waiting.at) : null,
        });
      }
      waiting = null;
    };

    for (const message of messages) {
      const text = plain(message.text);
      const media = MEDIA.test(text);
      if (message.notice && !media) continue;
      first = Math.min(first, message.at);
      last = Math.max(last, message.at);
      if (business.has(message.author)) {
        businessMessages += 1;
        finish(message.at);
        continue;
      }
      customers.add(message.author);
      customerMessages += 1;
      hours[new Date(message.at).getHours()] += 1;
      if (!isOpen(message.at, open, close)) closedMessages += 1;

      if (REMOVED.test(text)) continue;
      const letters = /[\p{L}\p{N}?]/u.test(text);
      if (!waiting && (media || !letters || CLOSING.test(text.replace(/[^\p{L}\p{N}\s',.!]/gu, "").trim()))) {
        // A photo on its own still waits for an answer; "ok 👍" doesn't.
        if (!media) continue;
      }
      waiting ??= { at: message.at, customer: message.author, texts: [] };
      waiting.texts.push(media ? "(photo, voice message or file)" : message.text);
      if (media || !letters) continue;

      const asks = /[?？؟¿]/.test(text) || QUESTION_START.test(text);
      const short = text.split(/\s+/).length <= 6;
      if (asks) questions += 1;
      if (!asks && !short) continue;
      for (const topic of topics) {
        if (!topic.pattern.test(text)) continue;
        const hit = topicHits.get(topic.id)!;
        hit.count += 1;
        if (hit.examples.size < 5) hit.examples.set(text.replace(/[^\p{L}\p{N}]/gu, ""), message.text);
      }
    }
    finish(null);
  }
  if (!customerMessages) return null;

  const answered = turns.filter((turn): turn is Turn & { wait: number } => turn.wait !== null);
  const waits = answered.map((turn) => turn.wait / MINUTE);
  const unanswered = turns.filter((turn) => turn.wait === null).sort((a, b) => b.at - a.at);
  return {
    chats: chats.length,
    customers: customers.size,
    customerMessages,
    businessMessages,
    first,
    last,
    turns: turns.length,
    answered: answered.length,
    medianWait: median(waits),
    medianWaitOpen: median(answered.filter((turn) => isOpen(turn.at, open, close)).map((turn) => turn.wait / MINUTE)),
    withinFive: waits.filter((minutes) => minutes <= 5).length,
    withinHour: waits.filter((minutes) => minutes <= 60).length,
    overHour: waits.filter((minutes) => minutes > 60).length,
    slowest: [...answered]
      .sort((a, b) => b.wait - a.wait)
      .slice(0, 8)
      .map(({ chat, customer, at, text, wait }) => ({ chat, customer, at, text, minutes: wait / MINUTE })),
    unanswered: unanswered.slice(0, 12).map(({ chat, customer, at, text }) => ({ chat, customer, at, text })),
    unansweredCount: unanswered.length,
    hours,
    closedMessages,
    topics: topics
      .map(({ id, label, advice }) => {
        const hit = topicHits.get(id)!;
        return { id, label, advice, count: hit.count, examples: [...hit.examples.values()] };
      })
      .filter((topic) => topic.count > 0)
      .sort((a, b) => b.count - a.count),
    questions,
  };
}

/** Six made-up customers of a clothing shop, so visitors can see a report before exporting a chat. */
export function sampleChats(): Chat[] {
  let seed = 11;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const pick = <T,>(list: T[]) => list[Math.floor(random() * list.length)];
  const shop = "Bella Boutique";
  const asks: [string, string][] = [
    ["Hi! How much is the blue linen dress?", "Hi! It's $64, and we have it in S, M and L."],
    ["Do you have the white shirt in medium?", "Yes, two left in medium."],
    ["How much is delivery to Oak Street?", "Delivery there is $5 and takes one day."],
    ["Is the green bag still available?", "It is! Shall I keep one for you?"],
    ["What sizes do you have?", "S to XL in most styles."],
    ["Can I pay by card?", "Yes, by card, cash or bank transfer."],
    ["What time do you close today?", "We're open until 7 pm."],
    ["Do you deliver on Saturdays?", "Yes, until 2 pm."],
    ["Can you send me photos of the red one?", "Of course, here you go."],
    ["Where is my order? It was due yesterday", "Sorry about that. It arrives this afternoon."],
    ["What's the price of the summer hat?", "It's $22."],
    ["Can I exchange it for a bigger size?", "Yes, within 14 days with the tag on."],
  ];
  const closings = ["Thanks!", "Perfect 😊", "Ok, thank you", "Great 👍"];
  const start = new Date(2026, 10, 2).getTime();
  return ["Maria", "Daniel", "Priya", "Sofia", "James", "Aisha"].map((customer) => {
    const messages: Message[] = [];
    let day = Math.floor(random() * 4);
    while (day < 42) {
      const evening = random() < 0.35;
      const asked = start + day * 24 * HOUR + (evening ? 19 + random() * 3 : 9 + random() * 9) * HOUR;
      const [question, answer] = pick(asks);
      messages.push({ at: asked, author: customer, text: question });
      if (random() > 0.12) {
        const wait = evening ? (10 + random() * 5) * HOUR : random() < 0.25 ? (1 + random() * 5) * HOUR : (1 + random() * 40) * MINUTE;
        messages.push({ at: asked + wait, author: shop, text: answer });
        messages.push({ at: asked + wait + 3 * MINUTE, author: customer, text: pick(closings) });
      }
      day += 3 + Math.floor(random() * 9);
    }
    return { file: `Chat with ${customer}`, messages };
  });
}
