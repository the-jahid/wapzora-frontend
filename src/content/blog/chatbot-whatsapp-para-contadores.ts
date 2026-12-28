import type { Post } from "./types";

export const chatbotWhatsappParaContadores: Post = {
  slug: "chatbot-whatsapp-para-contadores",
  lang: "es-MX",
  title: "Chatbot para contadores: IA en WhatsApp para despachos contables en México",
  seoTitle: "Chatbot para contadores: WhatsApp con IA gratis",
  description:
    "IA para contadores en México: un chatbot gratis atiende el WhatsApp de tu despacho con fechas del SAT, documentos y facturas. Con mensajes listos.",
  section: "Despachos contables",
  keywords: [
    "chatbot para contadores",
    "ia para contadores",
    "ia para contadores méxico",
    "ia para despachos contables",
    "chatbot contable",
    "whatsapp para contadores",
    "asistente virtual para contadores",
    "ia para contadores gratis",
    "mensaje para clientes de despacho contable",
    "mejor ia para contadores",
    "ia para contadores públicos",
    "whatsapp business para contadores",
  ],
  about: [
    { name: "WhatsApp", sameAs: "https://es.wikipedia.org/wiki/WhatsApp" },
    { name: "Bot conversacional", sameAs: "https://es.wikipedia.org/wiki/Bot_conversacional" },
    { name: "Contador público", sameAs: "https://es.wikipedia.org/wiki/Contador_p%C3%BAblico" },
    { name: "Contabilidad", sameAs: "https://es.wikipedia.org/wiki/Contabilidad" },
    {
      name: "Servicio de Administración Tributaria",
      sameAs: "https://es.wikipedia.org/wiki/Servicio_de_Administraci%C3%B3n_Tributaria",
    },
  ],
  published: "2026-12-20",
  updated: "2026-12-28",
  answer:
    "Un chatbot para contadores atiende el WhatsApp del despacho: contesta las dudas que se repiten sobre fechas, documentos y facturas, registra a los prospectos con su giro y su régimen, y le pasa al contador lo que pide criterio profesional. No calcula impuestos ni pide contraseñas del SAT. Con Wapzora, un creador de chatbots con IA para WhatsApp, gratis y sin código, se configura en cerca de un minuto.",
  takeaways: [
    "Unas 470 mil personas trabajan como contadores y auditores en México (Data México, primer trimestre de 2026). Contestar rápido y claro es una forma barata de distinguirte.",
    "Las fechas se repiten: pagos mensuales a más tardar el día 17, anual de personas morales en los tres meses siguientes al cierre y anual de personas físicas en abril. Son perfectas para automatizar.",
    "El bot nunca debe pedir la contraseña del SAT ni la e.firma. Prodecon recomienda no dárselas a terceros.",
    "Condicionar una factura a la Constancia de Situación Fiscal es una infracción, con multas de $21,420 a $122,440.",
    "Wapzora es gratis y sin código: contesta con los documentos que escribiste tú, no con lo que encuentre en internet.",
  ],
  body: [
    { type: "h2", id: "que-es", text: "¿Qué es un chatbot contable?" },
    {
      type: "p",
      text: "Es un asistente de recepción en el WhatsApp del despacho. Contesta preguntas generales con la información que tú escribiste, pide los datos de un prospecto, recibe solicitudes de clientes y avisa al contador cuando algo es urgente. No es un “contador automático”: informa y organiza, y tú decides.",
    },
    {
      type: "p",
      text: "Con IA entiende mensajes como “¿cuándo toca lo del IVA?”, “me acaba de llegar algo del SAT”, “quiero darme de alta pero no sé en qué régimen” o un audio de dos minutos. Los dos primeros los contesta o los escala según tus reglas; el tercero lo registra como prospecto.",
    },

    { type: "h2", id: "por-que", text: "Por qué un despacho contable necesita un chatbot en WhatsApp" },
    {
      type: "p",
      text: "El trabajo del despacho llega en oleadas, y los mensajes también: los días previos al 17 de cada mes, el cierre de marzo y todo abril. Justo cuando menos tiempo tienes, más gente pregunta lo mismo. Con [unas 470 mil personas ocupadas como contadores y auditores](https://www.economia.gob.mx/datamexico/es/profile/occupation/contadores-y-auditores) en el país, el cliente que no recibe respuesta tiene a quién más escribirle.",
    },
    {
      type: "ul",
      items: [
        "**Menos interrupciones.** Fechas, horarios, requisitos y datos para facturar se contestan solos.",
        "**Prospectos registrados.** En temporada de anual, cada persona que pregunta queda guardada con su caso.",
        "**Alertas a tiempo.** Un “me llegó un requerimiento” te avisa en el momento, no cuando revisas el celular en la noche.",
        "**Todo por escrito.** Lo que se pidió y cuándo se pidió queda en la conversación.",
      ],
    },

    { type: "h2", id: "fechas-sat", text: "Fechas del SAT que el chatbot puede contestar en 2027" },
    {
      type: "table",
      caption: "Obligaciones frecuentes y su plazo según la ley",
      head: ["Obligación", "Plazo", "Fundamento"],
      rows: [
        [
          "Pago mensual o provisional de ISR",
          "A más tardar el día 17 del mes siguiente",
          "LISR, arts. [14](https://mley.mx/LISR/articulo/14/), [106](https://mley.mx/LISR/articulo/106/) y [113-E](https://mley.mx/LISR/articulo/113-e/)",
        ],
        [
          "Anual de personas morales, ejercicio 2026",
          "Tres meses después del cierre: 31 de marzo de 2027",
          "LISR, [art. 76](https://mley.mx/LISR/articulo/76/)",
        ],
        ["Anual de personas físicas, ejercicio 2026", "Abril de 2027", "LISR, [art. 150](https://mley.mx/LISR/articulo/150/)"],
        [
          "Plazo que vence en día inhábil",
          "Pasa al siguiente día hábil; el 17 de enero de 2027 es domingo, así que se recorre al lunes 18",
          "CFF, [art. 12](https://mley.mx/CFF/articulo/12/)",
        ],
      ],
    },
    {
      type: "p",
      text: "Usa la tabla como base y ajústala a tus clientes: la Resolución Miscelánea, los decretos y algunos regímenes cambian plazos. Revísala cada mes y súbela otra vez. El bot repite lo que dice tu documento, así que un documento viejo da respuestas viejas.",
    },

    { type: "h2", id: "que-hace", text: "Qué hace un chatbot para contadores" },
    {
      type: "table",
      caption: "Tareas de un despacho contable que resuelve el chatbot",
      head: ["Tarea", "Qué hace el chatbot", "Función de Wapzora"],
      rows: [
        ["Dudas generales", "Contesta fechas, servicios, horarios y requisitos con tus documentos", "Knowledge Base"],
        ["Listas de documentos", "Envía el PDF con lo que necesitas para cada trámite", "Images & Files"],
        ["Prospectos nuevos", "Registra nombre, giro, régimen, qué necesita y urgencia", "Take Order"],
        ["Recibir archivos", "Manda el enlace a tu carpeta segura para XML y estados de cuenta", "Send Text"],
        ["Datos para facturar", "Pide RFC, nombre, régimen, código postal y uso del CFDI", "Take Order"],
        ["Notas de voz", "Transcribe el audio y contesta por escrito", "Reply to voice messages"],
        ["Documentos pendientes", "Prepara un recordatorio para quien quedó de mandar algo en el chat", "Follow-ups"],
        ["Avisar al contador", "Requerimientos, cartas invitación, multas, auditorías y quejas", "Human Intervention"],
      ],
    },

    { type: "h2", id: "nunca-solo", text: "Lo que el chatbot de un despacho contable nunca debe hacer" },
    {
      type: "ul",
      items: [
        "**Pedir la contraseña del SAT, la e.firma o sus archivos.** [Prodecon recomienda](https://www.elcontribuyente.mx/2024/04/recomiendan-no-proporcionar-la-firma-electronica-a-terceros/) no dárselas a terceras personas, porque con ellas se puede facturar, declarar o pedir devoluciones a nombre del contribuyente.",
        "**Calcular impuestos o recomendar un régimen.** “¿Me conviene el RESICO?” se contesta con una consulta, no con un mensaje automático.",
        "**Interpretar un aviso del SAT.** Registra qué llegó, la fecha y por dónde, y llama al contador.",
        "**Prometer una devolución** o su monto.",
        "**Dar información de un cliente** sin que una persona confirme quién escribe. Un número de WhatsApp no es una identificación.",
        "**Exigir la Constancia de Situación Fiscal para facturar.** El [Código Fiscal (art. 83, fracción IX)](https://mley.mx/CFF/articulo/83/) lo considera infracción, con [multa de $21,420 a $122,440](https://expansion.mx/finanzas-personales/2026/01/22/constancia-situacion-fiscal-facturar-sat) la primera vez y cierre de 3 a 15 días en caso de reincidencia.",
      ],
    },
    {
      type: "note",
      title: "“Me llegó un mensaje del SAT”",
      text: "Agrega esta respuesta a tu base. El SAT recuerda que [se comunica por canales institucionales](https://expansion.mx/economia/2026/04/04/el-sat-pide-usar-canales-oficiales-para-evitar-fraudes), como el Buzón Tributario y su portal, y que no pide información confidencial por mensajes directos ni llamadas. El bot puede pedirle al cliente que no abra el enlace, que mande una captura y que espere a su contador.",
    },

    { type: "h2", id: "datos-personales", text: "Secreto profesional y datos personales" },
    {
      type: "p",
      text: "El despacho maneja ingresos, deudas y nóminas, y eso pide más cuidado que un chat normal. La [ley de datos personales de 2025](https://www.ordenjuridico.gob.mx/Documentos/Federal/html/wo125102.html) exige mostrar un aviso de privacidad simplificado cuando recabas datos por medios electrónicos, y consentimiento expreso para los datos financieros o patrimoniales. La [ley de profesiones de la Ciudad de México (art. 36)](https://mley.mx/208_190118/articulo/36/) obliga además a todo profesionista a guardar el secreto de los asuntos de sus clientes.",
    },
    {
      type: "ul",
      items: [
        "Pon el enlace a tu aviso de privacidad en el saludo.",
        "Pide en el chat solo lo necesario para ubicar el caso: nombre, giro, régimen y qué necesita.",
        "Recibe XML, estados de cuenta y nóminas en una carpeta con contraseña, no como archivos sueltos en WhatsApp.",
        "Limita quién del despacho puede ver las conversaciones.",
      ],
    },

    { type: "h2", id: "como-crear", text: "Cómo crear un chatbot gratis para tu despacho contable" },
    {
      type: "p",
      text: "[Wapzora](/) es un creador de chatbots con IA para WhatsApp, gratis y sin código. Usa el número que tus clientes ya tienen guardado, sin API ni línea nueva. Crear el agente y vincular el número toma cerca de un minuto. Lo importante es lo que le das a leer.",
    },
    { type: "h3", text: "Paso 1: Escribe tu documento de preguntas frecuentes" },
    {
      type: "p",
      text: "Busca en tu WhatsApp las 30 preguntas que más se repiten y contéstalas una por una, como se las contestarías a un cliente. Incluye:",
    },
    {
      type: "ul",
      items: [
        "La tabla de fechas de arriba, con los regímenes que atiendes.",
        "Servicios y qué incluye cada uno: contabilidad mensual, nómina, alta en el RFC, declaraciones atrasadas.",
        "Documentos que necesitas para cada trámite.",
        "Qué contestas tú y en cuánto tiempo, y en qué horario.",
        "Cómo se entregan los archivos y cómo se paga.",
      ],
    },
    { type: "h3", text: "Paso 2: Crea la base de conocimiento y el agente" },
    {
      type: "p",
      text: "Abre **Knowledge Base** (base de conocimiento), crea una base y sube el documento en PDF, Word o texto. En **Images & Files** agrega tus listas de documentos. Después, en **Chat Agents** (agentes de chat), crea un agente, conéctale la base y pega este prompt:",
    },
    {
      type: "templates",
      items: [
        {
          label: "Prompt de sistema para despacho contable",
          text: "Eres el asistente de WhatsApp de [nombre del despacho], despacho contable en [ciudad]. Contesta dudas generales sobre fechas, servicios, requisitos, facturación y horarios solo con la base de conocimiento, en español de México, de usted, con mensajes cortos y claros. Si la respuesta depende del caso, di que el contador la revisa y registra la solicitud. No calcules impuestos, no recomiendes un régimen fiscal, no interpretes avisos del SAT y no prometas devoluciones. Nunca pidas la contraseña del SAT, la e.firma, NIP bancarios ni la Constancia de Situación Fiscal como requisito. Para archivos, envía el enlace de la carpeta segura. No des información de ningún cliente; si alguien pregunta por un expediente, di que el contador lo contacta. Si mencionan un requerimiento, una carta invitación, una multa, una auditoría, un embargo o una cuenta bloqueada, llama a una persona de inmediato.",
        },
      ],
    },
    { type: "h3", text: "Paso 3: Registra prospectos y solicitudes" },
    {
      type: "p",
      text: "En el agente, abre **Take Order** (tomar pedidos): sirve también para registrar solicitudes. Escribe las **Order instructions** (instrucciones), activa **Enable order taking** y pon tu número en **Order alerts on WhatsApp**.",
    },
    {
      type: "templates",
      items: [
        {
          label: "Instrucciones para registrar prospectos",
          text: "Registra solicitudes de servicio, tratando de usted a la persona. Pide, una cosa a la vez: nombre, si es persona física o moral, giro, régimen fiscal si lo sabe, qué necesita (contabilidad mensual, nómina, alta en el RFC, declaración anual, declaraciones atrasadas u otro), ciudad, si hay una fecha límite o un aviso del SAT, y mejor horario para la llamada. No pidas RFC, contraseñas ni documentos en esta etapa. Repite el resumen y pide que la persona responda SÍ antes de guardar. Di que el contador responde en [tiempo de respuesta].",
        },
      ],
    },
    { type: "h3", text: "Paso 4: Define las urgencias" },
    {
      type: "p",
      text: "En **Human Intervention** (intervención humana), describe cuándo te debe buscar: “Menciona un requerimiento, una carta invitación, una multa, una auditoría, un embargo, un sello digital restringido o se queja”. Pon el número del contador responsable y, si quieres terminar tú la conversación, activa **Turn the AI off for that customer after calling a person**.",
    },
    { type: "h3", text: "Paso 5: Conecta el número y prueba" },
    {
      type: "p",
      text: "En **Phone Numbers**, agrega el número del despacho y escanea el código QR desde **Dispositivos vinculados** en el celular. Prueba con preguntas difíciles: “¿cuánto me toca pagar?”, “te paso mi contraseña”, “¿me mandas la declaración de mi socio?”. En las tres, el bot debe negarse con cortesía y avisarte.",
    },
    {
      type: "note",
      title: "Cuida la conexión en vacaciones",
      text: "El agente contesta aunque el celular del despacho esté apagado. Pero si pasa [más de 14 días sin usarse](https://faq.whatsapp.com/647349420360876), WhatsApp cierra la sesión de los dispositivos vinculados. En diciembre y Semana Santa, abre WhatsApp en ese celular de vez en cuando.",
    },

    { type: "h2", id: "declaracion-anual", text: "Prepara tu WhatsApp para la declaración anual 2027" },
    {
      type: "ol",
      items: [
        "**Enero:** actualiza fechas, honorarios y requisitos en la base, y prueba el bot con las preguntas del año pasado.",
        "**Febrero:** agrega la lista de documentos para personas morales y el enlace a tu carpeta segura.",
        "**Marzo:** cierra las anuales de personas morales. Sube las preguntas de personas físicas: deducciones personales, quién está obligado y cómo se pide una devolución.",
        "**Abril:** revisa **Orders** todos los días y llama primero a quien tiene fecha límite.",
        "**Mayo:** pide reseñas y ofrece la contabilidad mensual a quienes solo hicieron su anual.",
      ],
    },

    { type: "h2", id: "mensajes", text: "Mensajes de WhatsApp para clientes de un despacho contable" },
    {
      type: "p",
      text: "Sirven como respuestas rápidas de WhatsApp Business o como ejemplo de tono para el chatbot. Cambia lo que está entre [corchetes].",
    },
    {
      type: "templates",
      items: [
        {
          label: "Mensaje de bienvenida",
          text: "Buenos días, gracias por escribir a [despacho]. ¿Ya es cliente o busca un contador? Cuénteme en qué le ayudo: fechas, facturas, nómina o una consulta nueva. Aviso de privacidad: [link]",
        },
        {
          label: "Solicitud de documentos del mes",
          text: "Hola, [nombre]. Para presentar su declaración de [mes] nos falta: [lista]. Súbalo aquí antes del [fecha]: [link de la carpeta segura]. Si no hubo movimientos, avíseme también, por favor.",
        },
        {
          label: "Aviso de pago",
          text: "Hola, [nombre]. Ya está lista su declaración de [mes]. La línea de captura vence el [fecha]; se la envío por [canal acordado]. Cuando pague, mándeme el comprobante para su expediente.",
        },
        {
          label: "Datos para facturar",
          text: "Para emitir su factura necesito: RFC, nombre o razón social como aparece en el SAT, régimen fiscal, código postal, uso del CFDI y correo. No es necesario enviar su Constancia de Situación Fiscal.",
        },
        {
          label: "Prospecto de declaración anual",
          text: "Gracias por escribir, [nombre]. Para su declaración anual, dígame: ¿tiene sueldo, honorarios, renta u otro ingreso?, ¿tuvo más de un patrón en 2026? y ¿tiene facturas de gastos médicos, colegiaturas o intereses hipotecarios? Con eso, [contador] le dice qué sigue y cuánto cuesta.",
        },
        {
          label: "Mensaje sospechoso del SAT",
          text: "No abra el enlace ni comparta sus contraseñas. El SAT avisa por el Buzón Tributario. Mándeme una captura y [contador] lo revisa hoy mismo.",
        },
        {
          label: "Fuera de horario",
          text: "Gracias por su mensaje. Nuestro horario es de [días] de [hora] a [hora]. Si recibió un requerimiento o tiene una fecha límite hoy, escriba URGENTE y le avisamos al contador.",
        },
        {
          label: "Contraseña recibida por error",
          text: "Por su seguridad, borre ese mensaje y cambie su contraseña en el portal del SAT. No la necesitamos por WhatsApp. [Contador] le explica la forma segura de trabajar su declaración.",
        },
      ],
    },
    {
      type: "p",
      text: "Para los pendientes, **Follow-ups** (seguimientos) revisa las conversaciones recientes y prepara un recordatorio para quien cumple tu regla, por ejemplo: “Escribe, después de 3 días, a quien quedó de mandar un documento en el chat y no lo ha hecho; menciona cuál falta y la fecha”. Tú apruebas cada mensaje. Wapzora no manda recordatorios masivos a toda tu lista de clientes.",
    },
    {
      type: "p",
      text: "¿Llevas la contabilidad de comercios? Compárteles las guías para [recibir pedidos en un restaurante](/blog/chatbot-whatsapp-para-restaurantes) y para [vender ropa por WhatsApp](/blog/como-vender-ropa-por-whatsapp): explican qué datos pedir para facturar y cómo confirmar una transferencia.",
    },

    { type: "h2", id: "ia-gratis", text: "IA para contadores gratis: qué usar para cada tarea" },
    {
      type: "p",
      text: "Ninguna herramienta gratis hace todo el trabajo de un despacho. Lo que sí puedes hacer es combinar tres y dejar cada una en lo suyo:",
    },
    {
      type: "table",
      caption: "IA gratis para un despacho contable",
      head: ["Tarea", "Herramienta", "Lo que debes cuidar"],
      rows: [
        [
          "Contestar a clientes en WhatsApp",
          "Wapzora, gratis, con los documentos de tu despacho",
          "Que no calcule impuestos ni opine sobre un caso",
        ],
        [
          "Redactar correos, avisos y explicaciones",
          "Versión gratuita de ChatGPT, Claude o Gemini",
          "No pegues RFC, estados de cuenta ni CFDI de clientes",
        ],
        [
          "Entender una regla nueva",
          "El mismo asistente, y luego el DOF o el portal del SAT",
          "Que la regla exista y siga vigente",
        ],
        [
          "Ordenar datos en una hoja de cálculo",
          "Asistente general, para armar fórmulas",
          "Pruébalas con cifras inventadas primero",
        ],
        ["Contabilidad, nómina y declaraciones", "Tu software contable", "La firma y la responsabilidad son tuyas"],
      ],
    },
    { type: "h3", text: "Tres instrucciones para probar hoy en un asistente general" },
    {
      type: "templates",
      items: [
        {
          label: "Explicar algo a un cliente",
          text: "Explica en 5 frases, para el dueño de una tienda que no sabe de contabilidad, qué es [tema]. No des cifras ni fechas. Termina con lo que debe preguntarle a su contador.",
        },
        {
          label: "Pedir documentos sin sonar a regaño",
          text: "Escribe un mensaje de WhatsApp de máximo 4 líneas para pedir [documentos] antes del [fecha]. Tono amable, de usted, y di por qué urge.",
        },
        {
          label: "Revisar un aviso",
          text: "Revisa este aviso para clientes. Señala frases confusas, promesas que no debería hacer y datos que faltan. No inventes fundamentos legales: [texto]",
        },
      ],
    },
    {
      type: "p",
      text: "Para la parte de atención, el paso siguiente es [crear el chatbot de tu despacho](#como-crear). Si también llevas asuntos con abogados, la [guía para despachos jurídicos](/blog/chatbot-whatsapp-para-abogados) sigue la misma lógica.",
    },

    { type: "h2", id: "opciones", text: "Opciones y costos para automatizar el WhatsApp del despacho" },
    {
      type: "table",
      caption: "Formas de automatizar el WhatsApp de un despacho contable",
      head: ["Opción", "Costo", "Puesta en marcha", "Sirve para", "Ojo con"],
      rows: [
        [
          "Respuestas rápidas de WhatsApp Business",
          "Gratis",
          "Minutos",
          "Textos que mandas tú con un atajo",
          "Alguien tiene que estar contestando",
        ],
        [
          "Asistentes generales, como ChatGPT, Claude o Gemini",
          "Gratis o con suscripción",
          "Minutos",
          "Borradores, resúmenes y dudas internas del equipo",
          "No atienden tu WhatsApp; no subas datos de clientes sin revisar sus condiciones",
        ],
        [
          "Plataforma con la API oficial",
          "Mensualidad del proveedor más tarifas de Meta",
          "Días o semanas",
          "Firmas grandes que mandan avisos a miles de clientes",
          "Cada aviso masivo usa plantillas aprobadas y se cobra",
        ],
        [
          "Wapzora",
          "Gratis",
          "Cerca de un minuto",
          "Contadores independientes y despachos pequeños y medianos",
          "No es la API oficial: contesta a quien escribe, no hace envíos masivos",
        ],
      ],
    },
    {
      type: "p",
      text: "Si tu despacho considera la API, toma en cuenta que Meta [cobra también los mensajes de servicio desde el 1 de octubre de 2026](https://www.eleconomista.com.mx/el-empresario/whatsapp-business-cobrara-responder-clientes-negocios-aplica-20260904-831820.html), después de 1,000 gratis al mes por número. Quien solo usa la app WhatsApp Business no paga ese cobro.",
    },
  ],
  faqs: [
    {
      question: "¿Cuál es la mejor IA para contadores en México?",
      answer:
        "Depende del trabajo. Para atender clientes y prospectos por WhatsApp, Wapzora contesta con los documentos de tu despacho, gratis y sin código. Para redactar o resumir sirven asistentes generales como ChatGPT, Claude o Gemini, y para llevar la contabilidad necesitas tu software contable. En los tres casos, el contador revisa antes de entregar.",
    },
    {
      question: "¿Hay IA para contadores gratis?",
      answer:
        "Sí. Wapzora es totalmente gratis: subes tus preguntas frecuentes, creas el agente y conectas el WhatsApp del despacho en cerca de un minuto. Varios asistentes generales también tienen versión gratuita, pero no atienden tu WhatsApp.",
    },
    {
      question: "¿La IA va a reemplazar a los contadores?",
      answer:
        "Un chatbot reemplaza la parte repetitiva: fechas, requisitos y datos para facturar. El criterio, la responsabilidad ante el SAT y la confianza del cliente siguen siendo del contador. Un despacho que contesta al instante tiene más tiempo para la asesoría, que es lo que se cobra.",
    },
    {
      question: "¿Un chatbot puede calcular mis impuestos?",
      answer:
        "No debe hacerlo. Un cálculo depende del régimen, las deducciones y los comprobantes, y un error lo paga el contribuyente. El bot explica el plazo, junta los datos y le pasa el caso al contador.",
    },
    {
      question: "¿Es obligatorio dar la Constancia de Situación Fiscal para que me facturen?",
      answer:
        "No. Basta con el RFC, el nombre o razón social, el régimen fiscal y el código postal. Condicionar la factura a que entregues la constancia es una infracción del artículo 83, fracción IX, del Código Fiscal de la Federación.",
    },
    {
      question: "¿El SAT manda mensajes por WhatsApp?",
      answer:
        "Desconfía. El SAT informa que sus comunicaciones oficiales van por canales institucionales, como el Buzón Tributario y su portal, y que no pide información confidencial por mensajes directos ni llamadas. Si un mensaje trae un enlace, un cobro urgente o pide tu contraseña, no lo abras y avísale a tu contador.",
    },
    {
      question: "¿Cuánto cuesta un chatbot para un despacho contable?",
      answer:
        "Wapzora es gratis. Las plataformas con la API oficial de WhatsApp cobran una mensualidad y las tarifas de Meta por mensaje, y convienen a firmas que necesitan enviar avisos masivos con plantillas aprobadas.",
    },
    {
      question: "¿Cómo puede usar la IA un contador público?",
      answer:
        "Para contestar preguntas repetidas de clientes, redactar avisos, resumir reglas y armar fórmulas. No conviene usarla para calcular impuestos sin revisión ni pegar en ella datos de clientes. Todo lo que cite una ley se confirma en el DOF o en el portal del SAT.",
    },
  ],
  sources: [
    {
      title: "Contadores y auditores: población ocupada, primer trimestre de 2026",
      publisher: "Data México, Secretaría de Economía",
      url: "https://www.economia.gob.mx/datamexico/es/profile/occupation/contadores-y-auditores",
    },
    {
      title: "Ley del Impuesto sobre la Renta, artículo 150 (anual de personas físicas)",
      publisher: "mLey",
      url: "https://mley.mx/LISR/articulo/150/",
    },
    {
      title: "Ley del Impuesto sobre la Renta, artículo 76 (anual de personas morales)",
      publisher: "mLey",
      url: "https://mley.mx/LISR/articulo/76/",
    },
    {
      title: "Código Fiscal de la Federación, artículo 12 (plazos en días inhábiles)",
      publisher: "mLey",
      url: "https://mley.mx/CFF/articulo/12/",
    },
    {
      title: "Código Fiscal de la Federación, artículo 83 (infracciones sobre comprobantes)",
      publisher: "mLey",
      url: "https://mley.mx/CFF/articulo/83/",
    },
    {
      title: "El SAT lo aclara: no te pueden exigir la constancia de situación fiscal para facturar",
      publisher: "Expansión",
      url: "https://expansion.mx/finanzas-personales/2026/01/22/constancia-situacion-fiscal-facturar-sat",
    },
    {
      title: "Recomiendan no proporcionar la firma electrónica a terceros",
      publisher: "El Contribuyente",
      url: "https://www.elcontribuyente.mx/2024/04/recomiendan-no-proporcionar-la-firma-electronica-a-terceros/",
    },
    {
      title: "El SAT pide usar canales oficiales para evitar fraudes fiscales digitales",
      publisher: "Expansión",
      url: "https://expansion.mx/economia/2026/04/04/el-sat-pide-usar-canales-oficiales-para-evitar-fraudes",
    },
    {
      title: "Ley Federal de Protección de Datos Personales en Posesión de los Particulares (2025)",
      publisher: "Orden Jurídico Nacional",
      url: "https://www.ordenjuridico.gob.mx/Documentos/Federal/html/wo125102.html",
    },
    {
      title: "Ley Reglamentaria del Artículo 5o. Constitucional, artículo 36 (secreto profesional)",
      publisher: "mLey",
      url: "https://mley.mx/208_190118/articulo/36/",
    },
    {
      title: "WhatsApp Business cobrará por responder a clientes: ¿a qué negocios aplica y desde cuándo?",
      publisher: "El Economista",
      url: "https://www.eleconomista.com.mx/el-empresario/whatsapp-business-cobrara-responder-clientes-negocios-aplica-20260904-831820.html",
    },
    {
      title: "About linked devices on the WhatsApp Business app",
      publisher: "WhatsApp Help Center",
      url: "https://faq.whatsapp.com/647349420360876",
    },
  ],
  related: ["chatbot-whatsapp-para-abogados", "chatbot-whatsapp-para-inmobiliarias", "chatbot-whatsapp-para-restaurantes"],
};
