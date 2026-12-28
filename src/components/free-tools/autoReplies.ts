import type { MessageLanguage } from "./messageLanguage";

// The wording behind the auto-reply generator: what each kind of message says,
// in each language, and what each type of business should ask a customer for.

export type ReplyKind = "greeting" | "away" | "busy" | "holiday";
export type ReplyTone = "friendly" | "formal";

export const replyKinds: { value: ReplyKind; label: string }[] = [
  { value: "greeting", label: "Greeting" },
  { value: "away", label: "Away" },
  { value: "busy", label: "Busy" },
  { value: "holiday", label: "Holiday" },
];

export const businessTypes = [
  { value: "general", label: "Any business" },
  { value: "restaurant", label: "Restaurant or delivery" },
  { value: "clothing", label: "Clothing store" },
  { value: "online", label: "Online store" },
  { value: "beauty", label: "Salon or beauty" },
  { value: "property", label: "Real estate" },
  { value: "hotel", label: "Hotel or rental" },
  { value: "repair", label: "Repairs or auto shop" },
  { value: "services", label: "Professional services" },
  { value: "education", label: "School or courses" },
] as const;

export type BusinessType = (typeof businessTypes)[number]["value"];

export type ReplyDetails = {
  kind: ReplyKind;
  tone: ReplyTone;
  language: MessageLanguage;
  type: BusinessType;
  name: string;
  hours: string;
  replyTime: string;
  link: string;
  urgent: string;
  /** Already written in the message's language, e.g. "January 2". */
  returnDate: string;
};

type Asks = Record<BusinessType, string>;

type Copy = {
  namePlaceholder: string;
  datePlaceholder: string;
  hello: Record<ReplyTone, (name: string) => string>;
  /** The line after the hello, for each kind. `when` is the reply time, or "". */
  line: Record<ReplyTone, Record<ReplyKind, (details: { when: string; date: string }) => string>>;
  ask: Record<ReplyTone, (what: string) => string>;
  asks: Record<ReplyTone, Asks>;
  hours: string;
  link: string;
  urgent: string;
  replyTime: (when: string) => string;
};

const englishAsks: Asks = {
  general: "your name and what you need",
  restaurant: "your order, your name and your delivery address, or tell us you'll pick it up",
  clothing: "a photo or the name of the item, and your size",
  online: "your order number, or the product you're asking about",
  beauty: "the service you'd like and the days that suit you",
  property: "the property or area you're interested in, and your budget",
  hotel: "your check-in and check-out dates and the number of guests",
  repair: "the make and model, and what's wrong",
  services: "your name and a short summary of what you need",
  education: "the course you're interested in and the student's age or level",
};

const portugueseAsks: Asks = {
  general: "seu nome e o que você precisa",
  restaurant: "seu pedido, seu nome e o endereço de entrega, ou avise se vai retirar",
  clothing: "uma foto ou o nome da peça e o seu tamanho",
  online: "o número do pedido ou o produto que você procura",
  beauty: "o serviço que você quer e os melhores dias para você",
  property: "o imóvel ou o bairro de interesse e a faixa de valor",
  hotel: "as datas de entrada e saída e o número de hóspedes",
  repair: "a marca, o modelo e o que está acontecendo",
  services: "seu nome e um resumo do que você precisa",
  education: "o curso de interesse e a idade ou o nível do aluno",
};

const copy: Record<MessageLanguage, Copy> = {
  en: {
    namePlaceholder: "[business name]",
    datePlaceholder: "[date]",
    hello: {
      friendly: (name) => `Hi! 👋 Thanks for messaging *${name}*.`,
      formal: (name) => `Hello, and thank you for contacting *${name}*.`,
    },
    line: {
      friendly: {
        greeting: () => "How can we help you today?",
        away: () => "We're closed right now, but we've got your message and will reply as soon as we open.",
        busy: ({ when }) => `We're helping other customers right now and will reply ${when ? `within ${when}` : "as soon as we can"}.`,
        holiday: ({ date }) => `We're taking a short break and will be back on *${date}*. We'll answer every message then.`,
      },
      formal: {
        greeting: () => "How may we help you?",
        away: () => "Our office is currently closed. We have received your message and will reply when we reopen.",
        busy: ({ when }) => `All our team members are assisting other customers. We will reply ${when ? `within ${when}` : "as soon as possible"}.`,
        holiday: ({ date }) => `We are closed for the holidays and will reopen on *${date}*. We will reply to all messages from that date.`,
      },
    },
    ask: {
      friendly: (what) => `To help you faster, please send us ${what}.`,
      formal: (what) => `To help us assist you, please send ${what}.`,
    },
    asks: { friendly: englishAsks, formal: englishAsks },
    hours: "Opening hours",
    link: "Catalog and prices",
    urgent: "Urgent",
    replyTime: (when) => `We usually reply within ${when}.`,
  },
  pt: {
    namePlaceholder: "[nome da empresa]",
    datePlaceholder: "[data]",
    hello: {
      friendly: (name) => `Olá! 👋 Que bom receber sua mensagem na *${name}*.`,
      formal: (name) => `Olá! Agradecemos o seu contato com a *${name}*.`,
    },
    line: {
      friendly: {
        greeting: () => "Como podemos ajudar?",
        away: () => "Estamos fechados agora, mas já recebemos sua mensagem e respondemos assim que abrirmos.",
        busy: ({ when }) => `Estamos atendendo outros clientes e respondemos ${when ? `em até ${when}` : "assim que possível"}.`,
        holiday: ({ date }) => `Fizemos uma pausa e voltamos em *${date}*. Vamos responder a todas as mensagens nesse dia.`,
      },
      formal: {
        greeting: () => "Em que podemos ajudar?",
        away: () => "No momento estamos fora do horário de atendimento. Recebemos sua mensagem e responderemos assim que reabrirmos.",
        busy: ({ when }) => `Nossa equipe está em atendimento. Responderemos ${when ? `em até ${when}` : "o mais breve possível"}.`,
        holiday: ({ date }) => `Estamos em recesso e retornaremos em *${date}*. Responderemos a todas as mensagens a partir dessa data.`,
      },
    },
    ask: {
      friendly: (what) => `Para agilizar, envie ${what}.`,
      formal: (what) => `Para agilizar o atendimento, informe ${what}.`,
    },
    asks: { friendly: portugueseAsks, formal: portugueseAsks },
    hours: "Horário de atendimento",
    link: "Catálogo e preços",
    urgent: "Urgências",
    replyTime: (when) => `Costumamos responder em até ${when}.`,
  },
  es: {
    namePlaceholder: "[nombre del negocio]",
    datePlaceholder: "[fecha]",
    hello: {
      friendly: (name) => `¡Hola! 👋 Gracias por escribir a *${name}*.`,
      formal: (name) => `Hola. Gracias por comunicarse con *${name}*.`,
    },
    line: {
      friendly: {
        greeting: () => "¿En qué te podemos ayudar?",
        away: () => "Ahora estamos cerrados, pero ya recibimos tu mensaje y te respondemos en cuanto abramos.",
        busy: ({ when }) => `Estamos atendiendo a otros clientes y te respondemos ${when ? `en menos de ${when}` : "lo antes posible"}.`,
        holiday: ({ date }) => `Nos tomamos unos días y regresamos el *${date}*. Ese día respondemos todos los mensajes.`,
      },
      formal: {
        greeting: () => "¿En qué podemos ayudarle?",
        away: () => "En este momento estamos fuera de horario. Recibimos su mensaje y le responderemos en cuanto abramos.",
        busy: ({ when }) => `Nuestro equipo está atendiendo a otros clientes. Le responderemos ${when ? `en menos de ${when}` : "lo antes posible"}.`,
        holiday: ({ date }) => `Estamos cerrados por vacaciones y regresamos el *${date}*. Responderemos todos los mensajes a partir de esa fecha.`,
      },
    },
    ask: {
      friendly: (what) => `Para ayudarte más rápido, envíanos ${what}.`,
      formal: (what) => `Para atenderle más rápido, envíenos ${what}.`,
    },
    asks: {
      friendly: {
        general: "tu nombre y lo que necesitas",
        restaurant: "tu pedido, tu nombre y la dirección de entrega, o dinos si pasas a recogerlo",
        clothing: "una foto o el nombre de la prenda y tu talla",
        online: "tu número de pedido o el producto que buscas",
        beauty: "el servicio que quieres y los días que te quedan bien",
        property: "la propiedad o la zona que te interesa y tu presupuesto",
        hotel: "tus fechas de llegada y salida y el número de huéspedes",
        repair: "la marca, el modelo y la falla",
        services: "tu nombre y un resumen de lo que necesitas",
        education: "el curso que te interesa y la edad o el nivel del alumno",
      },
      formal: {
        general: "su nombre y lo que necesita",
        restaurant: "su pedido, su nombre y la dirección de entrega, o indíquenos si pasa a recogerlo",
        clothing: "una foto o el nombre de la prenda y su talla",
        online: "su número de pedido o el producto que busca",
        beauty: "el servicio que desea y los días que le convienen",
        property: "la propiedad o la zona de su interés y su presupuesto",
        hotel: "sus fechas de llegada y salida y el número de huéspedes",
        repair: "la marca, el modelo y la falla",
        services: "su nombre y un resumen de lo que necesita",
        education: "el curso de su interés y la edad o el nivel del alumno",
      },
    },
    hours: "Horario",
    link: "Catálogo y precios",
    urgent: "Urgencias",
    replyTime: (when) => `Solemos responder en menos de ${when}.`,
  },
  it: {
    namePlaceholder: "[nome dell'attività]",
    datePlaceholder: "[data]",
    hello: {
      friendly: (name) => `Ciao! 👋 Grazie per aver scritto a *${name}*.`,
      formal: (name) => `Buongiorno, grazie per aver contattato *${name}*.`,
    },
    line: {
      friendly: {
        greeting: () => "Come possiamo aiutarti?",
        away: () => "In questo momento siamo chiusi, ma abbiamo ricevuto il tuo messaggio e ti rispondiamo appena apriamo.",
        busy: ({ when }) => `Stiamo seguendo altri clienti e ti rispondiamo ${when ? `entro ${when}` : "appena possibile"}.`,
        holiday: ({ date }) => `Siamo in pausa e torniamo il *${date}*. Risponderemo a tutti i messaggi al nostro rientro.`,
      },
      formal: {
        greeting: () => "Come possiamo aiutarLa?",
        away: () => "Al momento siamo chiusi. Abbiamo ricevuto il Suo messaggio e Le risponderemo alla riapertura.",
        busy: ({ when }) => `Il nostro team sta assistendo altri clienti. Le risponderemo ${when ? `entro ${when}` : "appena possibile"}.`,
        holiday: ({ date }) => `Siamo chiusi per ferie e riapriamo il *${date}*. Da quella data risponderemo a tutti i messaggi.`,
      },
    },
    ask: {
      friendly: (what) => `Per aiutarti prima, scrivici ${what}.`,
      formal: (what) => `Per assisterLa più rapidamente, La preghiamo di indicare ${what}.`,
    },
    asks: {
      friendly: {
        general: "il tuo nome e di cosa hai bisogno",
        restaurant: "il tuo ordine, il nome e l'indirizzo di consegna, o se passi a ritirare",
        clothing: "il nome del capo (o mandaci una foto) e la tua taglia",
        online: "il numero dell'ordine o il prodotto che cerchi",
        beauty: "il trattamento che vuoi e i giorni che preferisci",
        property: "l'immobile o la zona che ti interessa e il tuo budget",
        hotel: "le date di arrivo e partenza e il numero di ospiti",
        repair: "marca, modello e problema",
        services: "il tuo nome e un breve riassunto della richiesta",
        education: "il corso che ti interessa e l'età o il livello dello studente",
      },
      formal: {
        general: "il Suo nome e la Sua richiesta",
        restaurant: "l'ordine, il nome e l'indirizzo di consegna, oppure il ritiro sul posto",
        clothing: "il nome del capo e la taglia",
        online: "il numero dell'ordine o il prodotto di interesse",
        beauty: "il trattamento desiderato e i giorni preferiti",
        property: "l'immobile o la zona di interesse e il budget",
        hotel: "le date di arrivo e partenza e il numero di ospiti",
        repair: "marca, modello e problema",
        services: "il Suo nome e un breve riassunto della richiesta",
        education: "il corso di interesse e l'età o il livello dello studente",
      },
    },
    hours: "Orari",
    link: "Catalogo e prezzi",
    urgent: "Urgenze",
    replyTime: (when) => `Di solito rispondiamo entro ${when}.`,
  },
};

export type Reply = { label: string; text: string };

/** Three versions of one message: short, with the business's details, and one that asks for what's needed. */
export function autoReplies(details: ReplyDetails): Reply[] {
  const { kind, tone, type } = details;
  const text = copy[details.language];
  const hello = text.hello[tone](details.name.trim() || text.namePlaceholder);
  const when = details.replyTime.trim();
  const line = text.line[tone][kind]({ when, date: details.returnDate || text.datePlaceholder });
  const ask = text.ask[tone](text.asks[tone][type]);

  const mark = (emoji: string) => (tone === "friendly" ? `${emoji} ` : "");
  const facts = [
    details.hours.trim() && `${mark("🕘")}${text.hours}: ${details.hours.trim()}`,
    details.link.trim() && `${mark("🛍️")}${text.link}: ${details.link.trim()}`,
    details.urgent.trim() && kind !== "greeting" && `${mark("📞")}${text.urgent}: ${details.urgent.trim()}`,
  ].filter(Boolean);
  // "Busy" already gives the reply time in its own line.
  const speed = when && kind === "greeting" ? text.replyTime(when) : "";

  const replies: Reply[] = [{ label: "Short", text: `${hello} ${line}` }];
  if (facts.length || speed) {
    replies.push({ label: "With your details", text: [`${hello} ${line}`, facts.join("\n"), speed].filter(Boolean).join("\n\n") });
  }
  replies.push({
    label: "Asks for what you need",
    text: kind === "greeting" ? `${hello} ${ask}` : [`${hello} ${line}`, ask].join("\n\n"),
  });
  return replies;
}
