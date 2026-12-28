import type { Post } from "./types";

export const chatbotWhatsappParaCorretoraDeSeguros: Post = {
  slug: "chatbot-whatsapp-para-corretora-de-seguros",
  lang: "pt-BR",
  title: "Chatbot para corretora de seguros: atenda clientes, colete cotações e avisos de sinistro no WhatsApp",
  seoTitle: "Chatbot para corretora de seguros no WhatsApp",
  description:
    "Um chatbot para corretora de seguros coleta dados de cotação e aviso de sinistro no WhatsApp e chama o corretor. Com mensagens para clientes. Grátis.",
  section: "Seguros",
  keywords: [
    "chatbot para corretora de seguros",
    "ia para corretor de seguros",
    "ia para corretora de seguros",
    "whatsapp para corretor de seguros",
    "chatbot para seguros",
    "como vender seguro pelo whatsapp",
    "mensagem para clientes de seguro",
    "melhor ia para corretor de seguros",
    "agente de ia para corretora de seguros",
    "mensagem de renovação de seguro",
    "mensagem para cliente corretor de seguros",
  ],
  about: [
    { name: "WhatsApp", sameAs: "https://pt.wikipedia.org/wiki/WhatsApp" },
    { name: "Chatbot", sameAs: "https://pt.wikipedia.org/wiki/Chatbot" },
    { name: "Seguro", sameAs: "https://pt.wikipedia.org/wiki/Seguro" },
    { name: "Superintendência de Seguros Privados", sameAs: "https://pt.wikipedia.org/wiki/Superintend%C3%AAncia_de_Seguros_Privados" },
  ],
  published: "2026-12-17",
  updated: "2026-12-28",
  answer:
    "Um chatbot de WhatsApp para corretora de seguros responde às dúvidas mais comuns dos clientes sobre coberturas, renovação e sinistro com base nos seus documentos, coleta os dados para a cotação, registra o primeiro aviso de sinistro com fotos e chama o corretor quando o cliente precisa de orientação. Com o Wapzora, um criador de chatbots com IA para WhatsApp grátis e sem código, você sobe as condições gerais e o material das seguradoras, conecta o seu número e começa em cerca de um minuto.",
  takeaways: [
    "O cliente chama quando algo acontece: uma batida à noite, uma internação no fim de semana, um boleto vencendo. O robô responde na hora, orienta os primeiros passos e avisa o corretor.",
    "A orientação continua com o corretor. Pela Lei 4.594/1964, o exercício da profissão depende de habilitação técnica e registro, e só corretor com cadastro ativo na Susep pode operar. O robô informa e coleta dados; quem recomenda é você.",
    "A Resolução CNSP 382/2020 cobra tratamento adequado do cliente e informações contratuais claras e tempestivas. O robô responde com o texto das seguradoras, não com resumos seus.",
    "Dados de saúde são dados pessoais sensíveis pela LGPD. Declaração de saúde, CPF e dados bancários vão para a proposta da seguradora, não para a conversa.",
    "O Wapzora é grátis e sem código: o robô responde pelas condições gerais, anota pedidos de cotação e avisos de sinistro e avisa você no WhatsApp.",
  ],
  body: [
    { type: "h2", id: "o-que-e", text: "O que é um chatbot para corretora de seguros?" },
    {
      type: "p",
      text: "É um assistente automático no WhatsApp do corretor ou da corretora. Ele responde às perguntas que chegam todo dia, como “o meu seguro cobre vidro?”, “quando vence a renovação?” ou “como abro um sinistro?”, usando as condições gerais, os materiais das seguradoras e as suas perguntas frequentes. Coleta os dados para a cotação, registra o primeiro aviso de sinistro com fotos e chama você quando o cliente precisa de orientação.",
    },
    {
      type: "p",
      text: "Serve para corretores autônomos, corretoras pequenas e médias e assessorias, em seguro auto, residencial, vida, saúde, empresarial e viagem. O robô não substitui o corretor: ele cuida dos primeiros minutos de cada conversa, para você gastar o seu tempo com orientação e venda.",
    },

    { type: "h2", id: "por-que", text: "Por que corretores de seguros usam chatbot no WhatsApp" },
    {
      type: "p",
      text: "O WhatsApp já é o principal canal de comunicação e vendas de 82% dos pequenos negócios brasileiros, segundo o [Sebrae](https://agenciasebrae.com.br/dados/whatsapp-se-consolida-nas-vendas-on-line-enquanto-facebook-e-lojas-proprias-perdem-folego/), e no seguro não é diferente: o cliente manda mensagem para o corretor, não para a seguradora. O chatbot ajuda em três pontos:",
    },
    {
      type: "ul",
      items: [
        "**O cliente chama quando algo acontece.** Batida à noite, internação no fim de semana, boleto vencendo amanhã. O robô responde na hora, orienta os primeiros passos e avisa você.",
        "**Cotação precisa de dados.** Boa parte da conversa de cotação é ir e voltar atrás de data de nascimento, placa, CEP de pernoite ou capital segurado. O robô coleta tudo de uma vez, e a cotação sai mais rápido.",
        "**Pedidos repetidos.** Segunda via da apólice, boleto, telefone da assistência 24 horas, lista de oficinas e hospitais. O robô envia o documento ou o link certo na hora.",
      ],
    },

    { type: "h2", id: "o-que-faz", text: "O que o chatbot da corretora faz" },
    {
      type: "table",
      caption: "Tarefas de uma corretora de seguros que o chatbot resolve",
      head: ["Tarefa", "O que o chatbot faz", "Recurso do Wapzora"],
      rows: [
        ["Tirar dúvidas de cobertura", "Explica coberturas, carências, franquias e assistências com o texto das condições gerais", "Knowledge Base"],
        ["Enviar documentos", "Manda materiais das seguradoras, formulários de sinistro e listas de documentos", "Images & Files"],
        ["Pedidos de cotação", "Coleta os dados que as seguradoras pedem para cotar", "Take Order"],
        ["Aviso de sinistro", "Registra apólice, o que aconteceu, data, hora e local, com fotos dos danos", "Take Order, Read photos"],
        ["Links oficiais", "Envia o portal, o telefone da assistência 24 horas ou a página de pagamento da seguradora", "Send Text"],
        ["Consultar apólices", "Consulta a situação ou o vencimento de uma apólice no seu sistema", "API Request"],
        ["Entender áudio", "Entende o cliente que explica a batida num áudio", "Reply to voice messages"],
        ["Retomar cotações", "Prepara uma mensagem para quem pediu cotação e não respondeu", "Follow-ups"],
        ["Chamar o corretor", "Orientação, recusa de sinistro, cancelamento e reclamação", "Human Intervention"],
      ],
    },

    { type: "h2", id: "regras", text: "Regras do mercado de seguros que o robô precisa respeitar" },
    {
      type: "p",
      text: "Seguro é regulado, e as regras valem para o que o robô diz em seu nome. Os pontos principais:",
    },
    {
      type: "ul",
      items: [
        "**Quem orienta é o corretor habilitado.** A [Lei 4.594/1964](https://www.planalto.gov.br/ccivil_03/leis/l4594.htm), com a redação de 2022, diz no art. 2º que o exercício da profissão de corretor de seguros depende de prévia habilitação técnica e registro. E, segundo o [gov.br](https://www.gov.br/pt-br/servicos/consultar-corretores-susep), somente podem operar no mercado corretores com cadastro ativo na Susep. Indicar qual seguro o cliente deve contratar, ou quanto de cobertura precisa, é trabalho do corretor, não do robô.",
        "**Informação clara e completa.** A [Resolução CNSP 382/2020](https://www.demarest.com.br/resolucao-cnsp-no-382-20-principios-e-obrigacoes-a-serem-observados-pelas-seguradoras-e-intermediarios-no-relacionamento-com-o-cliente/), em vigor desde julho de 2020, cobra das seguradoras e dos intermediários tratamento adequado do cliente e informações contratuais claras, tempestivas e apropriadas. Suba as condições gerais das seguradoras e peça para o robô usar o texto delas, sem resumos que mudem o sentido.",
        "**Dados de saúde são sensíveis.** Pela [LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm) (art. 5º, II), dado referente à saúde é dado pessoal sensível. Na cotação de vida ou saúde, o robô pergunta idades e o tipo de plano, nunca doenças, remédios ou cirurgias. A declaração de saúde vai na proposta da seguradora.",
        "**Transparência sobre a IA.** O robô diz que é um assistente automático e que o cliente pode falar com você quando quiser.",
        "**Registro de tudo.** Cada conversa fica salva em **Conversations** (conversas), o que ajuda quando o cliente pergunta depois o que foi dito.",
      ],
    },

    { type: "h2", id: "nunca-sozinho", text: "O que o robô da corretora nunca deve fazer sozinho" },
    {
      type: "ul",
      items: [
        "**Recomendar seguro ou cobertura.** “Qual plano é melhor para mim?” e “R$ 100 mil de cobertura é suficiente?” precisam de um corretor que conheça o cliente.",
        "**Confirmar cobertura ou vigência.** O robô nunca diz que a apólice está ativa, renovada ou que cobre um evento específico. Só a seguradora e você confirmam isso.",
        "**Decidir sinistro.** O robô registra o aviso e explica o processo, mas nunca diz se o sinistro será pago ou recusado.",
        "**Prometer preço exato.** O prêmio depende da análise da seguradora. Sem tabela atualizada aprovada, o robô diz que você envia a cotação.",
        "**Pedir dados sensíveis ou de pagamento.** Nada de número de cartão, dados bancários, foto de documento ou histórico de saúde na conversa. Boleto e link de pagamento só dos canais oficiais da seguradora, para o cliente não cair em golpe de boleto falso.",
        "**Cancelamento, reclamação e recusa.** Tudo isso vai para você, com prazo de resposta que o cliente possa confiar.",
      ],
    },

    { type: "h2", id: "como-configurar", text: "Como configurar um chatbot grátis para a corretora (passo a passo)" },
    {
      type: "p",
      text: "O [Wapzora](/) é um criador de chatbots com IA para WhatsApp, grátis e sem código. Ele se conecta ao número que os seus clientes já usam, sem cadastro na API nem número novo. Criar o agente e conectar o número leva cerca de um minuto. Reunir os documentos é a maior parte do trabalho.",
    },
    { type: "h3", text: "Passo 1: Reúna os documentos" },
    {
      type: "ul",
      items: [
        "Condições gerais e materiais de cada produto que você vende, das seguradoras",
        "O passo a passo de sinistro de cada ramo: auto, residencial, vida, saúde, viagem",
        "As listas de dados para cotação e de documentos para sinistro",
        "Telefones de assistência 24 horas e links oficiais de cada seguradora",
        "Seu horário de atendimento, contatos e o seu número de registro na Susep",
        "As 20 perguntas que os clientes mais fazem, com as suas respostas",
      ],
    },
    { type: "h3", text: "Passo 2: Crie a base de conhecimento e o agente" },
    {
      type: "p",
      text: "No Wapzora, abra **Knowledge Base** (base de conhecimento), crie uma base e suba os documentos. Em **Images & Files**, adicione formulários e listas de documentos. Crie uma ferramenta **Send Text** para o telefone da assistência 24 horas de cada seguradora. Depois abra **Chat Agents** (agentes de chat), crie um agente, conecte a base e cole um prompt de sistema como este:",
    },
    {
      type: "templates",
      items: [
        {
          label: "Prompt de sistema para corretora de seguros",
          text: "Você é o assistente automático no WhatsApp da [nome da corretora], corretora de seguros com registro na Susep [número], em [cidade], que trabalha com seguros [auto, residencial, vida, saúde] das seguradoras [nomes]. Na primeira resposta, diga que é um assistente automático e que o cliente pode falar com o corretor quando quiser. Responda só com base na base de conhecimento, usando o texto das seguradoras, em mensagens curtas e claras. Colete dados para cotações e avisos de sinistro. Nunca recomende um seguro, uma cobertura ou uma seguradora, e nunca diga que a apólice está ativa, que um evento está coberto ou que um sinistro será pago. Nunca informe o valor exato do seguro se ele não estiver na base. Nunca peça número de cartão, dados bancários, documentos ou informações de saúde. Em orientação, recusa de sinistro, cancelamento e reclamação, chame uma pessoa.",
        },
      ],
    },
    { type: "h3", text: "Passo 3: Ative os pedidos de cotação e os avisos de sinistro" },
    {
      type: "p",
      text: "No agente, abra **Take Order** (receber pedidos), escreva as **Order instructions** (instruções do pedido) e ative **Enable order taking**. Em **Order alerts on WhatsApp**, coloque o seu número, para cada pedido chegar no seu WhatsApp.",
    },
    {
      type: "templates",
      items: [
        {
          label: "Instruções de pedido para corretora de seguros",
          text: "Anote dois tipos de pedido. Pedido de cotação: tipo de seguro, nome completo e cidade. Para seguro auto, anote também marca, modelo, ano, placa, CEP onde o carro dorme, idade do principal condutor e se houve sinistro no último ano. Para residencial, o tipo de imóvel e o CEP. Para vida ou saúde, as idades das pessoas e o capital ou tipo de plano desejado, sem nenhuma informação de saúde. Aviso de sinistro: número da apólice ou placa, nome, o que aconteceu, data, hora e local, e peça fotos dos danos, se houver. Repita os dados e peça para o cliente responder SIM antes de salvar. Na cotação, diga que o corretor envia a proposta. No sinistro, passe os primeiros passos que estão na base de conhecimento e o telefone da assistência 24 horas.",
        },
      ],
    },
    {
      type: "p",
      text: "Ative **Read photos** (ler fotos) e **Reply to voice messages** (responder áudios), para o robô entender fotos de danos e áudios. Cada pedido aparece em **Orders** (pedidos), onde você anota, muda o status e exporta tudo em CSV.",
    },
    { type: "h3", text: "Passo 4: Defina quando você assume" },
    {
      type: "p",
      text: "Em **Human Intervention** (intervenção humana), descreva quando chamar você: “O cliente pergunta qual seguro contratar ou quanto de cobertura precisa, contesta um sinistro, quer cancelar, reclama, ou relata acidente com vítima ou morte.” Coloque o seu número e, para conversas que você prefere terminar, ative **Turn the AI off for that customer after calling a person**.",
    },
    { type: "h3", text: "Passo 5: Conecte o número e teste" },
    {
      type: "p",
      text: "Abra **Phone Numbers**, adicione o seu número e leia o QR code em **Dispositivos conectados** no WhatsApp do celular. Atribua o número ao agente e teste as perguntas difíceis: “qual seguro é melhor para mim?”, “meu sinistro vai ser pago?”, um cliente que manda o número do cartão, além de um áudio contando uma batida.",
    },
    {
      type: "note",
      title: "Mantenha o WhatsApp ativo no celular",
      text: "O Wapzora se conecta pelos **Dispositivos conectados**, como o WhatsApp Web, então continua respondendo com o celular desligado. O WhatsApp desconecta os dispositivos se o celular principal ficar mais de 14 dias sem uso: abra o WhatsApp no celular pelo menos a cada duas semanas.",
    },

    { type: "h2", id: "follow-up", text: "Follow-up: retome a cotação sem ser insistente" },
    {
      type: "p",
      text: "Muito cliente pede cotação e some. Em **Follow-ups**, o Wapzora lê as conversas recentes e prepara uma mensagem curta e pessoal para quem se encaixa nas suas regras. Você revisa cada rascunho antes do envio. Mande mensagem só para quem falou com você primeiro e pare assim que a pessoa pedir.",
    },
    {
      type: "templates",
      items: [
        {
          label: "Regras de follow-up para corretora de seguros",
          text: "Faça follow-up com clientes que receberam uma cotação mas não responderam, depois de 48 horas. Mencione o tipo de seguro e ofereça tirar dúvidas ou ajustar a cobertura. Use no máximo duas frases, sem pressão. Não faça follow-up com quem disse não, reclamou, abriu sinistro nesta semana ou pediu para não ser contatado.",
        },
      ],
    },

    { type: "h2", id: "mensagens-prontas", text: "Mensagens prontas para corretor de seguros no WhatsApp" },
    {
      type: "p",
      text: "Use estes modelos como mensagem de saudação e mensagens automáticas do WhatsApp Business, ou dê ao chatbot como exemplo de tom. Troque o texto entre [colchetes].",
    },
    {
      type: "templates",
      items: [
        {
          label: "Mensagem de saudação",
          text: "Olá, obrigado por chamar a [nome da corretora]! Sou o assistente automático. Posso tirar dúvidas sobre o seu seguro, ajudar a abrir um sinistro ou anotar os dados para uma cotação. Se quiser falar com o [nome do corretor], é só pedir.",
        },
        {
          label: "Mensagem de ausência",
          text: "Obrigado pela mensagem! Nosso horário de atendimento já acabou. Se você sofreu um acidente, responda SINISTRO que eu passo os primeiros passos e o telefone da assistência 24 horas. Para o resto, respondemos a partir das [hora].",
        },
        {
          label: "Cotação recebida",
          text: "Obrigado, [nome]! Já passei os dados do seu seguro [tipo] para o [nome do corretor], que envia a cotação até [dia ou hora]. Dúvidas até lá? É só responder aqui.",
        },
        {
          label: "Primeiros passos no sinistro",
          text: "Sinto muito, [nome]. Primeiro, veja se todos estão bem. Depois: 1) fotografe os danos, 2) anote os dados do outro veículo e do motorista, 3) não assuma a culpa no local, 4) siga as orientações da seguradora sobre boletim de ocorrência. Assistência 24 horas: [telefone]. Mande as fotos aqui que eu passo o aviso para o [nome do corretor] agora.",
        },
        {
          label: "Lembrete de renovação (para quem aceitou receber)",
          text: "Oi, [nome]! Seu seguro [tipo] com a [seguradora] vence em [data]. Quer renovar do jeito que está ou rever a cobertura? É só responder aqui que o [nome do corretor] cuida de tudo.",
        },
        {
          label: "Pedido de orientação",
          text: "Boa pergunta! A resposta depende da sua situação, então já pedi para o [nome do corretor], corretor habilitado, falar com você por aqui.",
        },
        {
          label: "Pedido de indicação",
          text: "Obrigado pela confiança, [nome]! Se algum amigo ou familiar precisar de seguro, vamos gostar de ajudar. É só passar este número.",
        },
      ],
    },

    { type: "h2", id: "renovacao", text: "Mensagem de renovação de seguro: do primeiro aviso ao último dia" },
    {
      type: "p",
      text: "Renovação deixada para a última semana vira desconto ou cliente perdido. Comece um mês antes e mude o assunto a cada contato:",
    },
    {
      type: "templates",
      items: [
        {
          label: "30 dias antes",
          text: "Oi, [nome]! O seguro do seu [bem] vence em [data]. Mudou alguma coisa no último ano, como endereço, garagem ou quem dirige? Com isso eu já peço as cotações.",
        },
        {
          label: "15 dias antes",
          text: "[Nome], recebi [número] propostas para o seu seguro. A principal diferença entre elas é [franquia ou cobertura]. Posso te explicar em cinco minutos hoje ou amanhã?",
        },
        {
          label: "5 dias antes",
          text: "[Nome], seu seguro vence em [data]. Para não ficar sem cobertura, preciso do seu “sim” até [data]. Ficou alguma dúvida na proposta?",
        },
        {
          label: "Último dia",
          text: "[Nome], a sua apólice termina hoje, às [hora]. Depois disso, o [bem] fica sem cobertura. Me liga no [número] que a gente resolve agora.",
        },
        {
          label: "Depois de renovar",
          text: "Renovado, [nome]! A apólice nova vale até [data]. Guarde o número da assistência: [número]. Se precisar em qualquer hora, comece por ele.",
        },
      ],
    },
    {
      type: "p",
      text: "Mande só para quem é cliente e deixe comparação de cobertura com o corretor. O chatbot pode receber as respostas (“mudei de endereço”) e registrar tudo para você cotar.",
    },

    { type: "h2", id: "comparativo", text: "Comparativo: opções de chatbot para corretora de seguros" },
    {
      type: "table",
      caption: "Formas de automatizar o WhatsApp de um corretor de seguros",
      head: ["Opção", "Custo", "Implantação", "Bom para", "Atenção"],
      rows: [
        [
          "Mensagens automáticas do WhatsApp Business",
          "Grátis",
          "Minutos",
          "Saudação, ausência e respostas rápidas",
          "Só texto fixo; não responde perguntas novas",
        ],
        [
          "IA da Meta no WhatsApp Business (“IA para Empresas”)",
          "Grátis por enquanto; a Meta anunciou planos pagos",
          "Minutos, se a sua conta tiver acesso",
          "Responder dúvidas frequentes dentro do app",
          "Liberação gradual; desconecta os dispositivos conectados",
        ],
        [
          "Plataforma de seguradora ou provedor da API oficial",
          "Mensalidade e tarifas da Meta por mensagem",
          "Semanas",
          "Seguradoras e grandes corretoras com sistema de apólices e listas com consentimento",
          "Desde 1º de outubro de 2026, a Meta cobra também as mensagens de serviço",
        ],
        [
          "Wapzora",
          "Grátis",
          "Cerca de um minuto",
          "Corretores autônomos e corretoras pequenas e médias",
          "Abra o WhatsApp no celular a cada 14 dias; não serve para disparo em massa",
        ],
      ],
    },
    {
      type: "p",
      text: "A IA da própria Meta chegou ao app WhatsApp Business no Brasil em 2026, [com o nome “IA para Empresas”](https://canaltech.com.br/apps/whatsapp-business-ganha-agente-de-ia-para-responder-mensagens-de-clientes/). Segundo a [Central de Ajuda do WhatsApp](https://faq.whatsapp.com/291930066973116), ativá-la desconecta os dispositivos conectados, o que inclui o WhatsApp Web e ferramentas como o Wapzora. Na Plataforma WhatsApp Business, a Meta [cobra pelas mensagens de serviço desde 1º de outubro de 2026](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages/). O Wapzora não faz parte dessa plataforma: serve para responder quem chama a corretora, não para disparos em massa.",
    },

    { type: "h2", id: "medir", text: "Como saber se o chatbot está funcionando" },
    {
      type: "ul",
      items: [
        "**Tempo de resposta:** quanto o cliente espera pela primeira resposta, principalmente fora do horário.",
        "**Pedidos de cotação:** quantos chegam em **Orders** por mês e quantos viraram apólice.",
        "**Avisos de sinistro:** se cada aviso chegou com os dados que a seguradora pede.",
        "**Pedidos de orientação:** leia uma amostra das conversas em **Conversations** toda semana. Se muitos clientes pedem recomendação, confira se o robô chama você rápido.",
      ],
    },

    { type: "h2", id: "erros", text: "Erros comuns de corretores com chatbot" },
    {
      type: "ul",
      items: [
        "**Subir resumos próprios.** Use o texto das seguradoras, para o robô nunca prometer cobertura que a apólice não dá.",
        "**Tabela de preços antiga.** Prêmio desatualizado vira reclamação. Deixe o valor exato para a cotação.",
        "**Deixar o robô vender.** “Esse plano é perfeito para você” é recomendação. O robô fica nos fatos e nas perguntas.",
        "**Disparar para listas.** Lembretes de renovação só para quem aceitou receber, como exige a [Política do WhatsApp Business](https://whatsappbusiness.com/policy/), e nunca compre listas de contatos.",
      ],
    },
    {
      type: "p",
      text: "Atende empresas também? O [guia de chatbot para contabilidade](/blog/chatbot-whatsapp-para-contabilidade) mostra como organizar documentos e prazos no WhatsApp.",
    },
  ],
  faqs: [
    {
      question: "Qual é a melhor IA para corretor de seguros?",
      answer:
        "Para atender pelo WhatsApp, a melhor IA é a que responde com o texto das seguradoras, coleta os dados de cotação e sinistro e chama você para orientar o cliente. O Wapzora é um criador de chatbots com IA para WhatsApp, grátis e sem código, que faz isso no número que você já usa. Seguradoras e grandes corretoras costumam usar plataformas na API oficial do WhatsApp integradas ao sistema de apólices.",
    },
    {
      question: "Existe chatbot grátis para corretora de seguros?",
      answer:
        "Sim. O Wapzora é totalmente grátis: suba as condições gerais e as perguntas frequentes, crie o agente e conecte o seu número em cerca de um minuto. As mensagens automáticas do WhatsApp Business também são grátis, mas só enviam texto fixo.",
    },
    {
      question: "O chatbot pode fazer cotação de seguro?",
      answer:
        "Ele coleta todos os dados que a seguradora pede para cotar, como placa, CEP de pernoite e idade do condutor, e salva o pedido para você. O valor exato depende da análise da seguradora, então o robô diz que o corretor envia a cotação.",
    },
    {
      question: "A IA pode orientar o cliente sobre qual seguro contratar?",
      answer:
        "Não deve. Pela Lei 4.594/1964, o exercício da profissão de corretor depende de habilitação técnica e registro, e só corretor com cadastro ativo na Susep pode operar. O robô explica o que está nos documentos e coleta dados; a recomendação é sua.",
    },
    {
      question: "O chatbot ajuda no sinistro?",
      answer:
        "Sim, nos primeiros passos. Ele orienta o cliente depois de um acidente, registra o aviso com apólice, o que aconteceu e fotos dos danos, passa o telefone da assistência 24 horas e avisa você na hora. Ele nunca diz se o sinistro será pago.",
    },
    {
      question: "O chatbot pode mandar lembrete de renovação?",
      answer:
        "Só para clientes que aceitaram receber mensagens no WhatsApp. Em **Follow-ups**, o Wapzora prepara mensagens para quem está nas conversas recentes e se encaixa nas suas regras, e você revisa cada uma. Campanhas grandes de renovação para listas com consentimento exigem a API oficial com modelos aprovados.",
    },
    {
      question: "O WhatsApp vai proibir chatbots?",
      answer:
        "Não para corretores que usam IA para atender os próprios clientes. A mudança nos termos que a Meta anunciou em outubro de 2025 mira empresas de IA que oferecem assistentes de uso geral na Plataforma WhatsApp Business, e a Meta [afirmou ao TechCrunch](https://techcrunch.com/2025/10/18/whatssapp-changes-its-terms-to-bar-general-purpose-chatbots-from-its-platform/) que empresas que usam IA no atendimento não são afetadas. No Brasil, o Cade suspendeu a aplicação desses termos e, [em março de 2026, manteve a suspensão](https://www.cnnbrasil.com.br/economia/negocios/cade-mantem-medida-preventiva-que-obriga-meta-a-permitir-chatbots-de-ia-no-whatsapp/) enquanto investiga o caso.",
    },
    {
      question: "Como escrever uma mensagem de renovação de seguro?",
      answer:
        "Diga qual bem, a data de vencimento e faça uma pergunta que ajude na cotação. Por exemplo: “Oi, [nome]! O seguro do seu [carro] vence em [data]. Mudou endereço, garagem ou quem dirige?” Comece 30 dias antes.",
    },
    {
      question: "O que é um agente de IA para corretora de seguros?",
      answer:
        "É um assistente que conversa com o cliente e também executa tarefas: coleta os dados da cotação, registra o pedido, avisa o corretor e prepara o follow-up. A orientação sobre qual seguro contratar continua com o corretor habilitado.",
    },
  ],
  sources: [
    {
      title: "Lei nº 4.594/1964: regula a profissão de corretor de seguros",
      publisher: "Planalto",
      url: "https://www.planalto.gov.br/ccivil_03/leis/l4594.htm",
    },
    {
      title: "Consultar corretores (Susep)",
      publisher: "gov.br",
      url: "https://www.gov.br/pt-br/servicos/consultar-corretores-susep",
    },
    {
      title: "Resolução CNSP nº 382/20: princípios e obrigações no relacionamento com o cliente",
      publisher: "Demarest",
      url: "https://www.demarest.com.br/resolucao-cnsp-no-382-20-principios-e-obrigacoes-a-serem-observados-pelas-seguradoras-e-intermediarios-no-relacionamento-com-o-cliente/",
    },
    {
      title: "Lei nº 13.709/2018: Lei Geral de Proteção de Dados Pessoais (LGPD)",
      publisher: "Planalto",
      url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm",
    },
    {
      title: "WhatsApp se consolida nas vendas on-line enquanto Facebook e lojas próprias perdem fôlego",
      publisher: "Agência Sebrae de Notícias",
      url: "https://agenciasebrae.com.br/dados/whatsapp-se-consolida-nas-vendas-on-line-enquanto-facebook-e-lojas-proprias-perdem-folego/",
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
  ],
  related: [
    "chatbot-whatsapp-para-contabilidade",
    "chatbot-whatsapp-para-advogados",
    "chatbot-whatsapp-para-concessionaria",
    "chatbot-whatsapp-para-imobiliaria",
    "chatbot-whatsapp-para-oficina-mecanica",
    "chatbot-whatsapp-para-agencia-de-viagens",
  ],
};
