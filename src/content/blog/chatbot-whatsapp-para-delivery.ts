import type { Post } from "./types";

export const chatbotWhatsappParaDelivery: Post = {
  slug: "chatbot-whatsapp-para-delivery",
  lang: "pt-BR",
  title: "Chatbot para delivery no WhatsApp: receba pedidos com IA, sem comissão e de graça",
  seoTitle: "Chatbot para delivery no WhatsApp (grátis, com IA)",
  description:
    "Um chatbot de WhatsApp para delivery tira dúvidas do cardápio, anota pedidos e avisa a cozinha, sem comissão. Veja também como imprimir os pedidos. Grátis.",
  section: "Delivery",
  keywords: [
    "chatbot para delivery",
    "chatbot whatsapp para delivery",
    "robô whatsapp para delivery",
    "chatbot para restaurante",
    "chatbot whatsapp para pizzaria",
    "pedidos pelo whatsapp",
    "chatbot delivery whatsapp grátis",
    "mensagem de saudação para delivery",
    "whatsapp para delivery",
    "imprimir pedidos do whatsapp",
    "receber pedidos pelo whatsapp grátis",
    "como automatizar pedidos pelo whatsapp",
    "mensagem de saudação para pizzaria",
    "mensagem de agradecimento para cliente delivery",
  ],
  about: [
    { name: "WhatsApp", sameAs: "https://pt.wikipedia.org/wiki/WhatsApp" },
    { name: "Chatbot", sameAs: "https://pt.wikipedia.org/wiki/Chatbot" },
    { name: "Restaurante", sameAs: "https://pt.wikipedia.org/wiki/Restaurante" },
    { name: "Pix", sameAs: "https://pt.wikipedia.org/wiki/Pix" },
    { name: "Delivery de comida" },
  ],
  published: "2026-12-16",
  updated: "2026-12-28",
  answer:
    "Um chatbot de WhatsApp para delivery responde ao cliente na hora sobre cardápio, preços, taxa de entrega e horário de funcionamento, anota o pedido completo na conversa e avisa a cozinha. O jeito mais rápido de começar é com uma ferramenta grátis e sem código como o Wapzora: suba o cardápio, conecte o número que seus clientes já chamam e ative o recebimento de pedidos. A configuração leva cerca de um minuto.",
  takeaways: [
    "O WhatsApp já responde por 26% do faturamento com delivery de bares e restaurantes, segundo pesquisa da Abrasel. Os aplicativos de entrega ficam com 54%.",
    "Pedido feito no seu WhatsApp não paga comissão. No iFood, a comissão é de 12% no Plano Básico e de 23% no Plano Entrega, fora as taxas.",
    "Em 2026, o WhatsApp retirou as ferramentas de pedidos do app WhatsApp Business. Você precisa de outro jeito de confirmar e acompanhar cada pedido.",
    "Não deixe o robô confirmar pagamento por comprovante de Pix nem garantir que um prato é seguro para quem tem alergia: essas respostas são da equipe.",
    "O Wapzora é um criador de chatbots com IA para WhatsApp, grátis e sem código: suba o cardápio, conecte seu número e ative o **Take Order** para salvar cada pedido num painel.",
  ],
  body: [
    { type: "h2", id: "o-que-e", text: "O que é um chatbot de WhatsApp para delivery?" },
    {
      type: "p",
      text: "Um chatbot de WhatsApp para delivery é um atendente automático no número do seu restaurante, pizzaria, hamburgueria ou lanchonete. Ele responde no momento em que o cliente manda mensagem: envia o cardápio, tira dúvidas sobre sabores, tamanhos, preços, taxa de entrega e horário, anota o pedido e passa para a equipe o que foge do comum.",
    },
    {
      type: "p",
      text: "Os robôs antigos funcionavam como a URA do telefone: “Digite 1 para ver o cardápio, 2 para fazer um pedido”. Um chatbot com IA entende a mensagem do jeito que o cliente escreve, como “me vê uma calabresa grande e uma coca de 2 litros pro Jardim América, pago no Pix”. Ele também entende áudio, erro de digitação e print do cardápio, e responde no idioma do cliente.",
    },

    { type: "h2", id: "por-que", text: "Por que pizzarias, hamburguerias e restaurantes usam chatbot no WhatsApp" },
    {
      type: "p",
      text: "O pico de mensagens chega junto com o pico da cozinha: sexta e sábado à noite, quando ninguém tem tempo de pegar o celular. Pergunta sem resposta vira pedido no concorrente. Um chatbot resolve três problemas de uma vez:",
    },
    {
      type: "ul",
      items: [
        "**Velocidade.** O cliente recebe resposta em segundos, às 23h ou no meio do movimento, sem esperar alguém sair da chapa.",
        "**Pedido sem comissão.** Pedido feito no seu WhatsApp não paga comissão de aplicativo. No iFood, por exemplo, a [comissão é de 12% no Plano Básico e de 23% no Plano Entrega](https://saipos.com/integracoes/ifood/planos-ifood), além da taxa sobre pagamentos feitos pelo app.",
        "**Pedido completo.** O robô pergunta sempre as mesmas coisas e repete o pedido no final, então chegam menos pedidos sem número da casa, sem ponto de referência ou sem informação de troco.",
      ],
    },
    {
      type: "p",
      text: "O cliente já está lá. Uma pesquisa da Abrasel mostrou que o [WhatsApp responde por 26% do faturamento com delivery](https://www.mobiletime.com.br/noticias/14/03/2025/whatsapp-bar-restaurante/) de bares e restaurantes, atrás dos marketplaces (54%) e à frente de app ou site próprio (12%) e do telefone (8%). E 82% dos pequenos negócios brasileiros usam o WhatsApp como principal canal de comunicação e vendas, segundo o [Sebrae](https://agenciasebrae.com.br/dados/whatsapp-se-consolida-nas-vendas-on-line-enquanto-facebook-e-lojas-proprias-perdem-folego/).",
    },

    { type: "h2", id: "o-que-faz", text: "O que um robô de delivery no WhatsApp faz" },
    {
      type: "table",
      caption: "Tarefas de delivery que um chatbot de WhatsApp resolve",
      head: ["Tarefa", "O que o chatbot faz", "Recurso do Wapzora"],
      rows: [
        ["Enviar o cardápio", "Manda o cardápio em PDF ou fotos quando o cliente pede", "Images & Files"],
        [
          "Tirar dúvidas",
          "Explica sabores, tamanhos, adicionais, preços, taxa de entrega por bairro e horários",
          "Knowledge Base",
        ],
        [
          "Anotar o pedido",
          "Pega itens, quantidades, adicionais, endereço com ponto de referência, forma de pagamento e troco, e repete o pedido com o total",
          "Take Order",
        ],
        ["Avisar a cozinha", "Manda cada pedido novo para o WhatsApp da cozinha ou do gerente", "Order alerts on WhatsApp"],
        [
          "Entender áudio e foto",
          "Entende pedido por áudio e o print de um cardápio ou de um post",
          "Reply to voice messages, Read photos",
        ],
        [
          "Chamar uma pessoa",
          "Passa reclamações, alergias, pedidos grandes e atrasos para a equipe",
          "Human Intervention",
        ],
        ["Trazer o cliente de volta", "Prepara uma mensagem para quem perguntou e não pediu", "Follow-ups"],
      ],
    },

    { type: "h2", id: "ifood-ou-whatsapp", text: "iFood ou WhatsApp próprio: quanto custa cada pedido?" },
    {
      type: "p",
      text: "Os aplicativos trazem cliente novo. O WhatsApp é onde o cliente que já conhece você volta a pedir. Veja a conta de um pedido de R$ 60 em cada canal:",
    },
    {
      type: "table",
      caption: "Comissão sobre um pedido de R$ 60",
      head: ["Canal", "Comissão", "Quem entrega", "Fica com o aplicativo"],
      rows: [
        ["iFood, Plano Básico", "12%", "Sua equipe", "R$ 7,20, mais a taxa de pagamento online"],
        ["iFood, Plano Entrega", "23%", "Entregadores parceiros do iFood", "R$ 13,80, mais a taxa de pagamento online"],
        ["Seu WhatsApp, com o Wapzora", "0%", "Sua equipe", "R$ 0"],
      ],
    },
    {
      type: "p",
      text: "Os percentuais são os divulgados para os planos do iFood e podem mudar, então confira as condições no Portal do Parceiro antes de decidir. A conta não inclui o custo do seu entregador, que existe tanto no Plano Básico quanto no WhatsApp. Por isso muita loja usa os dois canais: o aplicativo para ser encontrada e o WhatsApp para o cliente fiel.",
    },

    { type: "h2", id: "mudancas-2026", text: "O que mudou para o delivery no WhatsApp em 2026" },
    {
      type: "p",
      text: "Em 15 de novembro de 2026, o WhatsApp começou a retirar as ferramentas de pedidos do app WhatsApp Business. A aba de pedidos e as ações para aceitar carrinhos e atualizar o status de um pedido saíram do app, e o acesso para concluir pedidos em andamento terminou em 28 de dezembro de 2026. Os clientes ainda podem ver o catálogo e enviar carrinhos, segundo a [Central de Ajuda do WhatsApp](https://faq.whatsapp.com/945451233102323).",
    },
    {
      type: "p",
      text: "Na prática, o WhatsApp continua sendo onde o cliente faz o pedido, mas deixou de ser onde você organiza os pedidos. Você precisa de um jeito próprio de confirmar e acompanhar cada um, e um chatbot que salva os pedidos num painel resolve as duas coisas.",
    },

    { type: "h2", id: "nunca-sozinho", text: "O que o robô do delivery nunca deve fazer sozinho" },
    {
      type: "p",
      text: "Um bom chatbot conhece os próprios limites. Escreva estas regras nas instruções dele:",
    },
    {
      type: "ul",
      items: [
        "**Confirmar pagamento.** O comprovante de Pix que o cliente envia não prova que o dinheiro caiu: existem [comprovantes falsos e Pix agendado que nunca é pago](https://www.mercadopago.com.br/blog/comprovante-pix-falso-como-identificar). Quem confirma o pagamento é a equipe, no extrato do banco, antes de o pedido sair.",
        "**Alergias e restrições.** Receitas mudam e a cozinha divide utensílios. O robô repete o que o cardápio diz e passa qualquer pergunta sobre alergia para uma pessoa.",
        "**Bebida alcoólica.** As regras de comércio do WhatsApp [não permitem listar bebidas alcoólicas no catálogo nem promovê-las em mensagens](https://faq.whatsapp.com/933578044281252). Se você vende bebidas, não deixe o robô fazer promoção delas.",
        "**Reclamação e estorno.** Cliente chateado se acalma mais rápido com um pedido de desculpas de uma pessoa.",
        "**Prazo de entrega.** O robô informa o tempo médio que você definiu e avisa que a equipe confirma. Prometer “30 minutos” numa sexta à noite rende reclamação.",
        "**O que não está nos documentos.** Se um sabor, preço ou promoção não estiver na base de conhecimento, o robô deve dizer que não sabe, em vez de inventar.",
      ],
    },

    { type: "h2", id: "como-configurar", text: "Como configurar um chatbot de delivery grátis (passo a passo)" },
    {
      type: "p",
      text: "O [Wapzora](/) é um criador de chatbots com IA para WhatsApp, grátis e sem código. Ele se conecta ao número que seus clientes já chamam, então não há cadastro na API, aprovação de modelos de mensagem nem número novo. Criar o agente e conectar o número leva cerca de um minuto. Separar o cardápio é a maior parte do trabalho.",
    },
    { type: "h3", text: "Passo 1: Separe o cardápio e as informações da loja" },
    {
      type: "ul",
      items: [
        "O cardápio com preços, tamanhos, sabores, bordas, adicionais e a descrição dos pratos, em PDF, Word ou planilha",
        "Horário de funcionamento, endereço e se tem retirada no balcão",
        "Bairros atendidos, taxa de entrega por bairro, pedido mínimo e tempo médio de entrega",
        "Formas de pagamento (Pix, cartão na entrega, dinheiro) e como funciona o troco",
        "Regras para cancelamento, atraso e troca de pedido",
      ],
    },
    {
      type: "p",
      text: "A planilha funciona especialmente bem, porque cada linha vira um registro claro: item, tamanho, preço e descrição.",
    },
    { type: "h3", text: "Passo 2: Crie a base de conhecimento e o agente" },
    {
      type: "p",
      text: "No Wapzora, abra **Knowledge Base** (base de conhecimento), crie uma base e suba os arquivos. Depois abra **Chat Agents** (agentes de chat), crie um agente, conecte a base e cole um prompt de sistema. Use este como ponto de partida:",
    },
    {
      type: "templates",
      items: [
        {
          label: "Prompt de sistema para delivery",
          text: "Você é o atendente de WhatsApp da [nome da loja], uma [pizzaria/hamburgueria/restaurante] em [bairro, cidade]. Ajude os clientes com o cardápio, preços, horários, taxa de entrega e pedidos. Responda só com base na base de conhecimento. Seja breve e simpático, como um bom atendente de balcão, e responda no idioma do cliente. Quando pedirem sugestão, indique itens do cardápio, como o nosso [item mais pedido]. Nunca garanta que um prato é seguro para quem tem alergia: diga que a equipe vai confirmar e chame uma pessoa. Nunca confirme pagamento por comprovante: diga que a equipe confere o Pix e já confirma. Não prometa prazos, descontos ou itens que não estão na base de conhecimento. Não faça promoção de bebidas alcoólicas.",
        },
      ],
    },
    { type: "h3", text: "Passo 3: Ative o recebimento de pedidos" },
    {
      type: "p",
      text: "No agente, abra **Take Order** (receber pedidos), escreva as **Order instructions** (instruções do pedido) e ative **Enable order taking**. Em **Order alerts on WhatsApp**, coloque o número da cozinha ou do gerente: a equipe recebe uma mensagem a cada pedido novo.",
    },
    {
      type: "templates",
      items: [
        {
          label: "Instruções de pedido para delivery",
          text: "Receba pedidos para entrega e retirada. Anote cada item com quantidade, tamanho, sabor e adicionais; o nome do cliente; entrega ou retirada; o endereço completo com número, bairro e ponto de referência; a forma de pagamento; e, se for em dinheiro, o troco. Confira cada item no cardápio. Entregamos só em [bairros], com pedido mínimo de [valor]. Repita o pedido completo com o total, incluindo a taxa de entrega de [valor], e peça para o cliente responder SIM antes de salvar. Se o pagamento for por Pix, envie a chave [chave Pix] e avise que a equipe confirma o recebimento antes de preparar o pedido.",
        },
      ],
    },
    {
      type: "p",
      text: "Cada pedido aparece em **Orders** (pedidos) com os dados que o cliente informou. Mude o status (New, Confirmed, Processing, Completed) conforme a cozinha trabalha e use as notas internas para combinar detalhes com a equipe.",
    },
    { type: "h3", text: "Passo 4: Defina quando uma pessoa assume" },
    {
      type: "p",
      text: "Em **Human Intervention** (intervenção humana), descreva quando uma pessoa deve assumir, por exemplo: “O cliente fala de alergia, reclama, pede estorno, quer cancelar um pedido já confirmado ou faz um pedido para mais de 20 pessoas.” Coloque o número da equipe para receber o aviso. Ative **Turn the AI off for that customer after calling a person** se quiser que a equipe termine essas conversas sem o robô.",
    },
    { type: "h3", text: "Passo 5: Conecte o número e teste" },
    {
      type: "p",
      text: "Abra **Phone Numbers**, adicione o número e leia o QR code em **Dispositivos conectados** no WhatsApp do celular. Depois atribua o número ao agente. Antes de liberar para os clientes, mande dez perguntas reais do seu histórico: uma sobre alergia, um pedido fora da área de entrega, um sabor que você não tem e um pedido por áudio. Corrija toda resposta errada na base de conhecimento ou no prompt.",
    },
    {
      type: "note",
      title: "Mantenha o WhatsApp ativo no celular",
      text: "O Wapzora se conecta pelos **Dispositivos conectados**, como o WhatsApp Web, então continua respondendo com o celular desligado. O WhatsApp desconecta os dispositivos se o celular principal ficar mais de 14 dias sem uso: abra o WhatsApp no celular pelo menos a cada duas semanas.",
    },

    { type: "h2", id: "follow-up", text: "Follow-up: como trazer de volta quem perguntou e não pediu" },
    {
      type: "p",
      text: "Muita gente pergunta o preço da pizza e some. Em **Follow-ups**, o Wapzora lê as conversas recentes e prepara uma mensagem curta e pessoal para os clientes que se encaixam nas regras que você escreve com suas palavras. Você vê cada rascunho antes do envio. Mande mensagem só para quem falou com você primeiro e pare assim que a pessoa pedir.",
    },
    {
      type: "templates",
      items: [
        {
          label: "Regras de follow-up para delivery",
          text: "Faça follow-up com clientes que perguntaram sobre o cardápio, preços ou entrega mas não pediram, depois de 24 horas. Mencione o que a pessoa perguntou e use no máximo duas frases simpáticas. Não faça follow-up com quem reclamou, já pediu ou disse que não quer.",
        },
      ],
    },

    { type: "h2", id: "mensagens-prontas", text: "Mensagens prontas para delivery no WhatsApp" },
    {
      type: "p",
      text: "Use estes modelos nas mensagens automáticas do WhatsApp Business ou dê ao chatbot como exemplo de tom. Troque o texto entre [colchetes].",
    },
    {
      type: "templates",
      items: [
        {
          label: "Mensagem de saudação",
          text: "Olá! Bem-vindo à [nome da loja]. Pode pedir por aqui mesmo: me diga o que vai querer, se é entrega ou retirada e o seu endereço. Para ver o cardápio, é só mandar CARDÁPIO.",
        },
        {
          label: "Mensagem de ausência (loja fechada)",
          text: "Oi! Agora estamos fechados. Funcionamos de [dias], das [hora] às [hora]. Pode deixar o seu pedido aqui que a gente confirma assim que abrir.",
        },
        {
          label: "Confirmação do pedido",
          text: "Perfeito, [nome]! Confira o seu pedido:\n• [quantidade] × [item], [tamanho e sabor]\n• [Entrega ou retirada] às [horário]\n• Endereço: [endereço com ponto de referência]\n• Total: R$ [valor], com a taxa de entrega\n• Pagamento: [forma de pagamento]\n\nResponda SIM para confirmar ou me diga o que mudar.",
        },
        {
          label: "Pagamento por Pix",
          text: "Para pagar no Pix, use a chave [chave Pix], em nome de [razão social]. Assim que a equipe confirmar o valor na conta, o seu pedido entra em preparo.",
        },
        {
          label: "Pedido saiu para entrega",
          text: "Seu pedido #[número] saiu para entrega! O entregador deve chegar em cerca de [minutos] minutos.",
        },
        {
          label: "Atraso na entrega",
          text: "Desculpe, [nome], o seu pedido vai atrasar uns [minutos] minutos. Ele já está a caminho, e o entregador liga no [telefone] quando estiver chegando.",
        },
        {
          label: "Pedido de avaliação",
          text: "Obrigado por pedir na [nome da loja], [nome]! Chegou tudo certinho? Se gostou, uma avaliação ajuda muito a gente: [link da avaliação]",
        },
      ],
    },

    { type: "h2", id: "imprimir-pedidos", text: "Como imprimir pedidos do WhatsApp" },
    {
      type: "p",
      text: "O WhatsApp não tem um botão para imprimir pedidos. Quem quer o papel na cozinha tem três caminhos, do mais simples ao mais completo:",
    },
    {
      type: "table",
      caption: "Formas de imprimir pedidos do WhatsApp",
      head: ["Caminho", "Como funciona", "Para quem serve"],
      rows: [
        [
          "WhatsApp Web + documento",
          "Copie a mensagem de confirmação do pedido, cole num documento e imprima",
          "Até uns dez pedidos por dia",
        ],
        [
          "Painel de pedidos",
          "O chatbot salva cada pedido em **Orders** (pedidos). Abra no computador e imprima a página pelo navegador",
          "Quem já usa o Wapzora e quer tudo no mesmo formato",
        ],
        [
          "Sistema de delivery com impressora térmica",
          "O pedido vai do sistema direto para a impressora da cozinha",
          "Volume alto; costuma ter mensalidade",
        ],
      ],
    },
    {
      type: "p",
      text: "Antes de comprar impressora, teste uma tela. Um tablet na cozinha com o painel aberto resolve o mesmo problema sem papel, e o pedido corrigido aparece corrigido para todo mundo.",
    },
    { type: "h3", text: "Mensagem de saudação para pizzaria e agradecimento" },
    {
      type: "templates",
      items: [
        {
          label: "Saudação para pizzaria",
          text: "Boa noite! Aqui é da [nome da pizzaria]. Hoje entregamos até [hora], com tempo médio de [minutos] minutos. Me diga o sabor, o tamanho e o seu bairro, ou peça o cardápio.",
        },
        {
          label: "Agradecimento depois da entrega",
          text: "Obrigado pelo pedido, [nome]! Chegou tudo certo e quentinho? Se faltou alguma coisa, me avise agora que a gente resolve.",
        },
        {
          label: "Agradecimento ao cliente fiel",
          text: "[Nome], este foi o seu [número]º pedido com a gente. Obrigado! Na próxima, [brinde ou benefício] é por nossa conta.",
        },
      ],
    },

    { type: "h2", id: "comparativo", text: "Comparativo: opções de chatbot para delivery" },
    {
      type: "table",
      caption: "Formas de automatizar o WhatsApp de um delivery",
      head: ["Opção", "Custo", "Configuração", "Bom para", "Atenção"],
      rows: [
        [
          "Ferramentas do WhatsApp Business",
          "Grátis",
          "Minutos",
          "Saudação, ausência, respostas rápidas e catálogo",
          "Só texto fixo; as ferramentas de pedido saíram do app",
        ],
        [
          "IA da Meta no WhatsApp Business (“IA para Empresas”)",
          "Grátis por enquanto; a Meta anunciou planos pagos",
          "Minutos, se a sua conta tiver acesso",
          "Responder dúvidas frequentes dentro do app",
          "Liberação gradual; desconecta os dispositivos conectados e pode desativar a saudação e a ausência",
        ],
        [
          "Plataformas de cardápio digital",
          "Mensalidade, conforme o plano",
          "Horas",
          "Cardápio com link, carrinho e integração com o caixa",
          "O cliente sai da conversa para pedir no link",
        ],
        [
          "Provedor da Plataforma WhatsApp Business (API oficial)",
          "Mensalidade do provedor e tarifas da Meta por mensagem",
          "Dias a semanas",
          "Redes com alto volume e sistema próprio de pedidos",
          "Desde 1º de outubro de 2026, a Meta cobra também as mensagens de serviço",
        ],
        [
          "Wapzora",
          "Grátis",
          "Cerca de um minuto",
          "Pizzarias, hamburguerias, lanchonetes, marmitarias e restaurantes independentes",
          "Abra o WhatsApp no celular a cada 14 dias; não serve para disparo em massa",
        ],
      ],
    },
    {
      type: "p",
      text: "A IA da própria Meta chegou ao app WhatsApp Business no Brasil em 2026, [com o nome “IA para Empresas”](https://canaltech.com.br/apps/whatsapp-business-ganha-agente-de-ia-para-responder-mensagens-de-clientes/), e vem sendo liberada aos poucos. Segundo a [Central de Ajuda do WhatsApp](https://faq.whatsapp.com/291930066973116), ativá-la desconecta os dispositivos conectados, o que inclui o WhatsApp Web e ferramentas como o Wapzora. Na Plataforma WhatsApp Business, a Meta [cobra pelas mensagens de serviço desde 1º de outubro de 2026](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages/). O Wapzora se conecta pelos Dispositivos conectados e não faz parte da Plataforma WhatsApp Business: use-o para responder quem chama a sua loja, não para mandar promoções em massa.",
    },

    { type: "h2", id: "erros", text: "Erros comuns no chatbot de delivery" },
    {
      type: "ul",
      items: [
        "**Cardápio desatualizado.** Atualize a base de conhecimento sempre que mudar preço, sabor ou taxa de entrega.",
        "**Robô que promete o que a cozinha não cumpre.** Tempo de entrega e item esgotado precisam de regra, como “diga que a equipe confirma o horário”.",
        "**Esconder o humano.** O cliente deve sempre conseguir falar com uma pessoa quando pedir.",
        "**Mandar promoção para todo mundo.** Envie mensagens só para quem falou com você ou aceitou receber, como exige a [Política do WhatsApp Business](https://whatsappbusiness.com/policy/).",
      ],
    },
    {
      type: "p",
      text: "Para calcular quantas horas o robô pode devolver à sua equipe, use a nossa [calculadora de tempo](/#calculator). Se você também vende roupas, acessórios ou outros produtos pelo WhatsApp, veja o [guia de chatbot para loja de roupas](/blog/chatbot-whatsapp-para-loja-de-roupas).",
    },
  ],
  faqs: [
    {
      question: "Qual é o melhor chatbot de WhatsApp para delivery?",
      answer:
        "Depende do volume e do orçamento. Para pizzarias, hamburguerias e restaurantes independentes que querem IA no número atual sem pagar nada, o Wapzora é um criador de chatbots grátis e sem código que tira dúvidas do cardápio, anota pedidos e avisa a cozinha. A IA da Meta no WhatsApp Business é gratuita por enquanto, mas chega aos poucos e desconecta os dispositivos conectados. Redes grandes com sistema próprio costumam usar um provedor da API oficial, que cobra mensalidade e tarifas da Meta por mensagem.",
    },
    {
      question: "Existe chatbot de WhatsApp grátis para delivery?",
      answer:
        "Sim. O Wapzora é totalmente grátis e não exige código: suba o cardápio, crie o agente e conecte o seu número de WhatsApp em cerca de um minuto. As mensagens de saudação, de ausência e as respostas rápidas do WhatsApp Business também são grátis, mas só enviam texto fixo.",
    },
    {
      question: "Como receber pedidos pelo WhatsApp sem pagar comissão?",
      answer:
        "Divulgue o número do WhatsApp no Instagram, no Perfil da Empresa no Google, nos panfletos e nas embalagens, e use um chatbot para anotar o pedido completo. No Wapzora, ative o **Take Order**, escreva as instruções do pedido e coloque o número da cozinha em **Order alerts on WhatsApp**. O pedido não paga comissão, porque não passa por aplicativo de entrega.",
    },
    {
      question: "O chatbot entende pedido por áudio?",
      answer:
        "Sim. Ative **Reply to voice messages** e o agente entende o áudio e responde por escrito. Ative **Read photos** e ele lê o print de um cardápio ou a foto de um prato.",
    },
    {
      question: "O chatbot funciona com o número de WhatsApp que eu já uso?",
      answer:
        "Sim. O Wapzora se conecta ao seu WhatsApp ou WhatsApp Business pelos **Dispositivos conectados**, como o WhatsApp Web. Você continua usando o WhatsApp no celular e pode assumir qualquer conversa quando quiser.",
    },
    {
      question: "Preciso da API oficial do WhatsApp para ter um robô de delivery?",
      answer:
        "Não. A API oficial (Plataforma WhatsApp Business) é necessária para enviar modelos de mensagem aprovados e falar com grandes listas de contatos que aceitaram receber. Para responder quem chama a sua loja, o Wapzora usa o número que você já tem, sem cadastro na API.",
    },
    {
      question: "O WhatsApp vai proibir chatbots?",
      answer:
        "Não para empresas que usam IA para atender os próprios clientes. A mudança nos termos que a Meta anunciou em outubro de 2025 mira empresas de IA que oferecem assistentes de uso geral na Plataforma WhatsApp Business, e a Meta [afirmou ao TechCrunch](https://techcrunch.com/2025/10/18/whatssapp-changes-its-terms-to-bar-general-purpose-chatbots-from-its-platform/) que empresas que usam IA no atendimento não são afetadas. No Brasil, o Cade suspendeu a aplicação desses termos e, [em março de 2026, manteve a suspensão](https://www.cnnbrasil.com.br/economia/negocios/cade-mantem-medida-preventiva-que-obriga-meta-a-permitir-chatbots-de-ia-no-whatsapp/) enquanto investiga o caso.",
    },
    {
      question: "Tem como imprimir pedidos do WhatsApp?",
      answer:
        "Não por um botão do próprio WhatsApp. Você pode copiar a confirmação do pedido no WhatsApp Web e imprimir, imprimir o painel de pedidos de um chatbot como o Wapzora pelo navegador, ou usar um sistema de delivery ligado a uma impressora térmica.",
    },
    {
      question: "Como automatizar pedidos pelo WhatsApp?",
      answer:
        "Suba o cardápio e as taxas de entrega num chatbot com IA, escreva o que ele precisa perguntar (itens, endereço, pagamento) e ligue o registro de pedidos. Ele atende, confirma o total e avisa a cozinha. No Wapzora, isso é grátis e não precisa de código.",
    },
  ],
  sources: [
    {
      title: "Delivery: 26% do faturamento de bares e restaurantes vem do WhatsApp",
      publisher: "Mobile Time",
      url: "https://www.mobiletime.com.br/noticias/14/03/2025/whatsapp-bar-restaurante/",
    },
    {
      title: "Planos iFood: básico ou entregador?",
      publisher: "Saipos",
      url: "https://saipos.com/integracoes/ifood/planos-ifood",
    },
    {
      title: "WhatsApp se consolida nas vendas on-line enquanto Facebook e lojas próprias perdem fôlego",
      publisher: "Agência Sebrae de Notícias",
      url: "https://agenciasebrae.com.br/dados/whatsapp-se-consolida-nas-vendas-on-line-enquanto-facebook-e-lojas-proprias-perdem-folego/",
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
      title: "Upcoming pricing updates for Meta Business Agent, service and utility messages",
      publisher: "Meta for Developers",
      url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages/",
    },
    {
      title: "Cade nega recurso da Meta e mantém chatbots de IA no WhatsApp",
      publisher: "CNN Brasil",
      url: "https://www.cnnbrasil.com.br/economia/negocios/cade-mantem-medida-preventiva-que-obriga-meta-a-permitir-chatbots-de-ia-no-whatsapp/",
    },
    {
      title: "WhatsApp changes its terms to bar general-purpose chatbots from its platform",
      publisher: "TechCrunch",
      url: "https://techcrunch.com/2025/10/18/whatssapp-changes-its-terms-to-bar-general-purpose-chatbots-from-its-platform/",
    },
    {
      title: "About linked devices on the WhatsApp Business app",
      publisher: "WhatsApp Help Center",
      url: "https://faq.whatsapp.com/647349420360876",
    },
  ],
  related: [
    "chatbot-whatsapp-para-loja-de-roupas",
    "chatbot-whatsapp-para-varejo",
    "chatbot-whatsapp-para-ecommerce",
    "chatbot-whatsapp-para-hotel",
    "chatbot-whatsapp-para-imobiliaria",
    "chatbot-whatsapp-para-contabilidade",
  ],
};
