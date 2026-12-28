import type { Post } from "./types";

export const chatbotWhatsappParaProvedorDeInternet: Post = {
  slug: "chatbot-whatsapp-para-provedor-de-internet",
  lang: "pt-BR",
  title: "Chatbot para provedor de internet: suporte, 2ª via e novas instalações no WhatsApp",
  seoTitle: "Chatbot para provedor de internet (grátis)",
  description:
    "Um chatbot para provedor de internet faz a triagem do “estou sem internet”, orienta a 2ª via e chama o suporte. Com mensagens de cobrança. Grátis.",
  section: "Provedores",
  keywords: [
    "chatbot para provedor de internet",
    "chatbot whatsapp provedor de internet",
    "chatbot com ia para provedor de internet",
    "ia para provedor de internet",
    "atendimento para provedor de internet",
    "mensagem de cobrança provedor de internet",
    "chatbot para isp",
    "melhor chatbot para provedor de internet",
    "agente de ia para provedor de internet",
    "atendimento ao cliente provedor de internet",
    "mensagem de cobrança whatsapp",
    "mensagem de cobrança amigável whatsapp",
  ],
  about: [
    { name: "WhatsApp", sameAs: "https://pt.wikipedia.org/wiki/WhatsApp" },
    { name: "Chatbot", sameAs: "https://pt.wikipedia.org/wiki/Chatbot" },
    { name: "Fornecedor de acesso à internet", sameAs: "https://pt.wikipedia.org/wiki/Fornecedor_de_acesso_%C3%A0_internet" },
    { name: "Anatel", sameAs: "https://pt.wikipedia.org/wiki/Ag%C3%AAncia_Nacional_de_Telecomunica%C3%A7%C3%B5es" },
  ],
  published: "2026-12-25",
  updated: "2026-12-28",
  answer:
    "Um chatbot de WhatsApp para provedor de internet responde na hora a quem está sem conexão, faz os primeiros testes com o cliente, orienta a 2ª via do boleto, informa planos e cobertura, anota pedidos de instalação e passa para o suporte o que precisa de um técnico. Com o Wapzora, um criador de chatbots com IA para WhatsApp grátis e sem código, você sobe os planos e o roteiro de suporte, conecta o número do provedor e começa em cerca de um minuto.",
  takeaways: [
    "Provedores de pequeno porte têm 59,3% da banda larga fixa do Brasil: 34,3 milhões de 57,9 milhões de acessos em junho de 2026, segundo os dados abertos da Anatel.",
    "Quando cai uma região, dezenas de clientes escrevem ao mesmo tempo. O robô responde a todos em segundos, e a equipe técnica cuida da rede.",
    "O corte por falta de pagamento tem regra: a Anatel exige notificação e 15 dias de espera antes da suspensão, e o serviço volta em até 1 dia depois do pagamento.",
    "Pedido de cancelamento é direito do cliente a qualquer tempo, mesmo com fatura em aberto. O robô registra e chama a equipe, sem segurar ninguém.",
    "O Wapzora é grátis e sem código: tira dúvidas, anota instalações, faz triagem e consulta o seu sistema de gestão se ele tiver API.",
  ],
  body: [
    { type: "h2", id: "o-que-e", text: "O que é um chatbot para provedor de internet?" },
    {
      type: "p",
      text: "É um atendente automático no WhatsApp do provedor. Ele cuida da primeira conversa: descobre se a pessoa já é cliente ou quer contratar, conduz os testes básicos de quem está sem sinal, explica como pegar a 2ª via, informa planos, prazos e bairros atendidos e chama uma pessoa quando o caso é técnico ou delicado.",
    },
    {
      type: "p",
      text: "A diferença para o menu de “digite 1 para financeiro” é que a IA entende a mensagem como ela chega: “caiu tudo aqui de novo”, “a luz vermelha tá piscando” ou um áudio de quem está sem paciência para menu. Serve para provedores regionais de fibra e de rádio, com dois atendentes ou com vinte.",
    },

    { type: "h2", id: "por-que", text: "Por que provedores regionais usam chatbot no WhatsApp" },
    {
      type: "p",
      text: "O provedor regional é a maior força da banda larga no Brasil. Um levantamento sobre os [dados abertos da Anatel](https://transmitter.com.br/o-provedor-de-pequeno-porte-ja-tem-59-da-banda-larga-fixa-do-brasil-os-numeros-da-base-da-anatel/) mostra que, em junho de 2026, as prestadoras de pequeno porte tinham 34.324.328 dos 57.880.153 acessos fixos do país, ou 59,3%. O que costuma diferenciar o provedor local é o atendimento próximo, e é justamente ele que trava quando a base cresce.",
    },
    {
      type: "ul",
      items: [
        "**Picos imprevisíveis.** Um cabo rompido pode gerar dezenas de mensagens iguais em poucos minutos. O robô avisa a todos sobre a falha conhecida, e o telefone fica livre.",
        "**Muita dúvida repetida.** 2ª via, senha do Wi-Fi, troca de endereço e “qual é o plano de vocês?” ocupam o dia da equipe.",
        "**Suporte fora do horário.** A Anatel exige das prestadoras de pequeno porte atendimento telefônico por no mínimo 8 horas nos dias úteis ([RGC, art. 91](https://informacoes.anatel.gov.br/legislacao/resolucoes/2023/1900-resolucao-765)). O cliente fica sem internet às 21h de sábado do mesmo jeito.",
        "**Venda perdida.** Quem pergunta “vocês atendem o meu bairro?” geralmente está falando com o concorrente também.",
      ],
    },

    { type: "h2", id: "o-que-faz", text: "O que o chatbot do provedor faz" },
    {
      type: "table",
      caption: "Tarefas de um provedor de internet que o chatbot resolve",
      head: ["Tarefa", "O que o chatbot faz", "Recurso do Wapzora"],
      rows: [
        ["Cliente sem internet", "Pergunta sobre energia, luzes da ONU e cabos, sugere reiniciar e resume o caso para o suporte", "Knowledge Base, Human Intervention"],
        ["Foto do equipamento", "Lê a foto das luzes do roteador ou da ONU que o cliente envia", "Read photos"],
        ["Falha em uma região", "Informa o aviso que você escreveu, com bairros e previsão", "System prompt"],
        ["2ª via do boleto", "Envia o link da central do assinante", "Send Text"],
        ["Fatura e situação do contrato", "Consulta o sistema de gestão do provedor", "API Request"],
        ["Planos e cobertura", "Explica velocidades, preços, instalação, fidelidade e bairros atendidos", "Knowledge Base"],
        ["Nova instalação", "Anota nome, endereço completo, plano, dia e período", "Take Order"],
        ["Mudança de endereço", "Coleta o novo endereço e a data desejada", "Take Order"],
        ["Aviso ao técnico", "Manda cada pedido para o WhatsApp de quem monta a agenda", "Order alerts on WhatsApp"],
        ["Interessado que sumiu", "Prepara uma mensagem para quem perguntou do plano e não contratou", "Follow-ups"],
      ],
    },

    { type: "h2", id: "sem-internet", text: "Como o robô atende quem está sem internet" },
    {
      type: "p",
      text: "Boa parte dos chamados se resolve com três ou quatro perguntas, desde que elas venham na ordem certa e uma de cada vez. Escreva este roteiro na base de conhecimento, com o nome e a foto dos equipamentos que você instala:",
    },
    {
      type: "ol",
      items: [
        "**Falha conhecida.** O bairro está na lista de avisos de hoje? Se estiver, informe a previsão e pare por aí.",
        "**Energia e luzes.** O equipamento está ligado? Qual luz está apagada, piscando ou vermelha? Peça uma foto.",
        "**Um aparelho ou todos.** Se só o celular está sem conexão, o problema costuma ser o Wi-Fi da casa, não a rede do provedor.",
        "**Reiniciar.** Tirar da tomada, esperar o tempo que você recomenda, ligar de novo e aguardar as luzes.",
        "**Chamar o suporte.** Se não voltou, o robô passa nome do titular, endereço, o que já foi testado e a foto. O técnico não repete as mesmas perguntas.",
      ],
    },
    {
      type: "note",
      title: "O cliente está usando o 4G",
      text: "Quem escreve sem internet em casa está gastando os dados do celular. Peça para o robô responder em textos curtos e deixar vídeos e PDFs pesados para depois.",
    },

    { type: "h2", id: "segunda-via", text: "O chatbot envia a 2ª via do boleto?" },
    {
      type: "p",
      text: "Sim, de duas formas. A mais simples é criar uma ferramenta **Send Text** com o link da central do assinante, para o cliente entrar com os próprios dados e baixar o boleto ou copiar o Pix.",
    },
    {
      type: "p",
      text: "A outra é ligar o seu sistema de gestão. Se ele tem API, crie uma ferramenta **API Request** em **Tools** (ferramentas) que busca a fatura em aberto e selecione-a no agente. Fatura mostra nome, endereço e dívida, então defina uma confirmação de identidade antes de enviar, e nunca entregue os dados de um titular só porque alguém digitou o CPF dele.",
    },

    { type: "h2", id: "regras-anatel", text: "O que a Anatel exige na cobrança e no cancelamento" },
    {
      type: "p",
      text: "O robô fala em nome do provedor, então precisa conhecer as regras. O [Regulamento Geral de Direitos do Consumidor](https://informacoes.anatel.gov.br/legislacao/resolucoes/2023/1900-resolucao-765) (RGC, Resolução 765/2023) está em vigor desde 1º de setembro de 2025. O art. 90 lista quais artigos valem para prestadoras de pequeno porte, e os da tabela estão na lista.",
    },
    {
      type: "table",
      caption: "Regras do RGC para suspensão e cancelamento",
      head: ["Situação", "O que diz a regra", "Artigo"],
      rows: [
        ["Suspender por falta de pagamento", "Só depois de 15 dias da notificação ao consumidor sobre o débito vencido", "Art. 70"],
        ["O que a notificação traz", "Motivo, regras e prazos, valor e mês do débito, e prazo para o serviço voltar", "Art. 71"],
        ["Encerrar o contrato por débito", "Depois de 60 dias de suspensão, com nova notificação prévia", "Art. 73"],
        ["Religar depois do pagamento", "Em até 1 dia da ciência do pagamento, sem taxa de religação", "Art. 78"],
        ["Multa e juros por atraso", "Multa de até 2% e juros de até 1% ao mês, mais correção", "Art. 78, § 1º"],
        ["Pedido de cancelamento", "A qualquer tempo, por todos os canais de atendimento da oferta, mesmo com débito", "Art. 82"],
        ["Cancelamento feito com atendente", "Efeito imediato, sem cobrança por serviço posterior ao pedido", "Art. 83"],
        ["Retirada do equipamento", "Em até 60 dias do pedido, sem custo para o cliente", "Art. 82, § 2º"],
      ],
    },
    {
      type: "p",
      text: "Para provedores com até 5 mil acessos, o § 5º do art. 90 reduz a lista: valem os direitos básicos do consumidor e os princípios de atendimento do RGC, além do Código de Defesa do Consumidor. Confirme o seu enquadramento com o seu consultor regulatório antes de escrever as respostas do robô.",
    },

    { type: "h2", id: "nunca-sozinho", text: "O que o robô do provedor nunca deve fazer sozinho" },
    {
      type: "ul",
      items: [
        "**Prometer prazo de reparo.** Ele informa a previsão que você escreveu. Sem previsão, diz que a equipe está verificando.",
        "**Segurar cancelamento.** Confirma que recebeu o pedido e chama uma pessoa na mesma hora. Quem registra e envia o comprovante é a equipe.",
        "**Negociar dívida.** Parcelamento, desconto e contestação de cobrança ficam com o financeiro.",
        "**Garantir cobertura.** Bairro atendido não é o mesmo que porta disponível na caixa. A resposta certa é “atendemos a região, e a equipe confirma a viabilidade no seu endereço”.",
        "**Pedir senhas.** Nem a do Wi-Fi, nem a da central do assinante, nem código recebido por SMS.",
        "**Mandar o cliente abrir equipamento ou mexer no poste.** Fibra rompida e cabo caído são serviço de técnico.",
      ],
    },

    { type: "h2", id: "como-configurar", text: "Como configurar um chatbot grátis para o provedor (passo a passo)" },
    {
      type: "p",
      text: "O [Wapzora](/) é um criador de chatbots com IA para WhatsApp, grátis e sem código. Ele se conecta ao número que os assinantes já têm salvo, sem cadastro na API. Criar o agente e conectar o número leva cerca de um minuto. O que toma tempo é escrever um bom roteiro de suporte.",
    },
    { type: "h3", text: "Passo 1: Reúna as informações do provedor" },
    {
      type: "ul",
      items: [
        "Planos com velocidade, preço, taxa de instalação, equipamento incluso e fidelidade",
        "Lista de bairros e cidades atendidos, e a tecnologia em cada um",
        "Roteiro de suporte, com o significado de cada luz dos equipamentos que você usa",
        "Formas de pagamento, vencimentos e link da central do assinante",
        "Horários do suporte, do financeiro e da equipe de campo",
        "Regras de mudança de endereço, suspensão temporária e cancelamento, iguais às do contrato",
      ],
    },
    { type: "h3", text: "Passo 2: Crie a base de conhecimento e o agente" },
    {
      type: "p",
      text: "Abra **Knowledge Base** (base de conhecimento), crie uma base e suba os arquivos. Depois abra **Chat Agents** (agentes de chat), crie um agente, conecte a base e cole um prompt de sistema como este:",
    },
    {
      type: "templates",
      items: [
        {
          label: "Prompt de sistema para provedor de internet",
          text: "Você é o atendente no WhatsApp da [nome do provedor], provedor de internet em [cidades]. Primeiro descubra se a pessoa já é cliente ou quer contratar. Responda só com base na base de conhecimento, com frases curtas e calma, principalmente com quem está sem internet. AVISOS DE HOJE: [nenhum / falha em (bairros), previsão (hora)]. Se o bairro do cliente estiver nos avisos, informe a falha e a previsão e não peça testes. Se não estiver, siga o roteiro de suporte, um passo por vez, e peça uma foto das luzes do equipamento. Se não resolver, chame uma pessoa e resuma o que já foi testado. Nunca prometa prazo de reparo nem viabilidade no endereço, nunca negocie dívidas e nunca peça senhas. Se a pessoa quiser cancelar, diga que o pedido foi recebido e chame uma pessoa, sem tentar convencê-la a ficar.",
        },
      ],
    },
    {
      type: "p",
      text: "Deixe a linha **AVISOS DE HOJE** fácil de achar. Quando uma região cair, quem está no plantão edita essa linha, e a partir dali o robô dá a mesma informação para todo mundo.",
    },
    { type: "h3", text: "Passo 3: Ative os pedidos de instalação" },
    {
      type: "p",
      text: "No agente, abra **Take Order** (receber pedidos), escreva as **Order instructions** (instruções do pedido) e ative **Enable order taking**. Em **Order alerts on WhatsApp**, coloque o número de quem monta a agenda dos técnicos.",
    },
    {
      type: "templates",
      items: [
        {
          label: "Instruções de pedido para provedor",
          text: "Anote dois tipos de pedido. Nova instalação: nome completo, telefone, endereço com número, bairro, cidade e ponto de referência, plano escolhido, se é casa ou apartamento, e o melhor dia e período. Mudança de endereço: nome do titular, endereço atual, endereço novo e data desejada. Repita os dados e peça para a pessoa responder SIM antes de salvar. Diga que a equipe confirma a viabilidade técnica e o agendamento por aqui.",
        },
      ],
    },
    {
      type: "p",
      text: "Os pedidos ficam em **Orders** (pedidos). Use Confirmed quando a viabilidade sair, Processing com o técnico agendado e Completed depois da instalação.",
    },
    { type: "h3", text: "Passo 4: Defina quando uma pessoa assume" },
    {
      type: "p",
      text: "Em **Human Intervention** (intervenção humana), descreva os casos: “O cliente fez os testes e continua sem internet, quer cancelar, contesta uma cobrança, relata cabo caído, reclama pela segunda vez ou cita a Anatel ou o Procon.” Coloque o número do plantão. Se quiser que a equipe termine a conversa, ative **Turn the AI off for that customer after calling a person**.",
    },
    { type: "h3", text: "Passo 5: Conecte o número e teste" },
    {
      type: "p",
      text: "Abra **Phone Numbers**, adicione o número e leia o QR code em **Dispositivos conectados** no WhatsApp do celular. Atribua o número ao agente e teste como um cliente faria: “tô sem net”, uma foto do roteador com luz vermelha, “quero a segunda via”, “atende no [bairro que você não cobre]?” e “quero cancelar”.",
    },
    {
      type: "note",
      title: "Abra o WhatsApp do celular a cada duas semanas",
      text: "O Wapzora funciona como dispositivo conectado, igual ao WhatsApp Web, e responde mesmo com o celular desligado. O WhatsApp desconecta esses dispositivos se o celular principal passar mais de 14 dias sem uso.",
    },

    { type: "h2", id: "mensagens-prontas", text: "Mensagens prontas para provedor de internet" },
    {
      type: "p",
      text: "Troque o texto entre [colchetes]. As mensagens de cobrança são para a sua equipe ou o seu sistema enviar, só para clientes com contrato. Confirme com o seu consultor regulatório se o WhatsApp vale como canal de notificação no seu contrato.",
    },
    {
      type: "templates",
      items: [
        {
          label: "Mensagem de saudação",
          text: "Olá, aqui é a [nome do provedor]! Está sem internet? Me diga o seu bairro e mande uma foto das luzes do aparelho. Quer contratar? Me diga o seu endereço e eu te mostro os planos.",
        },
        {
          label: "Aviso de falha na região",
          text: "Identificamos uma falha que afeta [bairros]. Nossa equipe já está trabalhando nisso, e a previsão de retorno é [hora]. Não precisa reiniciar o aparelho. Avisamos por aqui quando normalizar.",
        },
        {
          label: "Mensagem de lembrete de vencimento",
          text: "Oi, [nome]! Sua fatura da [nome do provedor], de R$ [valor], vence em [data]. Boleto e Pix: [link da central]. Se já pagou, pode ignorar esta mensagem.",
        },
        {
          label: "Mensagem de cobrança com notificação de débito",
          text: "[Nome], a fatura de [mês], no valor de R$ [valor], venceu em [data] e está em aberto. Se não houver pagamento em 15 dias a partir desta mensagem, o serviço poderá ser suspenso, e depois de 60 dias de suspensão o contrato poderá ser encerrado, com possível registro do débito em sistemas de proteção ao crédito. Após o pagamento, o serviço volta em até 1 dia. 2ª via: [link]. Dúvidas ou contestação, responda aqui.",
        },
        {
          label: "Instalação confirmada",
          text: "Tudo certo, [nome]! Sua instalação está marcada para [dia], no período da [manhã/tarde]. Um adulto precisa estar em casa. O técnico [nome] avisa quando estiver a caminho.",
        },
        {
          label: "Pedido de cancelamento recebido",
          text: "Recebemos o seu pedido de cancelamento, [nome]. Um atendente vai registrar agora e enviar o comprovante por aqui, com informações sobre valores em aberto e a retirada do equipamento.",
        },
      ],
    },

    { type: "h2", id: "cobranca-whatsapp", text: "Mensagem de cobrança pelo WhatsApp: modelos amigáveis" },
    {
      type: "p",
      text: "A maioria dos atrasos é esquecimento, então a primeira mensagem não precisa soar como ameaça. E nem pode: o [Código de Defesa do Consumidor](https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm) proíbe expor o cliente ao ridículo ou constranger na cobrança (art. 42). Cobre sempre na conversa particular, nunca em grupo.",
    },
    {
      type: "templates",
      items: [
        {
          label: "Lembrete antes do vencimento",
          text: "Oi, [nome]! Sua fatura de internet, de R$ [valor], vence em [data]. Pix copia e cola: [código]. Se já pagou, pode ignorar esta mensagem.",
        },
        {
          label: "Três dias de atraso",
          text: "Oi, [nome]! Não identificamos o pagamento da fatura de [data], de R$ [valor]. Quer que eu mande a 2ª via atualizada? Se já pagou, me envie o comprovante.",
        },
        {
          label: "Proposta de acordo",
          text: "[Nome], sua fatura de R$ [valor] está em aberto há [número] dias. Se ficou pesado neste mês, dá para dividir em [número] vezes. Quer que o financeiro te chame?",
        },
        {
          label: "Pagamento recebido",
          text: "Pagamento recebido, [nome]. Obrigado! Sua próxima fatura vence em [data]. Se preferir outro dia de vencimento, é só pedir.",
        },
      ],
    },
    { type: "h3", text: "Avisos de manutenção" },
    {
      type: "templates",
      items: [
        {
          label: "Manutenção programada",
          text: "[Nome], na [dia], das [hora] às [hora], vamos trocar equipamentos no seu bairro. A internet pode cair por até [tempo]. Avisamos aqui quando terminar.",
        },
        {
          label: "Serviço restabelecido",
          text: "[Nome], a internet no [bairro] voltou às [hora]. Se a sua ainda não funciona, desligue o roteador da tomada por 30 segundos e ligue de novo. Não resolveu? Responda aqui.",
        },
      ],
    },
    {
      type: "p",
      text: "O aviso em massa para uma região inteira precisa da API oficial ou do sistema do provedor. O Wapzora responde a quem escreve para você.",
    },

    { type: "h2", id: "follow-up", text: "Follow-up: feche quem perguntou do plano" },
    {
      type: "p",
      text: "Em **Follow-ups**, o Wapzora lê as conversas recentes e prepara uma mensagem curta para quem se encaixa nas suas regras. Revise os rascunhos antes de enviar e escreva só para quem procurou o provedor primeiro, como pede a [Política do WhatsApp Business](https://whatsappbusiness.com/policy/).",
    },
    {
      type: "templates",
      items: [
        {
          label: "Regras de follow-up para provedor",
          text: "Faça follow-up com quem perguntou sobre planos ou cobertura e não pediu a instalação, depois de 24 horas: cite o plano ou o bairro que a pessoa mencionou e pergunte se quer que a equipe verifique a viabilidade no endereço. Uma mensagem só, com no máximo duas frases. Não faça follow-up com clientes em suporte, com quem pediu cancelamento, reclamou ou disse que não quer.",
        },
      ],
    },

    { type: "h2", id: "comparativo", text: "Qual é o melhor chatbot para provedor de internet?" },
    {
      type: "p",
      text: "Depende do tamanho da base e de quanto você precisa integrar. Estas são as opções mais comuns:",
    },
    {
      type: "table",
      caption: "Formas de automatizar o WhatsApp de um provedor de internet",
      head: ["Opção", "Custo", "Implantação", "Bom para", "Atenção"],
      rows: [
        ["Mensagens automáticas do WhatsApp Business", "Grátis", "Minutos", "Saudação, ausência e respostas rápidas", "Texto fixo; não faz triagem"],
        ["IA da Meta (“IA para Empresas”)", "Grátis por enquanto; a Meta anunciou planos pagos", "Minutos, se a sua conta tiver acesso", "Dúvidas frequentes dentro do app", "Desconecta os dispositivos conectados"],
        ["Plataforma para provedores na API oficial", "Mensalidade e tarifas da Meta por mensagem", "Dias a semanas", "Bases grandes, com filas, protocolos e integração completa com o sistema de gestão", "Desde 1º de outubro de 2026, a Meta cobra também as mensagens de serviço"],
        ["Wapzora", "Grátis", "Cerca de um minuto", "Provedores regionais que querem responder na hora, no número atual", "Não gera número de protocolo; não serve para disparo em massa"],
      ],
    },
    {
      type: "p",
      text: "Dois detalhes pesam na escolha. A “IA para Empresas” [chegou ao Brasil em 2026](https://canaltech.com.br/apps/whatsapp-business-ganha-agente-de-ia-para-responder-mensagens-de-clientes/), mas ativá-la [desconecta os dispositivos conectados](https://faq.whatsapp.com/291930066973116), o que derruba o WhatsApp Web dos atendentes. E, na plataforma oficial, a Meta [cobra pelas mensagens de serviço](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages/), o que pesa em dia de falha geral. O Wapzora não faz parte dessa plataforma: ele responde a quem chama o provedor.",
    },

    { type: "h2", id: "medir", text: "Como saber se está funcionando" },
    {
      type: "ul",
      items: [
        "**Chamados resolvidos sem técnico:** quantas conversas de “sem internet” terminam depois do reinício.",
        "**Tempo de resposta no pico:** compare o dia de uma falha regional antes e depois do robô.",
        "**Instalações:** pedidos novos em **Orders** por semana e quantos viraram contrato.",
        "**Respostas erradas:** leia uma amostra em **Conversations** (conversas) toda semana e corrija o roteiro, não só a conversa.",
      ],
    },
  ],
  faqs: [
    {
      question: "Qual é o melhor chatbot para provedor de internet?",
      answer:
        "Para provedores regionais que querem responder na hora pelo número que já usam, o Wapzora é uma opção grátis e sem código: faz a triagem de quem está sem internet, informa planos, anota instalações e chama o suporte. Provedores com bases grandes, que precisam de filas, protocolos e integração completa com o sistema de gestão, costumam usar uma plataforma na API oficial do WhatsApp.",
    },
    {
      question: "Existe chatbot grátis para provedor de internet?",
      answer:
        "Sim. O Wapzora é totalmente grátis: você sobe os planos e o roteiro de suporte, cria o agente e conecta o número do provedor em cerca de um minuto. As mensagens automáticas do WhatsApp Business também são grátis, mas só enviam texto fixo.",
    },
    {
      question: "O chatbot consegue enviar a 2ª via do boleto?",
      answer:
        "Consegue. O jeito mais simples é enviar o link da central do assinante com uma ferramenta **Send Text**. Para buscar a fatura direto na conversa, conecte a API do seu sistema de gestão com uma ferramenta **API Request** e exija uma confirmação de identidade antes de mostrar os dados.",
    },
    {
      question: "Quantos dias o provedor precisa esperar para cortar a internet?",
      answer:
        "Pelo art. 70 do regulamento da Anatel (Resolução 765/2023), a suspensão só pode ocorrer depois de 15 dias da notificação ao consumidor sobre o débito vencido. Depois do pagamento, o serviço deve voltar em até 1 dia, sem taxa de religação (art. 78).",
    },
    {
      question: "O cliente pode cancelar a internet pelo WhatsApp?",
      answer:
        "O art. 82 do regulamento da Anatel permite pedir o cancelamento a qualquer tempo e por todos os canais de atendimento disponíveis para a oferta, mesmo com fatura em aberto. Se o WhatsApp é um canal de atendimento do provedor, trate o pedido como válido: o robô confirma o recebimento e chama a equipe para registrar.",
    },
    {
      question: "O robô avisa os clientes quando a internet de uma região cai?",
      answer:
        "Ele responde com o aviso a cada cliente que escreve, assim que você atualiza a informação no agente. O Wapzora não dispara mensagens em massa. Para avisar a base inteira, use os canais em que os clientes aceitaram receber comunicados.",
    },
    {
      question: "Como fazer uma mensagem de cobrança amigável pelo WhatsApp?",
      answer:
        "Diga o valor, a data e a forma de pagar, ofereça a 2ª via e deixe uma saída para quem já pagou. Por exemplo: “Oi, [nome]! Não identificamos o pagamento de [data], de R$ [valor]. Quer a 2ª via? Se já pagou, me mande o comprovante.”",
    },
    {
      question: "Como melhorar o atendimento ao cliente do provedor de internet?",
      answer:
        "Responda na hora ao “estou sem internet” com uma triagem simples, avise sobre quedas antes que o cliente pergunte e dê prazo para cada visita técnica. O chatbot cuida da triagem e do registro. O técnico chega sabendo o endereço e o que já foi testado.",
    },
  ],
  sources: [
    { title: "Resolução nº 765/2023: Regulamento Geral de Direitos do Consumidor de Serviços de Telecomunicações (RGC)", publisher: "Anatel", url: "https://informacoes.anatel.gov.br/legislacao/resolucoes/2023/1900-resolucao-765" },
    { title: "O provedor de pequeno porte já tem 59% da banda larga fixa do Brasil", publisher: "Transmitter, com dados abertos da Anatel", url: "https://transmitter.com.br/o-provedor-de-pequeno-porte-ja-tem-59-da-banda-larga-fixa-do-brasil-os-numeros-da-base-da-anatel/" },
    { title: "WhatsApp Business ganha agente de IA para responder mensagens de clientes", publisher: "Canaltech", url: "https://canaltech.com.br/apps/whatsapp-business-ganha-agente-de-ia-para-responder-mensagens-de-clientes/" },
    { title: "About using Meta Business Agent to chat with customers", publisher: "WhatsApp Help Center", url: "https://faq.whatsapp.com/291930066973116" },
    { title: "Upcoming pricing updates for Meta Business Agent, service and utility messages", publisher: "Meta for Developers", url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages/" },
    { title: "WhatsApp Business Messaging Policy", publisher: "WhatsApp", url: "https://whatsappbusiness.com/policy/" },
    {
      title: "Lei nº 8.078/1990: Código de Defesa do Consumidor",
      publisher: "Planalto",
      url: "https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm",
    },
  ],
  related: [
    "chatbot-whatsapp-para-oficina-mecanica",
    "chatbot-whatsapp-para-varejo",
    "chatbot-whatsapp-para-contabilidade",
    "chatbot-whatsapp-para-ecommerce",
    "chatbot-whatsapp-para-advogados",
    "chatbot-whatsapp-para-escolas",
  ],
};
