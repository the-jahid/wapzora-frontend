import type { Post } from "./types";

export const chatbotWhatsappParaFerreterias: Post = {
  slug: "chatbot-whatsapp-para-ferreterias",
  lang: "es-PE",
  title: "IA para ferreterías: un chatbot gratis que cotiza y arma proformas por WhatsApp",
  seoTitle: "IA para ferreterías: chatbot de WhatsApp gratis",
  description:
    "IA para ferreterías en Perú: un chatbot de WhatsApp lee la lista del maestro, cotiza y arma la proforma. Con modelo de proforma y frases. Gratis y sin límites.",
  section: "Ferreterías",
  keywords: [
    "ia para ferreterías",
    "chatbot para ferreterías",
    "chatbot whatsapp para ferreterías",
    "modelo de proforma de ferretería",
    "proforma ferretería",
    "cotización de materiales de construcción perú",
    "cómo vender más en una ferretería",
    "cómo atraer clientes a una ferretería",
    "frases para ferretería",
    "frases de publicidad para ferreterías",
    "sistema para ferreterías",
    "ferretería delivery lima",
  ],
  about: [
    { name: "WhatsApp", sameAs: "https://es.wikipedia.org/wiki/WhatsApp" },
    { name: "Bot conversacional", sameAs: "https://es.wikipedia.org/wiki/Bot_conversacional" },
    { name: "Ferretería", sameAs: "https://es.wikipedia.org/wiki/Ferreter%C3%ADa" },
    { name: "Factura proforma", sameAs: "https://es.wikipedia.org/wiki/Factura_proforma" },
    { name: "Autoconstrucción", sameAs: "https://es.wikipedia.org/wiki/Autoconstrucci%C3%B3n" },
    { name: "Perú", sameAs: "https://es.wikipedia.org/wiki/Per%C3%BA" },
  ],
  published: "2026-12-28",
  updated: "2026-12-28",
  answer:
    "La IA para ferreterías sirve sobre todo para cotizar más rápido por WhatsApp: entiende la lista del maestro de obra en texto, audio o foto, busca cada producto en tu lista de precios, pregunta lo que falta y arma una proforma con total. Wapzora, un creador de chatbots con IA para WhatsApp, gratis y sin código, hace eso en el número que ya usas. Se configura en cerca de un minuto y no tiene límite de mensajes, cotizaciones ni agentes.",
  takeaways: [
    "Siete de cada diez hogares del Perú urbano se levantaron por autoconstrucción, que mueve unos S/ 25,000 millones al año (GRADE, 2024). Ese cliente cotiza por WhatsApp y compra por partes.",
    "Lo que más ayuda al chatbot es una lista de precios con los nombres que usa la gente: “fierro de media”, “tubo de 4”, “cemento”.",
    "Una buena proforma dice medida, cantidad, precio con IGV, flete, total y hasta qué día vale. Aquí tienes un modelo para copiar.",
    "Desde S/ 2,000 o US$ 500, el pago debe hacerse con un medio de pago como depósito o transferencia. Dilo antes de cerrar la venta.",
    "Wapzora es gratis y sin límites: puedes tener un agente para mostrador y otro para obras sin pagar por ninguno.",
  ],
  body: [
    { type: "h2", id: "para-que", text: "¿Para qué sirve la IA en una ferretería?" },
    {
      type: "p",
      text: "Para el trabajo que se repite 40 veces al día: leer una lista desordenada, buscar cada precio y escribir la respuesta. Un chatbot con IA recibe “maestro, 10 bolsas de cemento, 8 fierros de media y 5 codos, a Villa El Salvador”, reconoce los productos, pregunta si los codos son de agua o desagüe y devuelve el total con flete.",
    },
    {
      type: "p",
      text: "El mercado es grande y está repartido. La autoconstrucción mueve cerca de [S/ 25,000 millones al año](https://www.infobae.com/peru/2024/06/03/7-de-cada-10-viviendas-en-el-peru-son-autoconstruidas-los-limenos-tardan-16-anos-en-levantar-el-primer-piso/), y los maestros de obra están detrás del 94% de esas viviendas. Las ferreterías y tiendas de acabados crecieron [1.9% en 2025](https://www.peru-retail.com/ventas-minoristas-aumentaron-5-2-en-2025-alcanzando-s-52487-millones/), menos que el resto del comercio minorista. Con un mercado que crece poco, vender más depende de responder antes que la ferretería de la otra cuadra.",
    },

    { type: "h2", id: "lista", text: "La lista de precios que un chatbot sí entiende" },
    {
      type: "p",
      text: "El cliente no escribe como tu sistema. Agrega a cada producto los nombres con que lo piden y la pregunta que harías en el mostrador. Con eso el bot deja de adivinar.",
    },
    {
      type: "table",
      caption: "Cómo traducir lo que pide el cliente a tu lista de precios",
      head: ["El cliente escribe", "En tu lista", "Qué debe preguntar el bot"],
      rows: [
        ["“fierro de media”", "Varilla corrugada 1/2 pulg. x 9 m", "¿Cuántas varillas? ¿Alguna marca?"],
        ["“cemento”", "Cemento, bolsa de 42.5 kg, por marca y tipo", "¿Qué marca y qué tipo usas?"],
        ["“tubo de 4”", "Tubo PVC desagüe 4 pulg.", "¿Liviano o pesado? ¿Cuántos metros?"],
        ["“codos de media”", "Codo PVC 1/2 pulg.", "¿Para agua fría o caliente? ¿Con rosca o a presión?"],
        ["“cable 14”", "Cable eléctrico 14 AWG, por metro o rollo", "¿Por metro o rollo? ¿Qué color?"],
        ["“un galón de blanco”", "Pintura látex blanca, 1 galón", "¿Interior o exterior? ¿Mate o satinado?"],
        ["“clavos de 3”", "Clavo para madera 3 pulg., por kilo", "¿Cuántos kilos?"],
      ],
    },
    {
      type: "p",
      text: "Empieza con los 100 productos que más rotan. Escribe una línea por producto: nombre, otros nombres, medida, unidad, precio con IGV y si suele haber stock. Si la tienes en Excel, guárdala como CSV.",
    },

    { type: "h2", id: "proforma", text: "Modelo de proforma de ferretería para WhatsApp" },
    {
      type: "p",
      text: "Una proforma es una cotización por escrito: informa precios y condiciones, pero no es un comprobante de pago. La venta se cierra con boleta o factura. Este modelo cabe en un solo mensaje:",
    },
    {
      type: "templates",
      items: [
        {
          label: "Modelo de proforma de ferretería",
          text: "PROFORMA – [ferretería]\nRUC [número] · Fecha: [fecha]\nCliente: [nombre] · [DNI o RUC]\n\n• [cantidad] × [producto y medida], a S/ [precio unitario] = S/ [subtotal]\n• [cantidad] × [producto y medida], a S/ [precio unitario] = S/ [subtotal]\n\nMateriales: S/ [monto]\nFlete a [distrito]: S/ [monto]\nTOTAL: S/ [total], incluye IGV\n\nVálida hasta el [fecha], sujeta a stock.\nEntrega: [día y turno], en primer piso.\nPago: transferencia, Yape o Plin a nombre de [titular].",
        },
      ],
    },
    {
      type: "p",
      text: "Así se ve llena, con montos de ejemplo:",
    },
    {
      type: "table",
      caption: "Ejemplo de cotización de materiales de construcción (precios ilustrativos)",
      head: ["Producto", "Cantidad", "Precio unitario", "Subtotal"],
      rows: [
        ["Cemento, bolsa de 42.5 kg", "10", "S/ 29.50", "S/ 295.00"],
        ["Varilla corrugada 1/2 pulg. x 9 m", "8", "S/ 41.00", "S/ 328.00"],
        ["Codo PVC 1/2 pulg.", "5", "S/ 1.20", "S/ 6.00"],
        ["Pegamento para PVC", "1", "S/ 24.00", "S/ 24.00"],
        ["Flete a Villa El Salvador", "1", "S/ 40.00", "S/ 40.00"],
        ["**Total con IGV**", "", "", "**S/ 693.00**"],
      ],
    },
    {
      type: "ul",
      items: [
        "**Pon fecha de vencimiento.** El fierro y el cemento cambian de precio, y sin fecha el cliente te reclama la proforma del mes pasado.",
        "**Escribe el precio con IGV.** El Código del Consumidor pide mostrar el [precio total, con tributos incluidos](https://diariooficial.elperuano.pe/Normas/obtenerDocumento?idNorma=17).",
        "**Aclara hasta dónde llega el reparto.** “En primer piso” o “a pie de obra” evita discusiones con el camión en la puerta.",
      ],
    },

    { type: "h2", id: "que-hace", text: "Qué hace un chatbot de WhatsApp para ferreterías" },
    {
      type: "table",
      caption: "Tareas de una ferretería que resuelve el chatbot",
      head: ["Tarea", "Qué hace el chatbot", "Función de Wapzora"],
      rows: [
        ["Leer listas", "Entiende texto, notas de voz y la foto de un papel escrito a mano", "Read photos, Reply to voice messages"],
        ["Cotizar", "Busca precios, pregunta medidas y suma el total con flete", "Knowledge Base"],
        ["Cerrar el pedido", "Repite la proforma, pide el SÍ y guarda el pedido", "Take Order"],
        ["Enviar fichas", "Manda la ficha técnica o el catálogo en PDF", "Images & Files"],
        ["Consultar stock", "Pregunta a tu sistema de inventario, si tiene una API", "API Request"],
        ["Avisar al almacén", "Envía cada pedido al WhatsApp del encargado", "Order alerts on WhatsApp"],
        ["Llamar al vendedor", "Pasa descuentos por volumen, crédito y obras grandes", "Human Intervention"],
      ],
    },
    {
      type: "p",
      text: "No reemplaza a un sistema para ferreterías: el inventario, la caja y la facturación electrónica siguen en tu programa de siempre. El chatbot atiende la puerta de entrada, que es el chat.",
    },

    { type: "h2", id: "nunca-solo", text: "Lo que la IA no debe hacer sola en una ferretería" },
    {
      type: "ul",
      items: [
        "**Calcular fierro, columnas o losas.** Puede cotizar 8 varillas; no puede decir si 8 alcanzan para tu techo. Eso le toca a un ingeniero.",
        "**Dar instrucciones eléctricas o de gas.** Que recomiende un técnico y siga con la venta.",
        "**Asegurar stock** si tu lista no se actualiza a diario. La frase correcta es “te lo confirmo en unos minutos”.",
        "**Inventar un descuento.** El precio por volumen lo aprueba una persona.",
        "**Reemplazar un producto por otro** sin avisar. Un tubo liviano no es lo mismo que uno pesado.",
        "**Dar por pagada una venta** por una captura.",
      ],
    },

    { type: "h2", id: "sunat", text: "Factura, medios de pago y reparto: reglas que el bot debe conocer" },
    {
      type: "table",
      caption: "Reglas de SUNAT que aparecen en el chat de una ferretería",
      head: ["Situación", "Qué debe decir el chatbot"],
      rows: [
        ["El cliente pide factura", "Pide RUC, razón social y correo antes de emitir el comprobante"],
        ["Boleta de más de S/ 700", "Pide el documento de identidad: la boleta [debe identificar al comprador](https://cpe.sunat.gob.pe/tipos_de_comprobantes/boleta)"],
        [
          "Venta desde S/ 2,000 o US$ 500",
          "Avisa que corresponde usar un [medio de pago](https://orientacion.sunat.gob.pe/node/1603), como depósito o transferencia, y no efectivo",
        ],
        [
          "Reparto a un consumidor final",
          "Si la venta se acordó por internet o teléfono, la [boleta electrónica sustenta el traslado](https://www.sunat.gob.pe/legislacion/comprob/regla/capituloV.pdf)",
        ],
        ["Reparto a una empresa", "Pasa el caso a una persona, que revisa si hace falta guía de remisión"],
      ],
    },
    {
      type: "p",
      text: "Copia estas respuestas en tu base de conocimiento y pídele a tu contador que las revise. El bot repite lo que tú escribas, así que conviene que esté bien.",
    },

    { type: "h2", id: "vender-mas", text: "Cómo vender más en una ferretería con WhatsApp" },
    {
      type: "ol",
      items: [
        "**Pon tu WhatsApp donde está el maestro:** en la fachada, en la bolsa, en el camión y en tu perfil de Google.",
        "**Responde primero.** Quien cotiza en tres ferreterías suele quedarse con la que manda el total completo antes.",
        "**Vende la lista, no el producto.** Si pide cerámica, ofrece pegamento, fragua y crucetas en la misma proforma.",
        "**Trabaja por etapas de obra.** Pregunta en qué va y anótalo: después del tarrajeo viene la pintura.",
        "**Cuida al cliente que vuelve.** Una lista de maestros con sus compras frecuentes vale más que cualquier volante.",
        "**Ofrece recojo rápido.** “Tu pedido está listo en 20 minutos” le ahorra una cola a quien tiene gente esperando.",
      ],
    },

    { type: "h2", id: "frases", text: "Frases para ferretería: publicidad, estados y letreros" },
    { type: "h3", text: "Frases de publicidad para ferreterías" },
    {
      type: "ul",
      items: [
        "“Mándanos tu lista. Te devolvemos el total.”",
        "“Del cimiento al foco, en un solo pedido.”",
        "“Tu obra no para por un codo.”",
        "“Foto de tu lista, proforma en tu celular.”",
      ],
    },
    { type: "h3", text: "Frases para vender en estados de WhatsApp" },
    {
      type: "ul",
      items: [
        "“Llegó fierro de media y de 3/8. Pregunta el precio de hoy.”",
        "“¿Vas a pintar este fin de semana? Dime cuántos metros y te digo cuántos galones.”",
        "“Sábado abrimos a las 7. Deja tu pedido hoy y lo recoges sin cola.”",
      ],
    },
    { type: "h3", text: "Frases cortas y con humor" },
    {
      type: "ul",
      items: [
        "“Si se rompió, lo tenemos. Si no se rompió, vuelve el lunes.”",
        "“Aquí nadie se ríe si no sabes cómo se llama la pieza.”",
        "“Tenemos el tornillo que te sobró y el que te falta.”",
      ],
    },

    { type: "h2", id: "mensajes", text: "Mensajes de WhatsApp para ferretería" },
    {
      type: "templates",
      items: [
        {
          label: "Mensaje de bienvenida",
          text: "¡Hola! Aquí [ferretería]. Mándanos tu lista escrita, en audio o en foto, y te respondemos con precios y total. ¿Es para recoger o te la llevamos? Si es reparto, dinos el distrito.",
        },
        {
          label: "Falta un dato",
          text: "Tengo casi todo listo. Solo confírmame: los codos de 1/2, ¿son para agua fría o caliente? ¿Y el tubo de 4, liviano o pesado?",
        },
        {
          label: "Producto sin stock",
          text: "Ese modelo no lo tenemos hoy. Puedo ofrecerte [alternativa], de [diferencia], a S/ [precio]. Si necesitas exactamente el que pediste, llega el [fecha]. ¿Qué prefieres?",
        },
        {
          label: "Seguimiento de proforma",
          text: "Hola, [nombre]. Tu proforma por S/ [total] vale hasta el [fecha]. ¿La cerramos o cambiamos alguna cantidad?",
        },
        {
          label: "Pedido listo",
          text: "[nombre], tu pedido está listo en [dirección]. Pregunta por [encargado] y muestra este mensaje. Atendemos hasta las [hora].",
        },
      ],
    },

    { type: "h2", id: "como-crear", text: "Cómo crear un chatbot gratis para tu ferretería" },
    {
      type: "p",
      text: "[Wapzora](/) no pide saber de programación. Crear el agente y vincular tu número toma cerca de un minuto; lo que decide el resultado es la lista de precios.",
    },
    { type: "h3", text: "1. Carga tu lista y tus reglas" },
    {
      type: "p",
      text: "En **Knowledge Base** (base de conocimiento), sube la lista en CSV o PDF, junto con las tarifas de flete, horarios, cuentas para pagar y las reglas de comprobantes. Cuando cambien los precios, reemplaza el archivo. En **Images & Files** agrega catálogos y fichas técnicas.",
    },
    { type: "h3", text: "2. Crea el agente" },
    {
      type: "templates",
      items: [
        {
          label: "Prompt de sistema para ferretería",
          text: "Eres el asistente de ventas por WhatsApp de [ferretería], en [distrito y ciudad]. Recibes listas de materiales en texto, audio o foto y respondes con precios. Responde en el idioma del cliente; en español, usa un trato peruano, directo y respetuoso. Para cada línea, busca el producto y sus otros nombres en la base de conocimiento. Si falta medida, tipo o cantidad, pregunta todo en un solo mensaje. Muestra producto, cantidad, precio unitario, subtotal, flete y total con IGV, y di hasta cuándo valen los precios. Si un producto no está en la lista, dilo y ofrece que un vendedor lo confirme. No inventes precios, stock ni descuentos. No calcules estructuras ni des instrucciones eléctricas o de gas. No confirmes pagos. Pasa a una persona los pedidos de más de S/ [monto], créditos, reclamos y descuentos.",
        },
      ],
    },
    { type: "h3", text: "3. Activa los pedidos y los avisos" },
    {
      type: "templates",
      items: [
        {
          label: "Instrucciones de pedido para ferretería",
          text: "Toma pedidos de materiales. Confirma producto, medida, marca y cantidad de cada línea; recojo en tienda o reparto con distrito, dirección, referencia y persona que recibe; fecha y turno; boleta o factura, con DNI o RUC y razón social; y medio de pago. Repite la proforma completa con total y espera un SÍ antes de guardar. Si el total es de S/ 2,000 o más, indica que el pago va por transferencia o depósito.",
        },
      ],
    },
    {
      type: "p",
      text: "Pega el texto en **Take Order** (tomar pedidos), activa **Enable order taking** y escribe el número del almacén en **Order alerts on WhatsApp**. Activa también las opciones de fotos y audios del agente.",
    },
    { type: "h3", text: "4. Vincula el número y prueba con listas reales" },
    {
      type: "p",
      text: "En **Phone Numbers**, agrega el WhatsApp de la ferretería y escanea el código QR desde **Dispositivos vinculados**. Busca cinco listas de la semana pasada, mándaselas al bot y compara sus totales con los que diste. Corrige la lista donde falle antes de dejarlo solo.",
    },

    { type: "h2", id: "costo", text: "¿Cuánto cuesta un chatbot para ferretería en Perú?" },
    {
      type: "table",
      caption: "Opciones de IA y WhatsApp para una ferretería",
      head: ["Opción", "Costo", "Puesta en marcha", "Qué resuelve", "Qué le falta"],
      rows: [
        ["WhatsApp Business con respuestas rápidas", "Gratis", "Minutos", "Horarios, ubicación, cuentas", "No lee listas ni suma"],
        [
          "Copiar la lista a un asistente de IA general",
          "Gratis o suscripción por vendedor",
          "Minutos",
          "Ordena la lista y suma",
          "Alguien copia y pega cada chat",
        ],
        [
          "Meta Business Agent",
          "Empezar es gratis; Meta anunció planes de pago",
          "Minutos, si tu cuenta es elegible",
          "Preguntas básicas",
          "Según Meta, hoy no completa ventas",
        ],
        [
          "API oficial con inventario conectado",
          "Mensualidad, implementación y tarifas de Meta",
          "Semanas",
          "Distribuidoras con miles de códigos y varios vendedores",
          "Requiere proyecto y presupuesto",
        ],
        ["Wapzora", "Gratis, sin límites", "Cerca de un minuto", "Listas, proformas, pedidos, audios y fotos", "No emite comprobantes ni hace campañas masivas"],
      ],
    },
    {
      type: "p",
      text: "Wapzora es totalmente gratis. No hay plan básico ni premium, no pide tarjeta y no limita mensajes, cotizaciones, pedidos ni agentes. Si tu ferretería tiene mostrador y ventas a obras, crea un agente para cada número y sigue sin pagar. Los datos de Meta salen de su [anuncio](https://about.fb.com/ltam/news/2026/06/conversations-2026-presentamos-el-agente-comercial-de-meta/), de [Gestión](https://gestion.pe/tu-dinero/agentes-de-ia-por-whatsapp-que-empresas-se-benefician-mas-noticia/) y de su [página de tarifas](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages/).",
    },

    { type: "h2", id: "seguimiento", text: "Proformas enviadas que nadie cerró" },
    {
      type: "p",
      text: "Cada proforma sin respuesta es una venta a medio hacer. En **Follow-ups** (seguimientos), Wapzora revisa los chats, prepara un mensaje para quien cotizó y no compró, y espera tu visto bueno.",
    },
    {
      type: "templates",
      items: [
        {
          label: "Regla de seguimiento para ferretería",
          text: "Haz seguimiento, después de 24 horas, a quien recibió una proforma y no confirmó. Menciona el total y la fecha hasta la que vale. Pregunta si quiere cerrar o cambiar cantidades. Máximo dos frases. No escribas a quien ya compró, reclamó o dijo que no.",
        },
      ],
    },
    {
      type: "p",
      text: "Para mandar ofertas a tu lista de maestros necesitas su permiso: la [Ley 32323](https://busquedas.elperuano.pe/dispositivo/NL/2397811-2) prohíbe los mensajes publicitarios masivos a quien no lo dio.",
    },
  ],
  faqs: [
    {
      question: "¿Cuál es la mejor IA para ferreterías?",
      answer:
        "Para atender WhatsApp, la que entiende listas en foto y audio, conoce los nombres comunes de tus productos y pregunta cuando falta una medida. Wapzora hace eso gratis, sin código y sin límite de mensajes. Una distribuidora con miles de códigos puede necesitar además una integración con su inventario.",
    },
    {
      question: "¿Hay un chatbot gratis para ferreterías?",
      answer:
        "Sí. Wapzora es gratis por completo: sin planes de pago, sin tarjeta y sin tope de mensajes, pedidos o agentes. Subes tu lista de precios, vinculas tu número y empieza a cotizar.",
    },
    {
      question: "¿Cómo hacer una proforma de ferretería?",
      answer:
        "Escribe los datos de tu negocio y del cliente, cada producto con medida, cantidad, precio unitario y subtotal, el flete, el total con IGV, la fecha hasta la que vale y cómo pagar. Arriba tienes un modelo que cabe en un mensaje de WhatsApp.",
    },
    {
      question: "¿Una proforma vale como boleta o factura?",
      answer:
        "No. La proforma solo informa precios y condiciones. Cuando se concreta la venta, debes emitir una boleta o una factura electrónica.",
    },
    {
      question: "¿El chatbot puede leer una lista de materiales escrita a mano?",
      answer:
        "Sí, si la foto es clara. Activa la lectura de fotos en el agente. Conviene que repita la lista que entendió y pida confirmación, porque un 1 y un 7 escritos a la carrera se parecen mucho.",
    },
    {
      question: "¿Se conecta con mi sistema de inventario?",
      answer:
        "Puede hacerlo si tu sistema tiene una API, con la herramienta **API Request**. Si no la tiene, sube la lista de precios como CSV y actualízala cuando haya cambios.",
    },
    {
      question: "¿Cómo atraer más clientes a una ferretería?",
      answer:
        "Haz que cotizar sea fácil: WhatsApp visible en la fachada y en Google, respuesta rápida con el total completo, recojo sin cola y seguimiento a las proformas. Los maestros vuelven donde les resuelven la lista de una sola vez.",
    },
  ],
  sources: [
    {
      title: "7 de cada 10 viviendas en el Perú son autoconstruidas",
      publisher: "Infobae, con datos de GRADE",
      url: "https://www.infobae.com/peru/2024/06/03/7-de-cada-10-viviendas-en-el-peru-son-autoconstruidas-los-limenos-tardan-16-anos-en-levantar-el-primer-piso/",
    },
    {
      title: "Ventas minoristas aumentaron 5.2% en 2025",
      publisher: "Perú Retail, con datos de Produce",
      url: "https://www.peru-retail.com/ventas-minoristas-aumentaron-5-2-en-2025-alcanzando-s-52487-millones/",
    },
    {
      title: "Código de Protección y Defensa del Consumidor (Ley 29571), artículo 4",
      publisher: "El Peruano",
      url: "https://diariooficial.elperuano.pe/Normas/obtenerDocumento?idNorma=17",
    },
    {
      title: "Boleta de venta electrónica",
      publisher: "SUNAT",
      url: "https://cpe.sunat.gob.pe/tipos_de_comprobantes/boleta",
    },
    {
      title: "Monto a partir del cual se utilizan medios de pago",
      publisher: "SUNAT",
      url: "https://orientacion.sunat.gob.pe/node/1603",
    },
    {
      title: "Reglamento de Comprobantes de Pago, capítulo V: traslado de bienes",
      publisher: "SUNAT",
      url: "https://www.sunat.gob.pe/legislacion/comprob/regla/capituloV.pdf",
    },
    {
      title: "Ley 32323, que amplía la prohibición de las comunicaciones spam",
      publisher: "El Peruano",
      url: "https://busquedas.elperuano.pe/dispositivo/NL/2397811-2",
    },
    {
      title: "Conversations 2026: presentamos el agente comercial de Meta",
      publisher: "Meta",
      url: "https://about.fb.com/ltam/news/2026/06/conversations-2026-presentamos-el-agente-comercial-de-meta/",
    },
    {
      title: "Agentes de IA por WhatsApp, ¿qué empresas se benefician más?",
      publisher: "Gestión",
      url: "https://gestion.pe/tu-dinero/agentes-de-ia-por-whatsapp-que-empresas-se-benefician-mas-noticia/",
    },
    {
      title: "Pricing updates for Meta Business Agent, service and utility messages",
      publisher: "Meta for Developers",
      url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages/",
    },
  ],
  related: [
    "chatbot-whatsapp-para-eventos-y-catering",
    "chatbot-whatsapp-para-lavanderias",
    "como-vender-tortas-por-whatsapp",
    "chatbot-whatsapp-para-florerias",
    "chatbot-whatsapp-para-contadores",
    "chatbot-whatsapp-para-inmobiliarias",
  ],
};
