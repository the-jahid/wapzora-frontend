import type { Post } from "./types";

export const chatbotWhatsappParaEcommerce: Post = {
  slug: "chatbot-whatsapp-para-ecommerce",
  lang: "pt-BR",
  title: "Chatbot para ecommerce: tire dúvidas, informe o frete e recupere vendas no WhatsApp",
  seoTitle: "Chatbot para ecommerce no WhatsApp (grátis)",
  description:
    "Um chatbot para ecommerce responde sobre produto, frete e troca no WhatsApp e retoma vendas. Com 6 mensagens para recuperar carrinho abandonado. Grátis.",
  section: "Ecommerce",
  keywords: [
    "chatbot para ecommerce",
    "chatbot whatsapp ecommerce",
    "ia para ecommerce",
    "agente de ia para ecommerce",
    "mensagem de carrinho abandonado whatsapp",
    "recuperação de carrinho whatsapp",
    "chatbot nuvemshop",
    "chatbot whatsapp shopify",
    "mensagem para recuperar carrinho abandonado",
    "recuperação de carrinho abandonado whatsapp",
    "melhor ia para ecommerce",
    "como usar ia para ecommerce",
  ],
  about: [
    { name: "WhatsApp", sameAs: "https://pt.wikipedia.org/wiki/WhatsApp" },
    { name: "Chatbot", sameAs: "https://pt.wikipedia.org/wiki/Chatbot" },
    { name: "Comércio eletrônico", sameAs: "https://pt.wikipedia.org/wiki/Com%C3%A9rcio_eletr%C3%B4nico" },
    { name: "Código de Defesa do Consumidor", sameAs: "https://pt.wikipedia.org/wiki/C%C3%B3digo_de_Defesa_do_Consumidor" },
  ],
  published: "2026-12-25",
  updated: "2026-12-28",
  answer:
    "Um chatbot de WhatsApp para ecommerce tira as dúvidas que travam a compra (tamanho, frete, prazo, troca e pagamento), reconhece o produto pelo print, envia fotos e links, anota pedidos, responde “cadê meu pedido?” e prepara o follow-up de quem perguntou e não comprou. Com o Wapzora, um criador de chatbots com IA para WhatsApp grátis e sem código, você sobe a planilha de produtos e as políticas da loja, conecta o número e começa em cerca de um minuto.",
  takeaways: [
    "O ecommerce brasileiro faturou R$ 235,5 bilhões em 2025, com 438,9 milhões de pedidos, segundo a Abiacom, antiga ABComm.",
    "O frete é o maior vilão do carrinho: 57% citam o custo acima do esperado como motivo de abandono, em pesquisa de 2026 da Opinion Box. Informar o frete cedo evita a surpresa.",
    "Quem compra a distância tem 7 dias para desistir (CDC, art. 49), e a loja precisa aceitar o pedido pelo mesmo canal da compra (Decreto 7.962/2013).",
    "Falar com quem escreveu para a loja é follow-up. Escrever para quem abandonou o carrinho no site exige que a pessoa tenha aceitado receber mensagens.",
    "O Wapzora é grátis e sem código, funciona com qualquer plataforma por planilha ou link e consulta pedidos se a sua loja tiver API.",
  ],
  body: [
    { type: "h2", id: "o-que-e", text: "O que é um chatbot para ecommerce?" },
    {
      type: "p",
      text: "É um vendedor que conhece o catálogo inteiro e nunca sai do WhatsApp. O cliente manda o print de um anúncio, pergunta “tem no 38? chega até sexta em Recife?”, e o robô com IA responde às duas coisas com base nos seus produtos e na sua política de entrega. Depois, manda o link ou anota o pedido ali mesmo.",
    },
    {
      type: "p",
      text: "Este guia é para quem vende on-line: loja própria na Nuvemshop, na Shopify, na Tray ou no WooCommerce, ou venda direta pelo Instagram. Tem loja física? Veja o [guia para varejo](/blog/chatbot-whatsapp-para-varejo). Vende moda? O [guia para loja de roupas](/blog/chatbot-whatsapp-para-loja-de-roupas) trata de tamanhos e provador.",
    },

    { type: "h2", id: "por-que", text: "Por que lojas virtuais usam chatbot no WhatsApp" },
    {
      type: "p",
      text: "O mercado é enorme e a desistência também. O ecommerce faturou [R$ 235,52 bilhões em 2025](https://edrone.me/br/blog/dados-ecommerce-brasil/), com tíquete médio de R$ 536,60, segundo a Abiacom. Já o estudo [Abandono de Carrinho 2026, da Opinion Box](https://blog.opinionbox.com/abandono-de-carrinho/), com 1.000 entrevistados, mostra por que tanta gente para no meio:",
    },
    {
      type: "table",
      caption: "Motivos de abandono de carrinho no Brasil e como o chatbot ajuda (Opinion Box, 2026)",
      head: ["Motivo", "Citado por", "O que o chatbot faz"],
      rows: [
        ["Frete mais caro que o esperado", "57%", "Informa frete, prazo e regra de frete grátis antes do carrinho"],
        ["Preço menor na concorrência", "36%", "Explica garantia, troca e o que vem incluso"],
        ["Taxas ou serviços inesperados no checkout", "32%", "Diz o valor total e o custo do parcelamento logo de início"],
      ],
    },
    {
      type: "p",
      text: "Repare que os três começam com uma dúvida. No site, a pessoa fecha a aba. No WhatsApp, ela pergunta, e quem responde na hora ainda está dentro da compra.",
    },

    { type: "h2", id: "o-que-faz", text: "O que o chatbot da loja virtual faz" },
    {
      type: "table",
      caption: "Tarefas de um ecommerce que o chatbot resolve",
      head: ["Tarefa", "O que o chatbot faz", "Recurso do Wapzora"],
      rows: [
        ["Dúvidas de produto", "Medidas, material, compatibilidade, cor, preço e estoque da sua planilha", "Knowledge Base"],
        ["Print do Instagram", "Reconhece o produto na imagem e sugere o mais parecido", "Read photos"],
        ["Fotos e tabela de medidas", "Envia as imagens certas quando o cliente pede", "Images & Files"],
        ["Páginas da loja", "Consulta o site para detalhes que não estão na planilha", "Web Search"],
        ["Frete e prazo", "Informa valores por região, prazo de postagem e regra de frete grátis", "Knowledge Base"],
        ["Pedido na conversa", "Coleta produto, variação, quantidade, CEP, endereço e pagamento", "Take Order"],
        ["“Cadê meu pedido?”", "Consulta a situação pelo número do pedido", "API Request"],
        ["Quase comprou", "Prepara uma mensagem para quem perguntou e parou", "Follow-ups"],
        ["Troca, defeito e reclamação", "Reúne os dados e chama uma pessoa", "Human Intervention"],
      ],
    },

    { type: "h2", id: "integracao", text: "Funciona com Nuvemshop, Shopify e outras plataformas?" },
    {
      type: "p",
      text: "Funciona com qualquer uma, porque o robô trabalha no seu WhatsApp e aprende a loja de três jeitos. Comece pelo primeiro e avance se sentir falta:",
    },
    {
      type: "ol",
      items: [
        "**Planilha de produtos.** Exporte o catálogo em CSV e suba na base de conhecimento. Uma linha por variação, com nome, preço, cor, tamanho, situação do estoque e link.",
        "**Endereço do site.** Ative **Web Search** para o robô ler as páginas de produto e as políticas da loja.",
        "**API da loja.** Para situação do pedido e estoque ao vivo, crie uma ferramenta **API Request** em **Tools** (ferramentas). Essa etapa pede a chave de API da sua plataforma e, em geral, a ajuda de quem cuida da parte técnica.",
      ],
    },
    {
      type: "p",
      text: "O Wapzora não é um aplicativo da loja de apps dessas plataformas. Se você precisa de disparo automático a cada carrinho abandonado ou de aviso a cada mudança de status, procure um app que use a API oficial do WhatsApp.",
    },

    { type: "h2", id: "carrinho", text: "Recuperação de carrinho pelo WhatsApp: o que pode e o que não pode" },
    {
      type: "p",
      text: "Há duas situações que parecem iguais e não são. Se a pessoa **conversou com a loja no WhatsApp** e não comprou, você pode retomar o assunto. Se ela **só abandonou o carrinho no site**, a [Política do WhatsApp Business](https://whatsappbusiness.com/policy/) exige que ela tenha aceitado receber mensagens suas. Ter o telefone no cadastro não basta.",
    },
    {
      type: "p",
      text: "E o que faz a pessoa voltar? Na pesquisa da Opinion Box, 82% dizem que voltariam com um cupom de desconto por e-mail, e 28% com uma mensagem de incentivo no WhatsApp. A leitura útil é que “esqueceu algo?” sozinho convence pouco. A mensagem funciona melhor quando resolve o que travou a compra, e o robô sabe o que a pessoa perguntou.",
    },
    {
      type: "templates",
      items: [
        {
          label: "Regras de follow-up para ecommerce",
          text: "Faça follow-up com quem perguntou sobre um produto e não comprou, depois de 24 horas. Cite o produto e responda à dúvida que ficou: se foi frete, lembre a regra de frete grátis; se foi tamanho, ofereça ajuda com as medidas; se foi prazo, informe a data de envio. Use só informações da base e não invente desconto nem “últimas unidades”. Uma mensagem, no máximo duas frases, com o link do produto. Não faça follow-up com quem comprou, reclamou, pediu troca ou disse que não quer.",
        },
      ],
    },
    {
      type: "p",
      text: "Cole essas regras em **Follow-ups**. O Wapzora lê as conversas recentes e prepara os rascunhos, e você confere antes de enviar.",
    },

    { type: "h2", id: "mensagens-carrinho", text: "Mensagem para recuperar carrinho abandonado: 6 modelos" },
    {
      type: "p",
      text: "Descubra o motivo antes de dar desconto. Quem parou no frete precisa de outra resposta, diferente de quem ficou em dúvida no tamanho. Use estes modelos com quem falou com a loja ou aceitou receber mensagens:",
    },
    {
      type: "templates",
      items: [
        {
          label: "Dúvida, 1 hora depois",
          text: "Oi, [nome]! Vi que você estava olhando [produto]. Ficou alguma dúvida de tamanho, prazo ou pagamento? Respondo agora.",
        },
        {
          label: "Frete caro",
          text: "[Nome], para o seu CEP o frete é R$ [valor], e a partir de R$ [valor] em compras sai grátis. Falta pouco: quer uma sugestão para completar?",
        },
        {
          label: "Pagamento recusado",
          text: "Oi, [nome]! O pagamento do seu pedido não passou. Isso acontece bastante por limite ou segurança do banco. Quer tentar por Pix? O valor fica R$ [valor].",
        },
        {
          label: "Insegurança",
          text: "[Nome], é a sua primeira compra com a gente? Você tem 7 dias para desistir depois de receber, e o rastreio chega por aqui. Quer ver avaliações de quem comprou [produto]?",
        },
        {
          label: "Estoque real",
          text: "[Nome], restam [número] unidades de [produto] no [tamanho ou cor]. Quer que eu guarde o seu até [hora]?",
        },
        {
          label: "Última mensagem",
          text: "[Nome], vou liberar o seu carrinho hoje à noite. Se ainda quiser [produto], é só responder QUERO. Se não, tudo bem, e obrigado pela visita!",
        },
      ],
    },
    {
      type: "p",
      text: "Duas mensagens bastam: a da dúvida e a última. Cupom só na segunda, e nem sempre, porque o cliente aprende rápido a abandonar o carrinho para ganhar desconto. E “restam 3 unidades” só se for verdade.",
    },

    { type: "h2", id: "regras", text: "Regras do ecommerce que o robô precisa saber" },
    {
      type: "table",
      caption: "Direitos do consumidor na compra on-line",
      head: ["Situação", "O que diz a regra", "Base"],
      rows: [
        ["Arrependimento", "O cliente pode desistir em 7 dias do recebimento, e os valores pagos são devolvidos de imediato, com correção", "CDC, art. 49"],
        ["Como desistir", "Pela mesma ferramenta usada na compra, com confirmação imediata de que a loja recebeu o pedido", "Decreto 7.962/2013, art. 5º"],
        ["Defeito aparente", "Prazo para reclamar: 30 dias para produto não durável e 90 dias para durável", "CDC, art. 26"],
        ["Informação antes da compra", "Nome e CNPJ da loja, e despesas adicionais, como a entrega, discriminadas no preço", "Decreto 7.962/2013, art. 2º"],
        ["Resposta ao cliente", "Dúvidas, reclamações e cancelamentos respondidos em até 5 dias", "Decreto 7.962/2013, art. 4º"],
      ],
    },
    {
      type: "p",
      text: "Se o pedido foi fechado no WhatsApp, o cliente pode desistir pelo WhatsApp. O robô confirma o recebimento, passa para a equipe e não pede motivo. Os textos estão no [CDC](https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm) e no [Decreto 7.962/2013](https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/decreto/d7962.htm).",
    },

    { type: "h2", id: "nunca-sozinho", text: "O que o robô da loja nunca deve fazer sozinho" },
    {
      type: "ul",
      items: [
        "**Confirmar pagamento.** Comprovante de Pix se falsifica. A equipe confere no extrato antes de postar.",
        "**Negar troca ou arrependimento.** Ele registra e chama uma pessoa.",
        "**Prometer data de entrega.** Informa o prazo da política. Atraso da transportadora é caso para a equipe.",
        "**Criar desconto.** Só os cupons que estão na base, com validade.",
        "**Pedir dados do cartão.** Pagamento com cartão, só pelo link da loja.",
        "**Vender o que o WhatsApp restringe.** Bebida alcoólica, medicamentos e suplementos têm [limites nos recursos de comércio do app](https://faq.whatsapp.com/933578044281252).",
      ],
    },

    { type: "h2", id: "como-configurar", text: "Como configurar um chatbot grátis para o ecommerce (passo a passo)" },
    {
      type: "p",
      text: "O [Wapzora](/) é um criador de chatbots com IA para WhatsApp, grátis e sem código. Ele se conecta ao número que já está no site e no Instagram da loja. Criar o agente e conectar o número leva cerca de um minuto. O capricho vai para a planilha.",
    },
    { type: "h3", text: "Passo 1: Prepare o catálogo e as políticas" },
    {
      type: "ul",
      items: [
        "CSV de produtos, com nome, descrição curta, preço, variações, estoque e link",
        "Tabela de medidas, em texto e em imagem",
        "Frete por região, prazo de postagem e regra de frete grátis",
        "Trocas, devoluções e arrependimento, passo a passo",
        "Formas de pagamento, parcelamento e cupons ativos com data de validade",
        "Razão social, CNPJ e canais oficiais, para quem quer conferir se a loja existe",
      ],
    },
    { type: "h3", text: "Passo 2: Crie a base e o agente" },
    {
      type: "p",
      text: "Suba tudo em **Knowledge Base** (base de conhecimento) e coloque fotos e tabelas em **Images & Files**. Em **Chat Agents** (agentes de chat), crie o agente, conecte a base, ative **Read photos** e cole:",
    },
    {
      type: "templates",
      items: [
        {
          label: "Prompt de sistema para ecommerce",
          text: "Você é o vendedor no WhatsApp da [nome da loja], loja on-line de [segmento]. Ajude a pessoa a escolher, tire dúvidas e facilite a compra. Responda só com base na base de conhecimento e no site da loja, em mensagens curtas. Quando receber uma imagem, identifique o produto mais parecido e confirme antes de continuar. Ao falar de preço, informe também o frete ou pergunte o CEP. Se o produto estiver esgotado, sugira até dois parecidos. Nunca invente estoque, prazo ou desconto, nunca confirme pagamento e nunca peça dados de cartão. Se a pessoa quiser trocar, devolver, desistir da compra ou relatar defeito, peça o número do pedido, confirme que recebeu a solicitação e chame uma pessoa.",
        },
      ],
    },
    { type: "h3", text: "Passo 3: Escolha entre link e pedido na conversa" },
    {
      type: "p",
      text: "Se a loja tem checkout, o caminho mais simples é mandar o link do produto. Se você vende direto, ative **Take Order** (receber pedidos), escreva as **Order instructions** (instruções do pedido), ligue **Enable order taking** e informe um número em **Order alerts on WhatsApp**.",
    },
    {
      type: "p",
      text: "Vale planejar isso agora: entre 15 de novembro e 28 de dezembro de 2026, o WhatsApp [retirou as ferramentas de pedido do app WhatsApp Business](https://faq.whatsapp.com/945451233102323), inclusive a aba de pedidos.",
    },
    {
      type: "templates",
      items: [
        {
          label: "Instruções de pedido para ecommerce",
          text: "Anote o pedido com: produto, cor, tamanho ou modelo, quantidade, nome completo, CEP, endereço com número e complemento, e forma de pagamento. Calcule o total com o frete da tabela. Repita o pedido inteiro, com o valor dos produtos, o frete e o total, e peça para a pessoa responder SIM antes de salvar. No Pix, envie a chave da base e diga que o envio acontece depois que a equipe confirmar o pagamento.",
        },
      ],
    },
    { type: "h3", text: "Passo 4: Defina quando uma pessoa assume" },
    {
      type: "p",
      text: "Em **Human Intervention** (intervenção humana), escreva: “A pessoa quer trocar, devolver ou desistir, recebeu produto errado ou com defeito, relata atraso, contesta cobrança, pede compra no atacado ou está irritada.”",
    },
    { type: "h3", text: "Passo 5: Conecte o número e tente quebrar o robô" },
    {
      type: "p",
      text: "Em **Phone Numbers**, adicione o número e leia o QR code em **Dispositivos conectados** no WhatsApp do celular. Atribua o número ao agente e teste: o print de um produto seu, o print de um produto do concorrente, “faz por 50?”, “paguei, pode enviar?”, “quero devolver” e “qual o frete pra Manaus?”.",
    },
    {
      type: "note",
      title: "Cuide da conexão",
      text: "O robô continua no ar com o celular desligado, mas o WhatsApp encerra os dispositivos conectados se o celular principal ficar mais de 14 dias sem uso. Coloque um lembrete quinzenal na agenda da equipe.",
    },

    { type: "h2", id: "mensagens-prontas", text: "Mensagens prontas para ecommerce no WhatsApp" },
    { type: "h3", text: "Venda" },
    {
      type: "templates",
      items: [
        {
          label: "Mensagem de saudação",
          text: "Oi! Bem-vindo(a) à [nome da loja]. Mande o nome, o link ou o print do produto, e eu te digo preço, tamanhos e frete para o seu CEP.",
        },
        {
          label: "Mensagem de carrinho abandonado (para quem aceitou receber)",
          text: "Oi, [nome]! Seu [produto] ainda está no carrinho: [link]. Ficou dúvida sobre frete, tamanho ou troca? Responda aqui que eu ajudo. Se não quiser receber estas mensagens, é só dizer SAIR.",
        },
        {
          label: "Retomada de quem perguntou o frete",
          text: "Oi, [nome]! Sobre o [produto]: para o CEP [CEP], o frete fica em R$ [valor], com entrega em até [x] dias úteis. Acima de R$ [valor], é grátis. Quer que eu separe?",
        },
      ],
    },
    { type: "h3", text: "Pós-venda" },
    {
      type: "templates",
      items: [
        {
          label: "Pedido enviado",
          text: "Seu pedido [número] saiu hoje, [nome]! Rastreie aqui: [link]. Previsão de entrega: [data].",
        },
        {
          label: "Pedido atrasado",
          text: "[Nome], seu pedido [número] está atrasado, e a responsabilidade é nossa. A transportadora informou [situação], com nova previsão para [data]. Se preferir cancelar, responda aqui que a equipe resolve com você.",
        },
        {
          label: "Pedido de arrependimento recebido",
          text: "Recebemos o seu pedido de devolução do pedido [número], [nome]. Você está dentro do prazo de 7 dias. O próximo passo é [postagem com código / coleta]. Assim que processarmos, confirmamos o reembolso por aqui.",
        },
      ],
    },

    { type: "h2", id: "comparativo", text: "Qual é o melhor chatbot para ecommerce?" },
    {
      type: "table",
      caption: "Formas de automatizar o WhatsApp de uma loja virtual",
      head: ["Opção", "Custo", "Implantação", "Bom para", "Atenção"],
      rows: [
        ["Catálogo e mensagens automáticas do WhatsApp Business", "Grátis", "Minutos", "Mostrar produtos e dar as boas-vindas", "Texto fixo; as ferramentas de pedido saíram do app"],
        ["IA da Meta (“IA para Empresas”)", "Grátis por enquanto; a Meta anunciou planos pagos", "Minutos, se a sua conta tiver acesso", "Dúvidas frequentes dentro do app", "Desconecta os dispositivos conectados"],
        ["App de recuperação de carrinho na API oficial", "Mensalidade e tarifas da Meta por mensagem", "Dias", "Avisos automáticos de carrinho e de status para quem aceitou receber", "Exige consentimento e modelos aprovados"],
        ["Wapzora", "Grátis", "Cerca de um minuto", "Lojas pequenas e médias que vendem na conversa", "Não dispara a cada carrinho abandonado no site"],
      ],
    },
    {
      type: "p",
      text: "Dá para combinar: um app na API oficial em um número para avisos automáticos e o Wapzora no número de atendimento. Na API, a Meta [cobra também as mensagens de serviço desde 1º de outubro de 2026](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages/). Já a “IA para Empresas” [desconecta o WhatsApp Web e outras ferramentas](https://faq.whatsapp.com/291930066973116) quando é ativada.",
    },

    { type: "h2", id: "medir", text: "O que medir no primeiro mês" },
    {
      type: "ul",
      items: [
        "**Pedidos que nasceram no WhatsApp.** Conte os de **Orders** e use um cupom exclusivo para os que fecharam no site.",
        "**As dez perguntas mais comuns.** Leia **Conversations** (conversas) e leve as respostas também para a página do produto.",
        "**Retorno do follow-up.** Quantos responderam e quantos compraram.",
        "**Conversas sobre atraso.** Se crescerem, o problema está na entrega, não no robô.",
      ],
    },
  ],
  faqs: [
    {
      question: "Qual é o melhor chatbot para ecommerce?",
      answer:
        "Para lojas pequenas e médias que vendem na conversa, o Wapzora é uma opção grátis e sem código: responde pelo catálogo, reconhece prints, anota pedidos e faz follow-up no número que a loja já usa. Lojas que precisam de disparo automático de carrinho abandonado e de status de pedido usam um app na API oficial do WhatsApp.",
    },
    {
      question: "Existe chatbot grátis para ecommerce?",
      answer:
        "Sim. O Wapzora é totalmente grátis: suba o CSV de produtos e as políticas da loja, crie o agente e conecte o número em cerca de um minuto. O WhatsApp Business também oferece catálogo e mensagens automáticas grátis, mas não responde perguntas novas com texto fixo.",
    },
    {
      question: "O Wapzora integra com Nuvemshop e Shopify?",
      answer:
        "Ele funciona ao lado de qualquer plataforma. Você sobe a planilha exportada da loja, ativa a leitura do site e, para dados ao vivo, conecta a API da plataforma com uma ferramenta **API Request**. Não é um aplicativo instalado na loja de apps da Nuvemshop ou da Shopify.",
    },
    {
      question: "Posso mandar mensagem de carrinho abandonado no WhatsApp?",
      answer:
        "Pode, para quem aceitou receber mensagens da loja no WhatsApp. Se a pessoa só digitou o telefone no checkout, peça a autorização no próprio formulário. Para quem conversou com você no WhatsApp e não comprou, um follow-up sobre aquele assunto é natural. Pare quando a pessoa pedir.",
    },
    {
      question: "O cliente pode desistir da compra feita pelo WhatsApp?",
      answer:
        "Sim. O art. 49 do CDC dá 7 dias, contados do recebimento do produto, para compras fora do estabelecimento comercial. Pelo Decreto 7.962/2013, a desistência pode ser feita pela mesma ferramenta da compra, e a loja deve confirmar o recebimento do pedido imediatamente.",
    },
    {
      question: "O chatbot responde “cadê meu pedido”?",
      answer:
        "Responde. Sem integração, ele explica os prazos e chama uma pessoa para o caso específico. Com uma ferramenta **API Request** ligada à sua loja, ele consulta o número do pedido e informa a situação atual.",
    },
    {
      question: "Qual é a melhor mensagem para recuperar carrinho abandonado?",
      answer:
        "A que pergunta o que impediu a compra. Por exemplo: “Oi, [nome]! Vi que você estava olhando [produto]. Ficou alguma dúvida de tamanho, prazo ou pagamento?” Ela abre uma conversa, enquanto um cupom enviado de cara só reduz a sua margem.",
    },
    {
      question: "Como usar IA para ecommerce?",
      answer:
        "Comece onde você repete trabalho: respostas sobre produto, frete e troca no WhatsApp. Depois, use IA para descrições de produto e para rascunhar o follow-up de quem não comprou. Revise preços, prazos e promessas antes de publicar.",
    },
  ],
  sources: [
    { title: "E-commerce no Brasil 2026: dados e cenário atual", publisher: "edrone, com dados da Abiacom", url: "https://edrone.me/br/blog/dados-ecommerce-brasil/" },
    { title: "Abandono de carrinho: o que é, causas e principais números (estudo de 2026)", publisher: "Opinion Box", url: "https://blog.opinionbox.com/abandono-de-carrinho/" },
    { title: "Lei nº 8.078/1990: Código de Defesa do Consumidor", publisher: "Planalto", url: "https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm" },
    { title: "Decreto nº 7.962/2013: contratação no comércio eletrônico", publisher: "Planalto", url: "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/decreto/d7962.htm" },
    { title: "About order tools changes on the WhatsApp Business app", publisher: "WhatsApp Help Center", url: "https://faq.whatsapp.com/945451233102323" },
    { title: "How to comply with the WhatsApp Business Messaging and Commerce policies", publisher: "WhatsApp Help Center", url: "https://faq.whatsapp.com/933578044281252" },
    { title: "About using Meta Business Agent to chat with customers", publisher: "WhatsApp Help Center", url: "https://faq.whatsapp.com/291930066973116" },
    { title: "Upcoming pricing updates for Meta Business Agent, service and utility messages", publisher: "Meta for Developers", url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages/" },
    { title: "WhatsApp Business Messaging Policy", publisher: "WhatsApp", url: "https://whatsappbusiness.com/policy/" },
  ],
  related: [
    "chatbot-whatsapp-para-loja-de-roupas",
    "chatbot-whatsapp-para-varejo",
    "chatbot-whatsapp-para-delivery",
    "chatbot-whatsapp-para-concessionaria",
    "chatbot-whatsapp-para-agencia-de-viagens",
    "chatbot-whatsapp-para-provedor-de-internet",
  ],
};
