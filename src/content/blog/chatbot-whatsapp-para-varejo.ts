import type { Post } from "./types";

export const chatbotWhatsappParaVarejo: Post = {
  slug: "chatbot-whatsapp-para-varejo",
  lang: "pt-BR",
  title: "Chatbot para varejo: responda sobre estoque e preços e separe pedidos pelo WhatsApp",
  seoTitle: "Chatbot para varejo e lojas físicas no WhatsApp",
  description:
    "Um chatbot para varejo responde sobre estoque e preço no WhatsApp, reconhece produtos por foto e separa pedidos. Com mensagens para clientes. Grátis.",
  section: "Varejo",
  keywords: [
    "chatbot para varejo",
    "chatbot para loja",
    "chatbot para supermercado",
    "ia para varejo",
    "atendimento automático no whatsapp para loja",
    "pedidos pelo whatsapp para mercado",
    "chatbot para loja física",
    "mensagem para clientes de loja",
    "mensagem de aniversário para clientes de loja",
    "mensagem de aviso para clientes loja fechada",
    "mensagem de ano novo para clientes de loja",
    "mensagem de pós venda whatsapp",
  ],
  about: [
    { name: "WhatsApp", sameAs: "https://pt.wikipedia.org/wiki/WhatsApp" },
    { name: "Chatbot", sameAs: "https://pt.wikipedia.org/wiki/Chatbot" },
    { name: "Varejo", sameAs: "https://pt.wikipedia.org/wiki/Varejo" },
    { name: "Supermercado", sameAs: "https://pt.wikipedia.org/wiki/Supermercado" },
    { name: "Pix", sameAs: "https://pt.wikipedia.org/wiki/Pix" },
  ],
  published: "2026-12-17",
  updated: "2026-12-28",
  answer:
    "Um chatbot de WhatsApp para varejo responde na hora se a loja tem o produto, quanto custa e até que horas abre, reconhece produtos por foto, separa itens para retirada e anota pedidos de entrega, e avisa a equipe. Com o Wapzora, um criador de chatbots com IA para WhatsApp grátis e sem código, você sobe a planilha de produtos, conecta o número que os clientes já usam e começa em cerca de um minuto.",
  takeaways: [
    "82% dos pequenos negócios brasileiros usam o WhatsApp como principal canal de comunicação e vendas, segundo o Sebrae. O cliente pergunta “tem?” antes de sair de casa.",
    "Só o varejo alimentar faturou R$ 1,14 trilhão em 2025, 9,02% do PIB, em 439.728 lojas, segundo o Ranking ABRAS 2026. A disputa é de bairro, e quem responde primeiro vende.",
    "Preço informado no WhatsApp vale como oferta (art. 30 do CDC), e compra com entrega permite desistência em até 7 dias (art. 49). A planilha precisa estar certa, e o robô explica as regras sem inventar.",
    "Em 2026, o WhatsApp retirou as ferramentas de pedidos do app WhatsApp Business. A loja precisa de outro jeito de registrar e acompanhar pedidos.",
    "O Wapzora é grátis e sem código: o robô responde pela planilha de produtos, separa itens para retirada, anota entregas e nunca confirma pagamento por comprovante de Pix.",
  ],
  body: [
    { type: "h2", id: "o-que-e", text: "O que é um chatbot para varejo?" },
    {
      type: "p",
      text: "É um atendente automático no WhatsApp da loja. Ele responde na hora se tem o produto, em qual tamanho, voltagem ou cor, quanto custa, até que horas a loja abre e como chegar, separa itens para retirada e anota pedidos de entrega. O que foge do comum, como troca ou reclamação, vai para uma pessoa da equipe.",
    },
    {
      type: "p",
      text: "Serve para lojas físicas de bairro e redes pequenas: mercados, mercearias, hortifrútis, lojas de material de construção, de eletrônicos e celulares, pet shops, papelarias, lojas de presentes, autopeças e livrarias. Para moda, veja o [guia de chatbot para loja de roupas](/blog/chatbot-whatsapp-para-loja-de-roupas); para comida pronta, o [guia de chatbot para delivery](/blog/chatbot-whatsapp-para-delivery).",
    },

    { type: "h2", id: "por-que", text: "Por que lojas físicas usam chatbot no WhatsApp" },
    {
      type: "p",
      text: "O WhatsApp já é o principal canal de comunicação e vendas de 82% dos pequenos negócios brasileiros, segundo o [Sebrae](https://agenciasebrae.com.br/dados/whatsapp-se-consolida-nas-vendas-on-line-enquanto-facebook-e-lojas-proprias-perdem-folego/). E o varejo é grande e disputado: só o varejo alimentar [faturou R$ 1,14 trilhão em 2025, 9,02% do PIB, em 439.728 lojas](https://centraldovarejo.com.br/varejo-alimentar-brasileiro-faturou-r-114-trilhao-em-2025-aponta-ranking-abras-2026/?amp=1), segundo o Ranking ABRAS 2026.",
    },
    {
      type: "ul",
      items: [
        "**A equipe está no balcão.** Cada mensagem respondida no caixa deixa um cliente esperando na fila. O robô atende o WhatsApp enquanto a equipe atende a loja.",
        "**Sem resposta, o cliente vai para outra loja.** Se a loja da outra rua responde primeiro que tem o produto, é para lá que o cliente vai. Atendimento lento perde venda: [62% dos consumidores já desistiram de uma compra pelo WhatsApp](https://www.abcdacomunicacao.com.br/seis-em-cada-dez-brasileiros-ja-desistiram-de-comprar-pelo-whatsapp-mas-o-canal-segue-sendo-o-de-maior-potencial-de-retorno-no-crm-do-varejo/), segundo levantamento da Opinion Box.",
        "**A mensagem chega depois que a loja fecha.** O cliente planeja a compra de amanhã hoje à noite. O robô responde, separa o produto, e a venda está esperando de manhã.",
      ],
    },

    { type: "h2", id: "o-que-faz", text: "O que o chatbot da loja faz" },
    {
      type: "table",
      caption: "Tarefas de uma loja física que o chatbot resolve",
      head: ["Tarefa", "O que o chatbot faz", "Recurso do Wapzora"],
      rows: [
        ["Responder sobre estoque e preço", "Consulta a planilha de produtos pelo item, tamanho, voltagem, cor e preço", "Knowledge Base"],
        ["Estoque ao vivo", "Consulta o produto no sistema de PDV ou de estoque", "API Request"],
        ["Achar produto pela foto", "Lê a foto ou o print do cliente e sugere o produto parecido", "Read photos"],
        ["Mostrar produtos", "Envia fotos, encartes e tabelas de preço", "Images & Files"],
        ["Separar para retirada", "Anota os itens, o nome e o horário de retirada", "Take Order"],
        ["Pedidos de entrega", "Anota itens, quantidades, endereço e horário para entrega no bairro", "Take Order"],
        ["Como chegar", "Envia o endereço e o link do mapa numa mensagem separada", "Send Text"],
        ["Avisar a equipe", "Manda cada pedido para o WhatsApp de quem separa", "Order alerts on WhatsApp"],
        ["Retomar a venda", "Prepara uma mensagem para quem perguntou e não comprou", "Follow-ups"],
        ["Chamar a equipe", "Troca, garantia, defeito, reclamação e compras grandes", "Human Intervention"],
      ],
    },

    { type: "h2", id: "estoque", text: "Como manter as respostas de estoque certas" },
    {
      type: "p",
      text: "Robô que diz que tem e não tem custa mais caro que resposta lenta. Configure assim:",
    },
    {
      type: "ol",
      items: [
        "**Exporte o estoque do sistema de PDV** em planilha, com um produto por linha: nome, marca, código, tamanho ou voltagem, cor, preço, quantidade e em qual loja está.",
        "**Suba uma planilha nova todo dia,** antes de abrir, e substitua a antiga na base de conhecimento.",
        "**Peça para o robô separar, não prometer.** Em vez de “temos 2”, ele diz “consta no estoque, posso separar um para você?”, e a equipe confirma.",
        "**Para estoque ao vivo, conecte o sistema.** Se o seu PDV ou sistema de estoque tem API, crie uma ferramenta **API Request** em **Tools** (ferramentas) que consulta o produto e selecione-a no agente.",
      ],
    },
    {
      type: "p",
      text: "Se você tem mais de uma loja, inclua uma coluna com a unidade e peça para o robô perguntar qual o cliente prefere. Se os produtos estão no seu site, ative **Web Search** com o endereço do site, para o robô consultar as páginas também.",
    },

    { type: "h2", id: "regras", text: "Regras de venda pelo WhatsApp que o robô precisa respeitar" },
    {
      type: "ul",
      items: [
        "**Preço informado vale como oferta.** Pelo [art. 30 do Código de Defesa do Consumidor](https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm), toda informação suficientemente precisa sobre produtos e preços obriga a loja e integra o contrato. Por isso o robô usa só os preços da planilha atualizada.",
        "**Direito de arrependimento na entrega.** O art. 49 do CDC permite desistir da compra feita fora do estabelecimento em até 7 dias a contar do recebimento. Na compra retirada na loja, a troca é cortesia da loja, conforme a sua política. O robô repete as suas regras, sem inventar.",
        "**Ferramentas de pedido fora do app.** Em 15 de novembro de 2026, o WhatsApp começou a retirar as ferramentas de pedidos do app WhatsApp Business: a aba de pedidos e as ações para aceitar carrinhos e atualizar o status. Os clientes ainda veem o catálogo e enviam carrinhos, mas o acesso para concluir pedidos em andamento terminou em 28 de dezembro de 2026, segundo a [Central de Ajuda do WhatsApp](https://faq.whatsapp.com/945451233102323). Um robô que salva cada pedido num painel resolve isso.",
        "**Produtos restritos.** A Política de Comércio do WhatsApp [não permite vender bebida alcoólica, suplementos ou medicamentos com o catálogo e os pagamentos do app](https://faq.whatsapp.com/933578044281252), e bebida alcoólica não pode ser promovida nas mensagens. Deixe esses itens fora do catálogo e das promoções, e passe perguntas sobre produtos para maiores de 18 anos para a equipe.",
      ],
    },

    { type: "h2", id: "nunca-sozinho", text: "O que o robô da loja nunca deve fazer sozinho" },
    {
      type: "ul",
      items: [
        "**Prometer estoque sem consultar.** Sem estoque ao vivo, o robô oferece separar e deixa a equipe confirmar.",
        "**Confirmar pagamento.** O comprovante de Pix não prova que o dinheiro caiu: existem [comprovantes falsos e Pix agendado que nunca é pago](https://www.mercadopago.com.br/blog/comprovante-pix-falso-como-identificar). A equipe confere no extrato antes de liberar o pedido.",
        "**Pedir dados de cartão.** Pagamento na retirada, na entrega, por Pix ou por link de pagamento. Número de cartão nunca vai na conversa.",
        "**Resolver troca, garantia ou defeito.** O robô explica a política e passa para uma pessoa, que vê o produto e a nota.",
        "**Dar desconto ou cobrir preço de concorrente.** Só as promoções que estão na base de conhecimento. O resto é com o gerente.",
      ],
    },

    { type: "h2", id: "como-configurar", text: "Como configurar um chatbot grátis para a loja (passo a passo)" },
    {
      type: "p",
      text: "O [Wapzora](/) é um criador de chatbots com IA para WhatsApp, grátis e sem código. Ele se conecta ao número que a loja já usa, sem cadastro na API nem número novo. Criar o agente e conectar o número leva cerca de um minuto. Exportar a planilha de produtos é a maior parte do trabalho.",
    },
    { type: "h3", text: "Passo 1: Prepare a planilha e as informações da loja" },
    {
      type: "ul",
      items: [
        "A planilha de estoque, como descrito acima",
        "Fotos dos produtos mais vendidos e da fachada, para o cliente achar a loja",
        "Horário de cada loja, inclusive feriados, com endereço e link do mapa",
        "Regras de retirada: por quanto tempo o produto fica separado e o que o cliente precisa levar",
        "Entrega: bairros atendidos, taxa, pedido mínimo e prazo",
        "Formas de pagamento e as regras de troca, garantia e devolução, escritas como na loja",
      ],
    },
    { type: "h3", text: "Passo 2: Crie a base de conhecimento e o agente" },
    {
      type: "p",
      text: "No Wapzora, abra **Knowledge Base** (base de conhecimento), crie uma base e suba os arquivos. Em **Images & Files**, adicione fotos dos produtos e o encarte. Crie uma ferramenta **Send Text** com o link do mapa. Depois abra **Chat Agents** (agentes de chat), crie um agente, conecte a base e cole um prompt de sistema como este:",
    },
    {
      type: "templates",
      items: [
        {
          label: "Prompt de sistema para loja de varejo",
          text: "Você é o assistente no WhatsApp da [nome da loja], [tipo de loja] em [bairro, cidade]. Ajude os clientes a encontrar produtos, consultar preço e estoque, separar itens para retirada e fazer pedidos de entrega no bairro. Responda só com base na base de conhecimento e no nosso site, em tom simpático e breve, no idioma do cliente. Use só os preços da planilha. Quando o cliente mandar uma foto, sugira os produtos mais parecidos da base e diga se não trabalhamos com aquele item. Nunca prometa que o produto está em estoque: diga que consta no estoque e ofereça separar. Nunca dê descontos que não estão na base, nunca peça dados de cartão e nunca confirme pagamento por comprovante. Em troca, garantia, defeito, reclamação e pedidos acima de [valor], chame uma pessoa.",
        },
      ],
    },
    { type: "h3", text: "Passo 3: Ative a separação e os pedidos de entrega" },
    {
      type: "p",
      text: "No agente, abra **Take Order** (receber pedidos), escreva as **Order instructions** (instruções do pedido) e ative **Enable order taking**. Em **Order alerts on WhatsApp**, coloque o número de quem separa os pedidos.",
    },
    {
      type: "templates",
      items: [
        {
          label: "Instruções de pedido para loja de varejo",
          text: "Anote dois tipos de pedido. Separação para retirada: cada produto com tamanho, voltagem ou cor e quantidade, a loja, o nome do cliente e quando ele vem buscar. Avise que o produto fica separado por [24 horas]. Entrega: cada produto com quantidade, endereço completo com ponto de referência, telefone e horário preferido. Entregamos só em [bairros], com pedido mínimo de [valor] e taxa de [valor]. Confira cada produto na planilha. Repita o pedido com o total e peça para o cliente responder SIM antes de salvar. Se o pagamento for por Pix, envie a chave [chave Pix] e avise que a equipe confirma o recebimento antes de liberar o pedido.",
        },
      ],
    },
    {
      type: "p",
      text: "Ative **Read photos** (ler fotos) para o robô reconhecer produtos por foto e print. Cada pedido aparece em **Orders** (pedidos). Mude o status (New, Confirmed, Processing, Completed) conforme a equipe separa e entrega, e exporte tudo em CSV quando precisar.",
    },
    { type: "h3", text: "Passo 4: Defina quando uma pessoa assume" },
    {
      type: "p",
      text: "Em **Human Intervention** (intervenção humana), descreva quando chamar alguém: “O cliente quer trocar ou devolver, fala de defeito ou garantia, pede desconto, reclama ou quer comprar mais de [quantidade] unidades.” Coloque o número do gerente e, se preferir que a equipe termine a conversa, ative **Turn the AI off for that customer after calling a person**.",
    },
    { type: "h3", text: "Passo 5: Conecte o número e teste" },
    {
      type: "p",
      text: "Abra **Phone Numbers**, adicione o número da loja e leia o QR code em **Dispositivos conectados** no WhatsApp do celular. Atribua o número ao agente e teste com perguntas reais: um produto que acabou, a foto de algo que você não vende, “entrega no [bairro]?”, “quero trocar”, além de um áudio.",
    },
    {
      type: "note",
      title: "Mantenha o WhatsApp ativo no celular",
      text: "O Wapzora se conecta pelos **Dispositivos conectados**, como o WhatsApp Web, então continua respondendo com o celular desligado. O WhatsApp desconecta os dispositivos se o celular principal ficar mais de 14 dias sem uso: abra o WhatsApp no celular da loja pelo menos a cada duas semanas.",
    },

    { type: "h2", id: "follow-up", text: "Follow-up: recupere a venda de quem perguntou e não comprou" },
    {
      type: "p",
      text: "Muito cliente pergunta o preço e não aparece. Em **Follow-ups**, o Wapzora lê as conversas recentes e prepara uma mensagem curta e pessoal para quem se encaixa nas suas regras. Você revisa cada rascunho antes do envio. Mande mensagem só para quem falou com você primeiro e pare assim que a pessoa pedir.",
    },
    {
      type: "templates",
      items: [
        {
          label: "Regras de follow-up para loja de varejo",
          text: "Faça follow-up com clientes que perguntaram por um produto mas não pediram para separar nem fizeram pedido, depois de 24 horas: mencione o produto e ofereça separar. Faça follow-up também com quem tem produto separado vencendo hoje, perguntando se ainda quer. Use no máximo duas frases. Não faça follow-up com quem já comprou, reclamou ou disse que não quer.",
        },
      ],
    },

    { type: "h2", id: "mensagens-prontas", text: "Mensagens prontas para loja no WhatsApp" },
    {
      type: "p",
      text: "Use estes modelos como mensagem de saudação e mensagens automáticas do WhatsApp Business, ou dê ao chatbot como exemplo de tom. Troque o texto entre [colchetes].",
    },
    {
      type: "templates",
      items: [
        {
          label: "Mensagem de saudação",
          text: "Olá, bem-vindo à [nome da loja]! Procurando algum produto? Mande o nome ou uma foto que eu vejo se temos. Hoje estamos abertos das [hora] às [hora].",
        },
        {
          label: "Mensagem de ausência",
          text: "Obrigado pela mensagem! A loja está fechada agora e abre [dia], às [hora]. Me diga o que você procura que eu já deixo separado.",
        },
        {
          label: "Tem no estoque",
          text: "Boa notícia, [nome]! O [produto] em [tamanho/cor/voltagem] consta no estoque da loja [unidade] por [preço]. Quer que eu separe um para você até amanhã às [hora]?",
        },
        {
          label: "Produto separado",
          text: "Pronto! Pedi para a equipe separar o [produto] na loja [unidade] até [hora, dia]. É só dar o seu nome, [nome], no balcão. Como chegar: [link do mapa]",
        },
        {
          label: "Produto em falta",
          text: "Poxa, [nome], o [produto] acabou por enquanto. Temos o [opção 1] e o [opção 2], que são parecidos. Quer ver as fotos?",
        },
        {
          label: "Confirmação de entrega",
          text: "Obrigado, [nome]! Seu pedido:\n• [quantidade] × [produto]\n• Entrega em [endereço], [dia], entre [hora] e [hora]\n• Total: [valor], com taxa de entrega de [valor]\n\nResponda SIM para confirmar ou me diga o que mudar.",
        },
        {
          label: "Pedido de avaliação",
          text: "Obrigado pela compra, [nome]! Se gostou do atendimento, uma avaliação ajuda outras pessoas do bairro a encontrar a gente: [link]",
        },
      ],
    },

    { type: "h2", id: "mensagens-clientes", text: "Mensagem para clientes de loja: aniversário, aviso e pós-venda" },
    {
      type: "p",
      text: "Além das respostas automáticas, toda loja escreve as mesmas mensagens várias vezes por ano. Salve estas como respostas rápidas:",
    },
    {
      type: "templates",
      items: [
        {
          label: "Loja fechada",
          text: "Olá! Hoje a [nome da loja] está fechada por [motivo]. Voltamos [dia], às [hora]. Deixe o seu pedido aqui e a gente separa logo na abertura.",
        },
        {
          label: "Loja aberta em feriado",
          text: "[Nome], neste feriado estamos abertos das [hora] às [hora]. Se precisar de algo, mande a lista que já deixamos separado.",
        },
        {
          label: "Aniversário",
          text: "Parabéns, [nome]! A equipe da [nome da loja] deseja um ótimo dia. Passe aqui até [data] e retire [presente ou desconto].",
        },
        {
          label: "Natal",
          text: "[Nome], obrigado por comprar no bairro. Feliz Natal para você e sua família! Funcionamos até [data] e voltamos em [data].",
        },
        {
          label: "Ano-novo",
          text: "Feliz ano novo, [nome]! Voltamos em [data], no horário normal. Que [ano] seja leve. Conte com a gente.",
        },
        {
          label: "Pós-venda",
          text: "Oi, [nome]! Deu tudo certo com [produto]? Se tiver dúvida na instalação ou no uso, me chama que eu explico.",
        },
        {
          label: "Agradecimento",
          text: "Obrigado pela compra, [nome]! Sua garantia vai até [data]. Guarde esta mensagem com a foto da nota.",
        },
      ],
    },
    {
      type: "p",
      text: "Aniversário, Natal e promoções só para quem aceitou receber. E mande o pós-venda antes de pedir avaliação: quem teve um problema precisa de solução primeiro.",
    },

    { type: "h2", id: "comparativo", text: "Comparativo: opções de chatbot para varejo" },
    {
      type: "table",
      caption: "Formas de automatizar o WhatsApp de uma loja física",
      head: ["Opção", "Custo", "Implantação", "Bom para", "Atenção"],
      rows: [
        [
          "Catálogo e mensagens automáticas do WhatsApp Business",
          "Grátis",
          "Minutos",
          "Mostrar produtos, saudação, ausência e respostas rápidas",
          "Só texto fixo; as ferramentas de pedido saíram do app",
        ],
        [
          "IA da Meta no WhatsApp Business (“IA para Empresas”)",
          "Grátis por enquanto; a Meta anunciou planos pagos",
          "Minutos, se a sua conta tiver acesso",
          "Responder dúvidas frequentes dentro do app",
          "Liberação gradual; desconecta os dispositivos conectados",
        ],
        [
          "Plataforma de varejo ou provedor da API oficial",
          "Mensalidade e tarifas da Meta por mensagem",
          "Dias a semanas",
          "Redes que precisam integrar PDV, estoque e campanhas",
          "Desde 1º de outubro de 2026, a Meta cobra também as mensagens de serviço",
        ],
        [
          "Wapzora",
          "Grátis",
          "Cerca de um minuto",
          "Lojas de bairro, mercados, mercearias e redes pequenas",
          "Abra o WhatsApp no celular a cada 14 dias; não serve para disparo em massa",
        ],
      ],
    },
    {
      type: "p",
      text: "A IA da própria Meta chegou ao app WhatsApp Business no Brasil em 2026, [com o nome “IA para Empresas”](https://canaltech.com.br/apps/whatsapp-business-ganha-agente-de-ia-para-responder-mensagens-de-clientes/). Segundo a [Central de Ajuda do WhatsApp](https://faq.whatsapp.com/291930066973116), ativá-la desconecta os dispositivos conectados, o que inclui o WhatsApp Web e ferramentas como o Wapzora. Na Plataforma WhatsApp Business, a Meta [cobra pelas mensagens de serviço desde 1º de outubro de 2026](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages/). O Wapzora não faz parte dessa plataforma: serve para responder quem chama a loja, não para disparos em massa.",
    },

    { type: "h2", id: "medir", text: "Como saber se o chatbot está funcionando" },
    {
      type: "ul",
      items: [
        "**Tempo de resposta:** quanto o cliente espera pela primeira resposta, nos horários de pico e depois que a loja fecha.",
        "**Separações e entregas:** quantos pedidos chegam em **Orders** por semana e quantas separações foram retiradas.",
        "**Erros de estoque:** anote cada vez que um produto separado não estava na loja. Vários na semana mostram que a planilha precisa de atualização mais frequente.",
        "**Pedidos de ajuda:** leia uma amostra das conversas em **Conversations** (conversas) toda semana. Perguntas que se repetem devem entrar na base.",
      ],
    },

    { type: "h2", id: "erros", text: "Erros comuns de lojas com chatbot" },
    {
      type: "ul",
      items: [
        "**Planilha da semana passada.** Suba uma nova toda manhã ou conecte o estoque ao vivo.",
        "**Separar para sempre.** Defina um prazo para a separação, avise o cliente e faça follow-up quando vencer.",
        "**Uma resposta para todas as lojas.** Se o estoque muda de uma unidade para outra, o robô precisa saber de qual loja o cliente está falando.",
        "**Mandar promoção para todo mundo.** Ofertas só para quem aceitou receber, como exige a [Política do WhatsApp Business](https://whatsappbusiness.com/policy/).",
      ],
    },
  ],
  faqs: [
    {
      question: "Qual é a melhor IA para varejo?",
      answer:
        "Para atender pelo WhatsApp, a melhor IA é a que responde pelo seu estoque e pelos seus preços, reconhece produtos por foto e separa pedidos para a equipe. O Wapzora é um criador de chatbots com IA para WhatsApp, grátis e sem código, que faz isso no número que a loja já usa. Redes que precisam integrar PDV e campanhas costumam usar um provedor da API oficial do WhatsApp.",
    },
    {
      question: "Existe chatbot grátis para loja?",
      answer:
        "Sim. O Wapzora é totalmente grátis: suba a planilha de produtos, crie o agente e conecte o número da loja em cerca de um minuto. O catálogo e as mensagens automáticas do WhatsApp Business também são grátis, mas só enviam texto fixo.",
    },
    {
      question: "O chatbot sabe se o produto está em estoque?",
      answer:
        "Sim, se você subir a planilha de estoque todo dia. Para estoque ao vivo, conecte a API do seu PDV ou sistema de estoque com uma ferramenta **API Request**. Nos dois casos, o robô oferece separar o produto e a equipe confirma.",
    },
    {
      question: "O chatbot serve para supermercado e mercado de bairro?",
      answer:
        "Sim. Ele responde sobre preços e produtos, anota a lista de compras com quantidades, endereço e horário, informa taxa e pedido mínimo e avisa quem separa. A equipe confere o pagamento no extrato antes de enviar.",
    },
    {
      question: "O chatbot reconhece produtos por foto?",
      answer:
        "Sim. Ative **Read photos**, e o robô lê a foto ou o print que o cliente manda e sugere os produtos mais parecidos da sua planilha. Nomes e descrições bem escritos na planilha ajudam a acertar.",
    },
    {
      question: "O cliente pode pagar pelo WhatsApp?",
      answer:
        "Pode pagar por Pix ou link de pagamento, mas o robô nunca confirma o pagamento pelo comprovante: a equipe confere no extrato. Dados de cartão nunca vão na conversa.",
    },
    {
      question: "O WhatsApp vai proibir chatbots?",
      answer:
        "Não para lojas que usam IA para atender os próprios clientes. A mudança nos termos que a Meta anunciou em outubro de 2025 mira empresas de IA que oferecem assistentes de uso geral na Plataforma WhatsApp Business, e a Meta [afirmou ao TechCrunch](https://techcrunch.com/2025/10/18/whatssapp-changes-its-terms-to-bar-general-purpose-chatbots-from-its-platform/) que empresas que usam IA no atendimento não são afetadas. No Brasil, o Cade suspendeu a aplicação desses termos e, [em março de 2026, manteve a suspensão](https://www.cnnbrasil.com.br/economia/negocios/cade-mantem-medida-preventiva-que-obriga-meta-a-permitir-chatbots-de-ia-no-whatsapp/) enquanto investiga o caso.",
    },
    {
      question: "Como avisar os clientes que a loja está fechada?",
      answer:
        "Use a mensagem de ausência do WhatsApp Business com o motivo, a data de volta e o que o cliente pode fazer enquanto isso. Por exemplo: “Hoje estamos fechados por [motivo]. Voltamos [dia], às [hora]. Deixe o seu pedido aqui e a gente separa na abertura.”",
    },
    {
      question: "Como fazer uma mensagem de pós-venda pelo WhatsApp?",
      answer:
        "Escreva alguns dias depois da compra, cite o produto e faça uma pergunta só: “Deu tudo certo com [produto]?” Resolva o que aparecer antes de pedir avaliação ou oferecer outra coisa.",
    },
  ],
  sources: [
    {
      title: "WhatsApp se consolida nas vendas on-line enquanto Facebook e lojas próprias perdem fôlego",
      publisher: "Agência Sebrae de Notícias",
      url: "https://agenciasebrae.com.br/dados/whatsapp-se-consolida-nas-vendas-on-line-enquanto-facebook-e-lojas-proprias-perdem-folego/",
    },
    {
      title: "Varejo alimentar brasileiro faturou R$ 1,14 trilhão em 2025, aponta Ranking ABRAS 2026",
      publisher: "Central do Varejo",
      url: "https://centraldovarejo.com.br/varejo-alimentar-brasileiro-faturou-r-114-trilhao-em-2025-aponta-ranking-abras-2026/?amp=1",
    },
    {
      title: "Seis em cada dez brasileiros já desistiram de comprar pelo WhatsApp",
      publisher: "ABC da Comunicação",
      url: "https://www.abcdacomunicacao.com.br/seis-em-cada-dez-brasileiros-ja-desistiram-de-comprar-pelo-whatsapp-mas-o-canal-segue-sendo-o-de-maior-potencial-de-retorno-no-crm-do-varejo/",
    },
    {
      title: "Lei nº 8.078/1990: Código de Defesa do Consumidor",
      publisher: "Planalto",
      url: "https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm",
    },
    {
      title: "About order tools changes on the WhatsApp Business app",
      publisher: "WhatsApp Help Center",
      url: "https://faq.whatsapp.com/945451233102323",
    },
    {
      title: "How to comply with the WhatsApp Business Messaging and Commerce policies",
      publisher: "WhatsApp Help Center",
      url: "https://faq.whatsapp.com/933578044281252",
    },
    {
      title: "Comprovante de Pix falso: como identificar antes de liberar o produto",
      publisher: "Mercado Pago",
      url: "https://www.mercadopago.com.br/blog/comprovante-pix-falso-como-identificar",
    },
    {
      title: "WhatsApp Business ganha agente de IA para responder mensagens de clientes",
      publisher: "Canaltech",
      url: "https://canaltech.com.br/apps/whatsapp-business-ganha-agente-de-ia-para-responder-mensagens-de-clientes/",
    },
    {
      title: "About using Meta Business Agent to chat with customers",
      publisher: "WhatsApp Help Center",
      url: "https://faq.whatsapp.com/291930066973116",
    },
    {
      title: "Cade nega recurso da Meta e mantém chatbots de IA no WhatsApp",
      publisher: "CNN Brasil",
      url: "https://www.cnnbrasil.com.br/economia/negocios/cade-mantem-medida-preventiva-que-obriga-meta-a-permitir-chatbots-de-ia-no-whatsapp/",
    },
  ],
  related: [
    "chatbot-whatsapp-para-loja-de-roupas",
    "chatbot-whatsapp-para-ecommerce",
    "chatbot-whatsapp-para-delivery",
    "chatbot-whatsapp-para-oficina-mecanica",
    "chatbot-whatsapp-para-concessionaria",
    "chatbot-whatsapp-para-provedor-de-internet",
  ],
};
