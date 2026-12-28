import type { Post } from "./types";

export const chatbotWhatsappParaInmobiliarias: Post = {
  slug: "chatbot-whatsapp-para-inmobiliarias",
  lang: "es-MX",
  title: "Chatbot para inmobiliarias: atiende y califica prospectos por WhatsApp con IA, gratis",
  seoTitle: "Chatbot para inmobiliarias en WhatsApp (gratis)",
  description:
    "Un chatbot para inmobiliarias contesta al momento, pregunta zona, presupuesto y crédito y anota visitas. Con embudo de ventas por WhatsApp. Gratis.",
  section: "Inmobiliarias",
  keywords: [
    "chatbot para inmobiliarias",
    "ia para inmobiliarias",
    "chatbot inmobiliario",
    "whatsapp para inmobiliarias",
    "ia para agentes inmobiliarios",
    "ia para bienes raíces",
    "agente ia para inmobiliarias",
    "crm inmobiliario gratis",
    "whatsapp business para inmobiliarias",
    "funnel whatsapp para inmobiliarias",
    "mejor ia para agentes inmobiliarios",
    "ia para ventas inmobiliarias",
  ],
  about: [
    { name: "WhatsApp", sameAs: "https://es.wikipedia.org/wiki/WhatsApp" },
    { name: "Bot conversacional", sameAs: "https://es.wikipedia.org/wiki/Bot_conversacional" },
    { name: "Agente inmobiliario", sameAs: "https://es.wikipedia.org/wiki/Agente_inmobiliario" },
    { name: "Inmueble", sameAs: "https://es.wikipedia.org/wiki/Inmueble" },
    {
      name: "Infonavit",
      sameAs: "https://es.wikipedia.org/wiki/Instituto_del_Fondo_Nacional_de_la_Vivienda_para_los_Trabajadores",
    },
  ],
  published: "2026-12-20",
  updated: "2026-12-28",
  answer:
    "Un chatbot para inmobiliarias contesta al momento a quien pregunta por una casa, un departamento o un terreno: da el precio y los datos de la ficha, pregunta zona, presupuesto y forma de pago, anota solicitudes de visita y avisa al asesor. Con Wapzora, un creador de chatbots con IA para WhatsApp, gratis y sin código, subes tus propiedades, conectas el número que ya usas y empiezas en cerca de un minuto.",
  takeaways: [
    "Entre enero y septiembre de 2026, la vivienda en México tuvo un valor promedio de avalúo de $1,977,228 y una mediana de $1,302,588, según la SHF. Dejar a un prospecto sin respuesta sale caro.",
    "Cinco preguntas bastan para calificar: operación, zona, presupuesto, forma de pago y fecha. El asesor recibe el resumen y llama.",
    "La NOM-247 exige información veraz, comprobable y clara. El bot da solo lo que dice la ficha, sin superlativos ni promesas.",
    "En la Ciudad de México está prohibido negar vivienda por tener hijos o mascotas. El bot no debe filtrar a nadie por eso.",
    "Wapzora es gratis y sin código. Toma solicitudes de visita para que el asesor las confirme; no sustituye a tu CRM.",
  ],
  body: [
    { type: "h2", id: "que-es", text: "¿Qué es un chatbot inmobiliario?" },
    {
      type: "p",
      text: "Es un asistente que atiende el WhatsApp de la inmobiliaria o del asesor. Contesta si la propiedad sigue disponible, manda la ficha con fotos, explica qué créditos se aceptan, hace las preguntas para calificar y deja lista la visita para que una persona la confirme.",
    },
    {
      type: "p",
      text: "Con IA, entiende mensajes como los que llegan de un portal o un anuncio: “hola info”, “¿la de Zapopan acepta Infonavit?”, “busco depa de 2 recámaras hasta 14 mil, para febrero”. También entiende notas de voz. Les sirve igual a asesores independientes, agencias, desarrolladoras y administradores de rentas.",
    },

    { type: "h2", id: "por-que", text: "Por qué las inmobiliarias contestan WhatsApp con IA" },
    {
      type: "p",
      text: "Quien busca casa suele escribir a varios anuncios en la misma tarde, y casi siempre cuando el asesor está en una visita o ya cerró la oficina. Cada respuesta tardía es dinero: la [Sociedad Hipotecaria Federal](https://www.gob.mx/shf/prensa/indice-shf-de-precios-de-la-vivienda-en-mexico-tercer-trimestre-de-2026?idiom=es) reporta un valor promedio de avalúo de $1,977,228 por vivienda entre enero y septiembre de 2026, con un alza acumulada de 7.6%.",
    },
    {
      type: "ul",
      items: [
        "**Responde en segundos** por la noche, en fin de semana y durante las visitas.",
        "**Filtra curiosos** sin ser grosero: pregunta lo necesario y sigue con quien tiene presupuesto y fecha.",
        "**Contesta lo repetido:** precio, ubicación aproximada, metros, mantenimiento, requisitos para rentar y créditos que se aceptan.",
        "**Guarda cada prospecto** con nombre, teléfono y lo que busca, en lugar de perderlo entre chats.",
      ],
    },

    { type: "h2", id: "calificar", text: "Las 5 preguntas para calificar a un prospecto inmobiliario" },
    {
      type: "table",
      caption: "Qué pregunta el bot y para qué le sirve al asesor",
      head: ["Pregunta", "Para qué sirve", "Ejemplo de respuesta"],
      rows: [
        ["¿Buscas comprar o rentar?", "Separa dos procesos con requisitos distintos", "Comprar, es mi primera casa"],
        ["¿En qué zona o colonia?", "Descarta propiedades que no le sirven", "Zapopan o Tlajomulco"],
        ["¿Qué presupuesto tienes?", "Evita visitas fuera de rango", "Hasta 2.3 millones"],
        [
          "¿Cómo piensas pagar?",
          "Infonavit, Fovissste, crédito bancario o contado; en renta, aval, fiador o póliza jurídica",
          "Infonavit más ahorro",
        ],
        ["¿Para cuándo?", "Ordena a quién llamar primero", "Antes de marzo"],
      ],
    },
    {
      type: "p",
      text: "Haz una pregunta por mensaje, no un cuestionario. Y deja fuera hijos, mascotas, estado civil, nacionalidad, religión o salud: no sirven para encontrar una casa y usarlos para descartar a alguien puede ser discriminación.",
    },

    { type: "h2", id: "que-hace", text: "Qué hace un chatbot para inmobiliarias" },
    {
      type: "table",
      caption: "Tareas de una inmobiliaria que resuelve el chatbot",
      head: ["Tarea", "Qué hace el chatbot", "Función de Wapzora"],
      rows: [
        ["Contestar por una propiedad", "Da precio, metros, recámaras, mantenimiento y si sigue disponible", "Knowledge Base"],
        ["Mandar fichas y fotos", "Envía el PDF, los planos o las fotos de la propiedad", "Images & Files"],
        ["Consultar tu página", "Lee las fichas publicadas en tu sitio", "Web Search"],
        ["Calificar", "Pregunta operación, zona, presupuesto, forma de pago y fecha", "Knowledge Base"],
        ["Solicitudes de visita", "Anota propiedad, día, hora y teléfono para que el asesor confirme", "Take Order"],
        ["Avisar al asesor", "Manda cada solicitud al WhatsApp del asesor", "Order alerts on WhatsApp"],
        ["Consultar tu CRM", "Revisa disponibilidad si tu CRM tiene API", "API Request"],
        ["Dar seguimiento", "Prepara un mensaje para quien preguntó y no agendó", "Follow-ups"],
        ["Llamar a una persona", "Ofertas, negociación, dudas legales y quejas", "Human Intervention"],
      ],
    },

    { type: "h2", id: "reglas-mexico", text: "NOM-247, Profeco y datos personales: lo que el bot debe respetar" },
    { type: "h3", text: "Información veraz y precio completo" },
    {
      type: "p",
      text: "La [NOM-247-SE-2021](https://dof.gob.mx/nota_detalle_popup.php?codigo=5646251) aplica a fraccionadores, constructores, promotores y demás personas que asesoran o venden al público inmuebles para casa habitación. Pide que la información sea veraz, comprobable y clara, y que se eviten términos categóricos o superlativos que confundan. En operaciones de contado hay que dar el precio; en las de crédito, aclarar que el total depende de montos variables de crédito y gastos notariales. Lo que escribe el bot también es información comercial: dale fichas revisadas.",
    },
    { type: "h3", text: "Nadie se queda fuera por hijos o mascotas" },
    {
      type: "p",
      text: "Desde el 28 de octubre de 2025, la [Ley de Vivienda de la Ciudad de México](https://politica.expansion.mx/cdmx/2025/10/28/caseros-ya-no-pueden-negar-renta-con-ninos-mascotas-cdmx) prohíbe negar una vivienda por vivir con niñas, niños o animales de compañía, y también por motivos como género, edad, estado civil, origen nacional o condición económica. Escríbelo en el prompt: el bot informa y registra, no rechaza a nadie.",
    },
    { type: "h3", text: "Aviso de privacidad y documentos" },
    {
      type: "p",
      text: "La [ley de datos personales vigente desde marzo de 2025](https://www.ordenjuridico.gob.mx/Documentos/Federal/html/wo125102.html) pide mostrar un aviso de privacidad simplificado cuando recabas datos por medios electrónicos, y consentimiento expreso para los datos financieros o patrimoniales. Pon el enlace a tu aviso en el saludo y no pidas INE, recibos de nómina ni estados de cuenta por chat: que el asesor los reciba por un canal seguro.",
    },

    { type: "h2", id: "nunca-solo", text: "Lo que el bot nunca debe hacer solo" },
    {
      type: "ul",
      items: [
        "**Asegurar que un crédito va a pasar.** Eso lo decide el banco, el Infonavit o el Fovissste.",
        "**Negociar precio o aceptar una oferta.** Toma la oferta y se la pasa al asesor.",
        "**Prometer plusvalía** o describir la propiedad con superlativos que no puedes comprobar.",
        "**Dar la dirección exacta o la clave de acceso** de una propiedad vacía. Primero se confirma la visita y con quién.",
        "**Pedir un apartado o un depósito.** Muchos fraudes de renta empiezan igual: dinero antes de ver la propiedad.",
        "**Opinar sobre escrituras, gravámenes o contratos.** Eso es trabajo del asesor y del notario.",
      ],
    },

    { type: "h2", id: "como-crear", text: "Cómo crear un chatbot gratis para tu inmobiliaria" },
    {
      type: "p",
      text: "[Wapzora](/) es un creador de chatbots con IA para WhatsApp, gratis y sin código. Funciona con el número que ya aparece en tus anuncios, sin API ni número nuevo. Crear el agente y vincular el número toma cerca de un minuto; ordenar tus fichas es lo que lleva más tiempo.",
    },
    { type: "h3", text: "Paso 1: Ordena tus propiedades en una tabla" },
    {
      type: "p",
      text: "Usa una fila por propiedad y guarda el archivo como CSV o PDF. Estas columnas contestan casi todo:",
    },
    {
      type: "ul",
      items: [
        "**Clave**, operación (venta o renta), tipo, colonia, municipio y estado.",
        "**Precio**, mantenimiento, metros de terreno y de construcción, recámaras, baños y cajones de estacionamiento.",
        "**Créditos que acepta:** Infonavit, Fovissste, bancario o solo contado.",
        "**Requisitos de renta:** meses de depósito, aval o póliza jurídica, y plazo mínimo.",
        "**Estado:** disponible, apartada, vendida o rentada. Es la columna que más se olvida.",
        "**Enlace** a la ficha con fotos.",
      ],
    },
    { type: "h3", text: "Paso 2: Crea la base de conocimiento y el agente" },
    {
      type: "p",
      text: "Abre **Knowledge Base** (base de conocimiento), crea una base y sube la tabla y tus preguntas frecuentes. En **Images & Files** agrega las fichas en PDF. Si tus propiedades están en tu página, activa **Web Search** con su dirección. Luego, en **Chat Agents** (agentes de chat), crea un agente, conéctale la base y pega un prompt como este:",
    },
    {
      type: "templates",
      items: [
        {
          label: "Prompt de sistema para inmobiliaria",
          text: "Eres el asistente de WhatsApp de [nombre de la inmobiliaria], que vende y renta propiedades en [ciudad o zona]. Contesta sobre propiedades, requisitos y visitas solo con la información de la base de conocimiento y de nuestro sitio, en español de México, con tono cordial y mensajes cortos. Si preguntan por una propiedad, di si está disponible, su precio y sus datos, y ofrece la ficha. Después pregunta, una cosa a la vez: si compra o renta, zona, presupuesto, forma de pago y para cuándo. Cuando quiera conocerla, toma la solicitud de visita y di que un asesor la confirma. En operaciones a crédito, aclara que el precio total depende del crédito y de los gastos notariales. No prometas plusvalía ni que un crédito será aprobado, no negocies precios y no pidas depósitos, identificaciones ni comprobantes de ingresos. No preguntes por hijos, mascotas, estado civil, nacionalidad, religión o salud, y nunca rechaces a nadie por eso. Si hacen una oferta, tienen una duda legal o se quejan, llama a una persona.",
        },
      ],
    },
    { type: "h3", text: "Paso 3: Recibe solicitudes de visita" },
    {
      type: "p",
      text: "Wapzora guarda las visitas con la misma función de los pedidos. En el agente, abre **Take Order** (tomar pedidos), escribe las **Order instructions** (instrucciones) y activa **Enable order taking**. En **Order alerts on WhatsApp** pon el número del asesor de guardia.",
    },
    {
      type: "templates",
      items: [
        {
          label: "Instrucciones para solicitudes de visita",
          text: "Registra solicitudes de visita. Pide: clave o dirección aproximada de la propiedad, si es para comprar o rentar, nombre completo, teléfono, dos opciones de día y hora, presupuesto y forma de pago. Revisa en la base de conocimiento que la propiedad siga disponible. Repite los datos y pide que la persona responda SÍ antes de guardar. Aclara que el asesor confirma la visita y la dirección exacta. No prometas horarios.",
        },
      ],
    },
    {
      type: "p",
      text: "Cada solicitud llega a **Orders** (pedidos) con su estado, tus notas y exportación a CSV, lista para pasarla a tu CRM.",
    },
    { type: "h3", text: "Paso 4: Define cuándo entra el asesor" },
    {
      type: "p",
      text: "En **Human Intervention** (intervención humana), describe los casos: “Hace una oferta, quiere negociar, pregunta por escrituras o contratos, ya es cliente o se queja”. Si prefieres que el asesor termine la plática, activa **Turn the AI off for that customer after calling a person**.",
    },
    { type: "h3", text: "Paso 5: Conecta tu número y prueba" },
    {
      type: "p",
      text: "En **Phone Numbers**, agrega tu número y escanea el código QR desde **Dispositivos vinculados** en tu celular. Prueba con mensajes reales: “¿sigue disponible?”, “¿aceptan perro?”, “ofrezco 1.8 de contado”, “¿me dan crédito con 900 puntos?”. El bot debe contestar los dos primeros y pasar los otros dos al asesor.",
    },
    {
      type: "note",
      title: "Abre WhatsApp en tu celular cada semana",
      text: "El agente sigue contestando con tu celular apagado, porque se conecta como WhatsApp Web. Solo cuida que el celular principal no pase [más de 14 días sin uso](https://faq.whatsapp.com/647349420360876): WhatsApp cierra la sesión de los dispositivos vinculados.",
    },

    { type: "h2", id: "crm", text: "¿Chatbot o CRM inmobiliario?" },
    {
      type: "p",
      text: "Resuelven cosas distintas. El chatbot contesta y califica; el CRM guarda el historial, las exclusivas, las tareas de cada asesor y publica en portales. Si apenas empiezas, los prospectos guardados en Wapzora y una hoja de cálculo alcanzan. Cuando ya manejas muchas propiedades o varios asesores, necesitas los dos.",
    },
    {
      type: "table",
      caption: "Chatbot y CRM inmobiliario: quién hace qué",
      head: ["Necesidad", "Chatbot (Wapzora)", "CRM inmobiliario"],
      rows: [
        ["Contestar WhatsApp a cualquier hora", "Sí", "Normalmente no"],
        ["Calificar y registrar al prospecto", "Sí, en la conversación", "Sí, lo captura el asesor"],
        ["Publicar en portales", "No", "Sí, en muchos casos"],
        ["Comisiones, exclusivas y reportes", "No", "Sí"],
        ["Conectar los dos", "Con **API Request**, si el CRM tiene API", "EasyBroker, por ejemplo, [ofrece una API](https://dev.easybroker.com/)"],
      ],
    },

    { type: "h2", id: "embudo", text: "Embudo de WhatsApp para inmobiliarias: del anuncio a la visita" },
    {
      type: "p",
      text: "Un embudo no es un programa caro. Es saber en qué paso está cada persona y qué mensaje le toca. Con las etiquetas de WhatsApp Business puedes armarlo hoy:",
    },
    {
      type: "table",
      caption: "Embudo de ventas inmobiliario en WhatsApp",
      head: ["Etiqueta", "Qué pasó", "Mensaje que toca", "Quién lo manda"],
      rows: [
        ["Nuevo", "Preguntó por un anuncio", "Respuesta con precio, zona y una pregunta", "Chatbot"],
        ["Calificado", "Ya dijo zona, presupuesto y forma de pago", "Dos opciones que sí le quedan", "Chatbot o asesor"],
        ["Visita agendada", "Confirmó día y hora", "Ubicación y recordatorio el día anterior", "Asesor"],
        ["Visitó", "Ya conoció la propiedad", "“¿Qué te gustó y qué no?”", "Asesor"],
        [
          "En pausa",
          "Dejó de contestar",
          "Un solo seguimiento, con algo nuevo",
          "Borrador del chatbot, revisado por ti",
        ],
        ["Cerrado", "Compró, rentó o dijo que no", "Gracias y, si aplica, pedir una referencia", "Asesor"],
      ],
    },
    {
      type: "p",
      text: "Revisa el embudo los lunes. Si se te juntan muchos en “Calificado” y pocos en “Visita agendada”, el problema no son los anuncios: es que nadie está proponiendo día y hora.",
    },
    { type: "h3", text: "Cómo dejar listo WhatsApp Business para una inmobiliaria" },
    {
      type: "ul",
      items: [
        "**Descripción:** “[Inmobiliaria], venta y renta en [zonas]. Mándanos la clave de la propiedad o tu presupuesto. Horario: [días y horas].”",
        "**Catálogo:** entre cinco y diez propiedades destacadas, con precio total y metros.",
        "**Respuestas rápidas:** /requisitos, /credito, /ubicacion y /visita.",
        "**Enlace directo:** ponlo en tus lonas y anuncios con la clave ya escrita, para saber de cuál viene cada persona.",
      ],
    },

    { type: "h2", id: "mensajes", text: "Mensajes de WhatsApp para clientes inmobiliarios" },
    {
      type: "p",
      text: "Úsalos como respuestas rápidas o como ejemplo de tono para el chatbot. Cambia lo que está entre [corchetes].",
    },
    {
      type: "templates",
      items: [
        {
          label: "Mensaje de bienvenida",
          text: "¡Hola! Gracias por escribir a [inmobiliaria]. ¿Buscas comprar o rentar? Dime la zona y tu presupuesto y te mando opciones. Si viste un anuncio, pásame la clave o el enlace. Aviso de privacidad: [link]",
        },
        {
          label: "Ficha de la propiedad",
          text: "[Tipo] en [operación] en [colonia], [municipio]\n• Precio: $[precio]\n• [m²] de construcción, [número] recámaras, [número] baños\n• Mantenimiento: $[monto]\n• Acepta: [créditos]\n\nFotos y plano: [link]. ¿Te gustaría conocerla?",
        },
        {
          label: "Solicitud de visita recibida",
          text: "Listo, [nombre]. Anoté tu visita a [propiedad] para el [día] a las [hora]. [Asesor] te escribe para confirmar y mandarte la ubicación exacta.",
        },
        {
          label: "Visita confirmada",
          text: "Hola, [nombre], soy [asesor] de [inmobiliaria]. Te confirmo la visita de mañana a las [hora] en [dirección]. Si se te complica, avísame y la movemos.",
        },
        {
          label: "Propiedad ya no disponible",
          text: "Esa propiedad ya se [vendió/rentó], [nombre]. Tengo [número] parecidas en [zona] por hasta $[presupuesto]. ¿Te mando las fichas?",
        },
        {
          label: "Después de la visita",
          text: "Gracias por tu tiempo hoy, [nombre]. ¿Qué te pareció? Si algo no te convenció, dime qué fue y busco opciones que sí lo tengan.",
        },
        {
          label: "Pregunta por el crédito",
          text: "Esta propiedad acepta [créditos]. Para saber cuánto te prestan, lo decide el banco o el Infonavit. ¿Quieres que [asesor] te explique los pasos por llamada?",
        },
        {
          label: "Contacto con un propietario",
          text: "Hola, [nombre]. Soy [asesor] de [inmobiliaria]. Con gusto te ayudo a vender o rentar tu propiedad. ¿En qué colonia está y qué tipo de inmueble es? Te llamo para darte una opinión de valor.",
        },
      ],
    },

    { type: "h2", id: "seguimiento", text: "Seguimiento: el prospecto que preguntó y no agendó" },
    {
      type: "p",
      text: "Comprar casa toma meses, y casi nadie decide en el primer chat. **Follow-ups** (seguimientos) lee las conversaciones recientes y prepara un mensaje personal para quien cumple tus reglas. Tú lo revisas antes de enviarlo.",
    },
    {
      type: "templates",
      items: [
        {
          label: "Regla de seguimiento para inmobiliaria",
          text: "Da seguimiento, después de 2 días, a quien preguntó por una propiedad y no pidió visita. Menciona la propiedad o la zona que buscaba y ofrece mandar opciones parecidas. Máximo dos frases. No escribas a quien ya agendó, ya compró o pidió que no lo contactemos.",
        },
      ],
    },

    { type: "h2", id: "opciones", text: "Opciones y costos para automatizar el WhatsApp inmobiliario" },
    {
      type: "table",
      caption: "Formas de atender prospectos inmobiliarios por WhatsApp",
      head: ["Opción", "Costo", "Puesta en marcha", "Sirve para", "Ojo con"],
      rows: [
        [
          "Mensajes automáticos de WhatsApp Business",
          "Gratis",
          "Minutos",
          "Saludar y avisar que contestas más tarde",
          "No califica ni contesta por una propiedad",
        ],
        [
          "Meta Business Agent",
          "Según las condiciones de Meta",
          "Minutos, si tu cuenta es elegible",
          "Contestar dudas con tu catálogo",
          "Al activarlo se desconectan los dispositivos vinculados",
        ],
        [
          "Plataforma con la API oficial",
          "Mensualidad del proveedor más tarifas de Meta",
          "Días o semanas",
          "Desarrolladoras con varios equipos, campañas y CRM integrado",
          "Desde octubre de 2026 también pagas los mensajes de servicio",
        ],
        [
          "Wapzora",
          "Gratis",
          "Cerca de un minuto",
          "Asesores independientes, agencias y administradores de rentas",
          "No es la API oficial: contesta a quien te escribe, no sirve para envíos masivos",
        ],
      ],
    },
    {
      type: "p",
      text: "Si tus anuncios mandan a WhatsApp, revisa ese cobro antes de contratar: en la plataforma oficial, Meta [cobra cada mensaje de servicio desde el 1 de octubre de 2026](https://www.eleconomista.com.mx/el-empresario/whatsapp-business-cobrara-responder-clientes-negocios-aplica-20260904-831820.html) una vez que el número supera 1,000 gratis al mes. La app WhatsApp Business no lo paga. El agente de Meta, por su parte, [desconecta los dispositivos vinculados](https://faq.whatsapp.com/291930066973116) al activarse, así que no convive con WhatsApp Web ni con Wapzora.",
    },

    { type: "h2", id: "errores", text: "Errores comunes" },
    {
      type: "ul",
      items: [
        "**No marcar las propiedades vendidas.** Ofrecer una casa que ya no existe te cuesta el prospecto y puede verse como publicidad engañosa.",
        "**Contestar “info” con una lista de diez opciones.** Primero pregunta zona y presupuesto.",
        "**Esconder el precio.** “Te doy informes por llamada” hace que la persona siga con el siguiente anuncio.",
        "**Dejar que el bot cierre.** Su trabajo termina cuando el asesor tiene a alguien calificado y con visita.",
      ],
    },
    {
      type: "p",
      text: "¿Tu prospecto necesita ayuda con escrituras o un contrato de arrendamiento? Los despachos que atienden esos casos pueden usar la [guía de chatbot para abogados](/blog/chatbot-whatsapp-para-abogados).",
    },
  ],
  faqs: [
    {
      question: "¿Cuál es la mejor IA para agentes inmobiliarios?",
      answer:
        "Para atender prospectos por WhatsApp, la que conoce tus propiedades, califica con pocas preguntas y pasa el contacto al asesor. Wapzora lo hace gratis y sin código en el número de tus anuncios. Para redactar descripciones o editar fotos sirven otras herramientas de IA; revisa siempre que el texto diga lo mismo que la ficha.",
    },
    {
      question: "¿Hay IA para inmobiliarias gratis?",
      answer:
        "Sí. Wapzora es totalmente gratis: subes tus propiedades, creas el agente y conectas tu WhatsApp en cerca de un minuto. Puedes usarlo como asesor independiente o para toda la agencia.",
    },
    {
      question: "¿El chatbot puede agendar visitas?",
      answer:
        "Toma la solicitud con propiedad, día, hora y teléfono, y avisa al asesor, que confirma y manda la dirección exacta. Si usas una agenda en línea, el bot también puede enviar el enlace con una herramienta **Send Text**.",
    },
    {
      question: "¿Un chatbot reemplaza a un CRM inmobiliario?",
      answer:
        "No. El chatbot contesta y califica; el CRM lleva exclusivas, tareas, comisiones y publicación en portales. Wapzora guarda cada solicitud y la exporta a CSV. Si tu CRM tiene API, también puedes conectarlo con una herramienta **API Request**.",
    },
    {
      question: "¿El bot puede dar el precio de una propiedad?",
      answer:
        "Sí, y conviene. La NOM-247 pide informar el precio en operaciones de contado y aclarar que, a crédito, el total depende de montos variables de crédito y gastos notariales. El bot usa el precio de tu ficha y no negocia.",
    },
    {
      question: "¿Cuánto cuesta un chatbot para una inmobiliaria?",
      answer:
        "Wapzora es gratis. Las plataformas con la API oficial cobran una mensualidad y trasladan las tarifas de Meta por mensaje, que desde octubre de 2026 incluyen los mensajes de servicio.",
    },
    {
      question: "¿Funciona con anuncios de Facebook e Instagram que abren WhatsApp?",
      answer:
        "Sí. El agente contesta los mensajes que llegan a tu número, vengan de un anuncio, de un portal o de una lona. Pon la clave de la propiedad en el mensaje del anuncio, para que el bot sepa de cuál le hablan.",
    },
    {
      question: "¿Cómo hacer un embudo de WhatsApp para una inmobiliaria?",
      answer:
        "Usa etiquetas para cada etapa: nuevo, calificado, visita agendada, visitó, en pausa y cerrado. Define un mensaje para cada una y revisa cada semana dónde se atoran los prospectos. El chatbot atiende las primeras dos etapas, y el asesor, el resto.",
    },
  ],
  sources: [
    {
      title: "Índice SHF de Precios de la Vivienda en México, tercer trimestre de 2026",
      publisher: "Sociedad Hipotecaria Federal",
      url: "https://www.gob.mx/shf/prensa/indice-shf-de-precios-de-la-vivienda-en-mexico-tercer-trimestre-de-2026?idiom=es",
    },
    {
      title: "NOM-247-SE-2021: información comercial y publicidad de inmuebles destinados a casa habitación",
      publisher: "Diario Oficial de la Federación",
      url: "https://dof.gob.mx/nota_detalle_popup.php?codigo=5646251",
    },
    {
      title: "¿Tienes hijos o mascotas y no te rentan? La nueva regulación cambia todo en CDMX",
      publisher: "Expansión Política",
      url: "https://politica.expansion.mx/cdmx/2025/10/28/caseros-ya-no-pueden-negar-renta-con-ninos-mascotas-cdmx",
    },
    {
      title: "Ley Federal de Protección de Datos Personales en Posesión de los Particulares (2025)",
      publisher: "Orden Jurídico Nacional",
      url: "https://www.ordenjuridico.gob.mx/Documentos/Federal/html/wo125102.html",
    },
    {
      title: "WhatsApp Business cobrará por responder a clientes: ¿a qué negocios aplica y desde cuándo?",
      publisher: "El Economista",
      url: "https://www.eleconomista.com.mx/el-empresario/whatsapp-business-cobrara-responder-clientes-negocios-aplica-20260904-831820.html",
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
    {
      title: "EasyBroker API",
      publisher: "EasyBroker",
      url: "https://dev.easybroker.com/",
    },
  ],
  related: ["chatbot-whatsapp-para-abogados", "chatbot-whatsapp-para-contadores", "chatbot-whatsapp-para-restaurantes"],
};
