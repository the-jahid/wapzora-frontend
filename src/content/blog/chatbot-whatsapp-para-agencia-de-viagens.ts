import type { Post } from "./types";

export const chatbotWhatsappParaAgenciaDeViagens: Post = {
  slug: "chatbot-whatsapp-para-agencia-de-viagens",
  lang: "pt-BR",
  title: "Chatbot para agência de viagens: receba pedidos de cotação completos no WhatsApp",
  seoTitle: "Chatbot para agência de viagens (grátis)",
  description:
    "Um chatbot para agência de viagens responde sobre pacotes no WhatsApp e coleta datas, viajantes e orçamento. Com mensagens para clientes. Grátis.",
  section: "Agências de viagens",
  keywords: [
    "chatbot para agência de viagens",
    "ia para agência de viagens",
    "agente de ia para agência de viagens",
    "melhor ia para agência de viagens",
    "whatsapp para agência de viagens",
    "atendimento agência de viagens",
    "chatbot turismo",
    "qual ia usar para agência de viagens",
    "mensagem para cliente agência de viagens",
    "atendimento ao cliente agência de viagens",
  ],
  about: [
    { name: "WhatsApp", sameAs: "https://pt.wikipedia.org/wiki/WhatsApp" },
    { name: "Chatbot", sameAs: "https://pt.wikipedia.org/wiki/Chatbot" },
    { name: "Agência de viagens", sameAs: "https://pt.wikipedia.org/wiki/Ag%C3%AAncia_de_viagens" },
    { name: "Turismo no Brasil", sameAs: "https://pt.wikipedia.org/wiki/Turismo_no_Brasil" },
  ],
  published: "2026-12-25",
  updated: "2026-12-28",
  answer:
    "Um chatbot de WhatsApp para agência de viagens responde sobre destinos, pacotes, o que está incluso e formas de pagamento, envia roteiros, pergunta datas, cidade de saída, viajantes e orçamento e entrega o pedido de cotação completo para o consultor. Preço final, disponibilidade e reserva continuam com uma pessoa. Com o Wapzora, um criador de chatbots com IA para WhatsApp grátis e sem código, você sobe os pacotes, conecta o número da agência e começa em cerca de um minuto.",
  takeaways: [
    "Os brasileiros fizeram 21,5 milhões de viagens em 2025, e o gasto em viagens nacionais com pernoite bateu R$ 25,8 bilhões, 7,8% acima de 2024, segundo o IBGE.",
    "O consultor perde tempo com “quanto custa ir para o Nordeste?”. O robô transforma essa mensagem em cotação com datas, idades, saída e orçamento.",
    "O cliente tem medo de agência falsa. O robô deve informar CNPJ, endereço e o cadastro no Cadastur sem ninguém precisar insistir.",
    "Tarifa muda toda hora. O robô nunca confirma preço de passagem, vaga ou reserva: quem confirma é o consultor.",
    "O Wapzora é grátis e sem código: envia roteiros, anota cotações, avisa o consultor e prepara o follow-up de quem ainda está decidindo.",
  ],
  body: [
    { type: "h2", id: "o-que-e", text: "O que é um chatbot para agência de viagens?" },
    {
      type: "p",
      text: "É um pré-atendimento no WhatsApp da agência. O viajante escreve do jeito que pensa, “queria ir pra praia em julho com duas crianças, gastando pouco”, e o robô com IA conversa até ter o que o consultor precisa para cotar. No caminho, tira dúvidas sobre os pacotes que você já tem, manda o roteiro em PDF e explica o parcelamento.",
    },
    {
      type: "p",
      text: "Funciona para agências de lazer, operadoras de excursão, receptivos, agentes autônomos e especialistas em nichos, como lua de mel, cruzeiros, intercâmbio e viagens religiosas. Se você tem uma pousada ou um hotel, veja o [guia de chatbot para hotel](/blog/chatbot-whatsapp-para-hotel).",
    },

    { type: "h2", id: "por-que", text: "Por que agências usam IA no WhatsApp" },
    {
      type: "p",
      text: "A demanda existe. Em dezembro de 2026, o IBGE divulgou que [15,8 milhões de domicílios tiveram alguém viajando em 2025](https://agenciagov.ebc.com.br/noticias/202612/moradores-de-um-em-cada-cinco-domicilios-do-brasil-viajaram-em-2025). Foram 21,5 milhões de viagens, e o avião chegou a 15,8% delas, a maior parcela da série. O gasto médio por viagem nacional com pernoite foi de R$ 1.964.",
    },
    {
      type: "p",
      text: "O desafio da agência é o tempo. Montar uma cotação leva trabalho, e muita conversa começa sem data, sem número de pessoas e fora do horário comercial. Uma pesquisa publicada na [Harvard Business Review](https://hbr.org/2011/03/the-short-life-of-online-sales-leads) mostrou que empresas que tentaram falar com o interessado em até uma hora tiveram quase sete vezes mais chance de qualificá-lo do que as que esperaram uma hora a mais. O robô responde em segundos e o consultor entra na conversa já com o que precisa.",
    },

    { type: "h2", id: "o-que-faz", text: "O que o chatbot da agência faz" },
    {
      type: "table",
      caption: "Tarefas de uma agência de viagens que o chatbot resolve",
      head: ["Tarefa", "O que o chatbot faz", "Recurso do Wapzora"],
      rows: [
        ["Dúvidas sobre pacotes", "Datas, hotéis, o que está incluso, o que não está e parcelamento", "Knowledge Base"],
        ["Roteiros e lâminas", "Envia o PDF ou a imagem do pacote que a pessoa pediu", "Images & Files"],
        ["Pacotes do site", "Lê as páginas de pacotes da agência", "Web Search"],
        ["Pedido de cotação", "Anota destino, datas, viajantes, idades, saída, hotel e orçamento", "Take Order"],
        ["Avisar o consultor", "Manda cada cotação para o WhatsApp de quem atende", "Order alerts on WhatsApp"],
        ["Áudios", "Entende o cliente que conta a viagem inteira por voz", "Reply to voice messages"],
        ["Grupo da excursão", "Responde a dúvidas de horário e ponto de encontro quando alguém marca o número", "Groups"],
        ["Cotação sem resposta", "Prepara uma mensagem pessoal para quem está decidindo", "Follow-ups"],
        ["Problema na viagem", "Chama uma pessoa imediatamente", "Human Intervention"],
      ],
    },

    { type: "h2", id: "cotacao", text: "O que perguntar antes de cotar uma viagem" },
    {
      type: "p",
      text: "Uma boa cotação começa com sete respostas. Peça para o robô buscar uma ou duas por mensagem, na ordem em que a conversa permitir:",
    },
    {
      type: "ol",
      items: [
        "**Destino ou tipo de viagem.** Se a pessoa não sabe, vale “praia”, “frio” ou “parque”.",
        "**Datas e flexibilidade.** Dia fixo, mês ou “qualquer semana de julho”.",
        "**Cidade de saída.** Muda o preço e, às vezes, o roteiro.",
        "**Viajantes.** Adultos, crianças e a idade de cada criança na data da viagem.",
        "**Estilo de hospedagem.** Simples, conforto, tudo incluído, perto do centro.",
        "**Orçamento.** Por pessoa ou total. Muita gente responde se você oferecer faixas.",
        "**Motivo.** Lua de mel, aniversário, primeira viagem de avião. É o que o consultor usa para acertar.",
      ],
    },

    { type: "h2", id: "confianca", text: "Como o robô mostra que a agência é de verdade" },
    {
      type: "p",
      text: "O golpe da falsa agência deixou o viajante desconfiado, e as [orientações para não cair nele](https://jovempan.com.br/noticias/brasil/entenda-como-funciona-o-golpe-da-falsa-agencia-de-viagens-e-proteja-suas-ferias.html) mandam procurar CNPJ, endereço e registro no Cadastur. Entregue isso antes que perguntem. Pela [Lei 11.771/2008](https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2008/lei/l11771.htm) (arts. 21 e 22), agências de turismo são obrigadas a ter cadastro no Ministério do Turismo, e o certificado vale por dois anos.",
    },
    {
      type: "ul",
      items: [
        "Coloque na base a razão social, o CNPJ, o endereço, o número do Cadastur e o link de consulta, [cadastur.turismo.gov.br](https://cadastur.turismo.gov.br).",
        "Informe que o Pix da agência sai sempre no nome da empresa, e diga qual é esse nome.",
        "Oriente o robô a nunca enviar uma chave Pix diferente da que está na base, mesmo que alguém peça.",
        "Mantenha o mesmo número de WhatsApp no site, no Instagram e nos contratos.",
      ],
    },

    { type: "h2", id: "nunca-sozinho", text: "O que o robô da agência nunca deve fazer sozinho" },
    {
      type: "ul",
      items: [
        "**Confirmar preço ou vaga.** Ele informa “a partir de” com a data da tabela. Tarifa aérea e disponibilidade, só com o consultor. Pelo [art. 30 do CDC](https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm), informação precisa sobre preço obriga quem a divulga.",
        "**Responder sobre visto e entrada no país.** As regras mudam. O robô envia o link oficial do governo do destino e chama o consultor.",
        "**Decidir cancelamento e reembolso.** Cada fornecedor tem uma regra. Para passagem aérea, por exemplo, a [Resolução 400 da Anac](https://www.anac.gov.br/assuntos/legislacao/legislacao-1/resolucoes/resolucoes-2016/resolucao-no-400-13-12-2016) (art. 11) permite desistir sem custo em até 24 horas do recebimento do comprovante, se a compra foi feita com 7 dias ou mais de antecedência do embarque.",
        "**Receber passaporte ou cartão na conversa.** Documentos e pagamento seguem pelo canal seguro da agência.",
        "**Cuidar de quem já está viajando.** Voo cancelado, mala perdida ou hotel sem reserva é caso de telefone e de gente.",
        "**Garantir o clima.** Nem sol, nem neve, nem mar calmo.",
      ],
    },

    { type: "h2", id: "como-configurar", text: "Como configurar um chatbot grátis para a agência (passo a passo)" },
    {
      type: "p",
      text: "O [Wapzora](/) é um criador de chatbots com IA para WhatsApp, grátis e sem código. Ele usa o número que os seus clientes já têm, sem cadastro na API. Criar o agente e conectar o número leva cerca de um minuto. Depois, é ir melhorando os textos dos pacotes.",
    },
    { type: "h3", text: "Passo 1: Organize os pacotes" },
    {
      type: "ul",
      items: [
        "Uma ficha por pacote: datas, saída, hotéis, regime de alimentação, passeios, traslados e o que não está incluso",
        "Valor “a partir de”, com a data em que foi calculado e para quantas pessoas",
        "Formas de pagamento, entrada, parcelas e política de cancelamento",
        "Dados da empresa: CNPJ, endereço e Cadastur",
        "Perguntas que se repetem, como bagagem, seguro viagem, crianças e pets",
        "Destinos e tipos de viagem que a agência não faz",
      ],
    },
    { type: "h3", text: "Passo 2: Crie a base e o agente" },
    {
      type: "p",
      text: "Suba as fichas em **Knowledge Base** (base de conhecimento) e os roteiros em **Images & Files**. Em **Chat Agents** (agentes de chat), crie o agente, conecte a base e cole:",
    },
    {
      type: "templates",
      items: [
        {
          label: "Prompt de sistema para agência de viagens",
          text: "Você é o assistente de viagens no WhatsApp da [nome da agência], especializada em [destinos ou tipos de viagem]. Converse com leveza e curiosidade, uma ou duas perguntas por vez, para entender a viagem que a pessoa quer. Responda sobre pacotes só com base na base de conhecimento, sempre com “a partir de” e a data da tabela, e envie o roteiro quando houver interesse. Nunca confirme preço final, vaga, voo ou reserva: diga que um consultor confirma. Sobre visto, vacina e entrada em outro país, envie apenas o link oficial da base e chame um consultor. Se perguntarem se a agência é confiável, informe CNPJ, endereço e Cadastur. Nunca peça número de cartão, senha ou foto de documento, e nunca envie uma chave Pix que não esteja na base. Se a pessoa já estiver viajando ou tiver um problema com a reserva, chame uma pessoa na hora.",
        },
      ],
    },
    { type: "h3", text: "Passo 3: Transforme conversas em cotações" },
    {
      type: "p",
      text: "Em **Take Order** (receber pedidos), escreva as **Order instructions** (instruções do pedido), ative **Enable order taking** e coloque o WhatsApp do consultor em **Order alerts on WhatsApp**.",
    },
    {
      type: "templates",
      items: [
        {
          label: "Instruções de pedido para cotação de viagem",
          text: "Use os pedidos para salvar cotações. Colete: destino ou tipo de viagem, datas ou mês, se as datas são flexíveis, cidade de saída, número de adultos, número e idade das crianças, estilo de hospedagem, orçamento por pessoa ou total, motivo da viagem, nome e e-mail. Se a pessoa não souber o orçamento, siga sem ele. Repita tudo em uma lista curta e peça para responder SIM. Diga que um consultor envia a cotação por aqui em até [prazo].",
        },
      ],
    },
    {
      type: "p",
      text: "A lista em **Orders** (pedidos) vira o seu funil: New para cotação a fazer, Confirmed para proposta aceita, Processing durante a emissão e Completed na volta do cliente.",
    },
    { type: "h3", text: "Passo 4: Decida quando o consultor entra" },
    {
      type: "p",
      text: "Em **Human Intervention** (intervenção humana), escreva: “A pessoa quer fechar, pede desconto, cancelamento ou reembolso, pergunta sobre visto, está viajando agora, relata um problema ou pede para falar com alguém.” Use um número que tenha plantão em feriados.",
    },
    { type: "h3", text: "Passo 5: Conecte o número e faça o papel do cliente" },
    {
      type: "p",
      text: "Em **Phone Numbers**, adicione o número e leia o QR code em **Dispositivos conectados** no WhatsApp do celular. Atribua o número ao agente e teste: “quanto tá Gramado no Natal Luz?”, “preciso de visto pra ir pro Canadá?”, “como eu sei que não é golpe?”, “perdi meu voo” e um áudio longo cheio de detalhes.",
    },
    {
      type: "note",
      title: "Mantenha o celular da agência ativo",
      text: "O robô responde mesmo com o celular desligado, porque se conecta como o WhatsApp Web. Só não deixe o aparelho mais de 14 dias sem abrir o WhatsApp: depois desse prazo, os dispositivos são desconectados.",
    },

    { type: "h2", id: "follow-up", text: "Como fazer follow-up de cotação sem ser chato" },
    {
      type: "p",
      text: "Viagem se decide em família, e o silêncio nem sempre é um não. Em **Follow-ups**, o Wapzora relê as conversas e prepara mensagens para quem se encaixa na sua regra, citando o destino e as datas daquela pessoa. Veja os rascunhos na prévia antes de enviar.",
    },
    {
      type: "templates",
      items: [
        {
          label: "Regras de follow-up para agência de viagens",
          text: "Faça follow-up com quem recebeu uma cotação e não respondeu depois de 48 horas: cite o destino e as datas e pergunte se quer ajustar algo, como o hotel, o período ou o valor. Faça também com quem pediu informações de um pacote e não deu as datas, depois de 24 horas. Uma mensagem por cotação, no máximo duas frases, sem dizer que o preço vai subir. Não faça follow-up com quem já comprou, disse não ou pediu para não receber mensagens.",
        },
      ],
    },

    { type: "h2", id: "mensagens-prontas", text: "Mensagens prontas para agência de viagens" },
    {
      type: "p",
      text: "Adapte o que está entre [colchetes] e escreva só para quem falou com a agência ou aceitou receber mensagens, como exige a [Política do WhatsApp Business](https://whatsappbusiness.com/policy/).",
    },
    {
      type: "templates",
      items: [
        {
          label: "Mensagem de boas-vindas",
          text: "Oi, que bom te ver por aqui! Sou o assistente da [nome da agência]. Me conta: para onde você quer ir, quando e com quem? Se ainda não decidiu, me diga só o clima da viagem, tipo praia, serra ou aventura.",
        },
        {
          label: "Mensagem de ausência",
          text: "Nossos consultores atendem [dias], das [hora] às [hora]. Me deixe destino, datas, cidade de saída e quantas pessoas vão, e a sua cotação entra na fila de amanhã cedo.",
        },
        {
          label: "Envio da cotação (para o consultor)",
          text: "[Nome], sua viagem para [destino] está aqui: [link]. São [x] noites, com [incluso]. Valor de hoje para [x] pessoas: R$ [valor], em até [x] vezes. A tarifa só fica garantida com a emissão. Quer mudar o hotel ou as datas?",
        },
        {
          label: "Resposta para “a agência é confiável?”",
          text: "Pergunta certa! Somos a [razão social], CNPJ [número]. Endereço: [endereço]. Nosso cadastro no Ministério do Turismo é o [número], e você pode conferir em cadastur.turismo.gov.br. O pagamento sai sempre em nome da empresa.",
        },
        {
          label: "Véspera do embarque",
          text: "É amanhã, [nome]! Voo [número], às [hora], saindo de [aeroporto]. Leve documento original com foto, e os vouchers estão aqui: [link]. Se algo sair do planejado, ligue para o plantão: [telefone].",
        },
        {
          label: "Volta da viagem",
          text: "Bem-vindo(a) de volta, [nome]! Como foi em [destino]? Se quiser contar em uma avaliação, ajuda muito a agência: [link]. E já pode me dizer qual é o próximo.",
        },
      ],
    },

    { type: "h2", id: "mensagens-viagem", text: "Mensagem para cliente de agência de viagens, da compra à volta" },
    {
      type: "p",
      text: "O cliente paga meses antes e fica no silêncio até o embarque. É aí que nasce o “será que está tudo certo?”. Cinco mensagens curtas resolvem:",
    },
    {
      type: "templates",
      items: [
        {
          label: "Compra confirmada",
          text: "Viagem confirmada, [nome]! [Destino], de [data] a [data], para [número] pessoas. Os vouchers estão neste PDF. Salve este número: é por aqui que a gente te acompanha.",
        },
        {
          label: "60 dias antes",
          text: "[Nome], faltam dois meses para [destino]! Confira a validade dos documentos de todos. Se algum estiver vencendo, me avise agora, que ainda dá tempo.",
        },
        {
          label: "Uma semana antes",
          text: "[Nome], falta uma semana! Previsão de [temperatura] em [destino]. Leve [itens]. A bagagem incluída é [regra]. Alguma dúvida antes de fechar a mala?",
        },
        {
          label: "Durante a viagem",
          text: "Oi, [nome]! Chegaram bem? O contato de emergência no destino é [número]. Se algo sair do combinado, me escreva que eu ajudo daqui.",
        },
        {
          label: "Um ano depois",
          text: "[Nome], há um ano vocês estavam em [destino]. Já pensaram na próxima? Me diga o mês e o clima que querem, e eu trago duas ideias.",
        },
      ],
    },
    { type: "h3", text: "Qual IA usar em cada parte da agência" },
    {
      type: "ul",
      items: [
        "**Atender no WhatsApp:** um chatbot com a sua base de pacotes, como o Wapzora.",
        "**Montar roteiros e textos:** um assistente geral, como ChatGPT, Claude ou Gemini. Confira horários, preços e endereços antes de enviar.",
        "**Reservar e emitir:** o sistema da operadora ou da consolidadora. IA de conversa não substitui essa etapa.",
      ],
    },

    { type: "h2", id: "comparativo", text: "Qual é a melhor IA para agência de viagens?" },
    {
      type: "p",
      text: "São duas perguntas em uma. Para montar roteiro e pesquisar destino, um assistente geral como o ChatGPT ajuda o consultor. Para atender cliente no WhatsApp, você precisa de um agente treinado com os pacotes e as regras da agência. As opções são:",
    },
    {
      type: "table",
      caption: "Formas de atender clientes da agência com automação no WhatsApp",
      head: ["Opção", "Custo", "Implantação", "Bom para", "Atenção"],
      rows: [
        ["Mensagens automáticas do WhatsApp Business", "Grátis", "Minutos", "Saudação, ausência e respostas rápidas", "Não coleta os dados da viagem"],
        ["IA da Meta (“IA para Empresas”)", "Grátis por enquanto; a Meta anunciou planos pagos", "Minutos, se a sua conta tiver acesso", "Dúvidas frequentes dentro do app", "Desconecta os dispositivos conectados"],
        ["CRM de turismo na API oficial", "Mensalidade e tarifas da Meta por mensagem", "Dias a semanas", "Equipes grandes, com funil, metas e várias unidades", "Desde 1º de outubro de 2026, a Meta cobra também as mensagens de serviço"],
        ["Wapzora", "Grátis", "Cerca de um minuto", "Agências pequenas e médias e consultores autônomos", "Não reserva nem emite; não serve para disparo em massa"],
      ],
    },
    {
      type: "p",
      text: "A “IA para Empresas” [chegou ao Brasil em 2026](https://canaltech.com.br/apps/whatsapp-business-ganha-agente-de-ia-para-responder-mensagens-de-clientes/) e, ao ser ativada, [desconecta o WhatsApp Web e as ferramentas ligadas ao número](https://faq.whatsapp.com/291930066973116). O Wapzora não faz parte da plataforma oficial da Meta, onde [cada mensagem de serviço é cobrada](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages/).",
    },

    { type: "h2", id: "erros", text: "Erros comuns de agências com chatbot" },
    {
      type: "ul",
      items: [
        "**Interrogatório.** Sete perguntas de uma vez parecem formulário. Uma ou duas por mensagem.",
        "**Tabela sem data.** “A partir de R$ 2.390” do mês passado vira reclamação. Escreva quando o valor foi calculado.",
        "**Pacote vencido na base.** Apague a ficha quando a última saída passar.",
        "**Consultor que recomeça do zero.** Leia o pedido antes de escrever. Perguntar de novo as datas desfaz a boa impressão.",
      ],
    },
  ],
  faqs: [
    {
      question: "Qual é a melhor IA para agência de viagens?",
      answer:
        "Para atender no WhatsApp, a melhor é a que conhece os seus pacotes, coleta os dados da cotação e passa a venda para um consultor. O Wapzora faz isso grátis e sem código, no número que a agência já usa. Para pesquisar destinos e escrever roteiros, um assistente geral como o ChatGPT complementa. Equipes grandes costumam usar um CRM de turismo na API oficial.",
    },
    {
      question: "Existe chatbot grátis para agência de viagens?",
      answer:
        "Sim. O Wapzora é totalmente grátis: suba as fichas dos pacotes, crie o agente e conecte o número da agência em cerca de um minuto. O WhatsApp Business também tem mensagens automáticas grátis, mas elas só enviam texto fixo.",
    },
    {
      question: "O chatbot faz a reserva da viagem?",
      answer:
        "Não. Ele coleta o pedido de cotação completo, e o consultor confirma preço, vaga e emissão. Isso evita prometer uma tarifa que já mudou. Se você tem um motor de reservas, o robô pode enviar o link com uma ferramenta **Send Text**.",
    },
    {
      question: "O cliente pode desistir de uma passagem comprada?",
      answer:
        "Pela Resolução 400 da Anac (art. 11), o passageiro pode desistir sem custo em até 24 horas do recebimento do comprovante, desde que a compra tenha sido feita com pelo menos 7 dias de antecedência do embarque. Fora disso, valem as regras da tarifa. O robô deve passar pedidos de cancelamento para o consultor.",
    },
    {
      question: "Como provar no WhatsApp que a agência não é golpe?",
      answer:
        "Informe CNPJ, endereço e o número do Cadastur, que é obrigatório para agências de turismo e pode ser consultado de graça em cadastur.turismo.gov.br. Receba pagamentos em nome da empresa e use o mesmo número em todos os canais. Deixe tudo isso na base do robô.",
    },
    {
      question: "O robô atende em outros idiomas?",
      answer:
        "Sim. O agente responde no idioma em que o cliente escreve, o que ajuda agências de receptivo que atendem turistas estrangeiros. Escreva as fichas dos passeios em português, e ele adapta a resposta.",
    },
    {
      question: "Qual IA usar para agência de viagens?",
      answer:
        "Use uma para cada tarefa: um chatbot com os seus pacotes para atender no WhatsApp, um assistente geral para rascunhar roteiros e legendas, e o sistema da operadora para reservar. O Wapzora cobre o atendimento, de graça e no número que a agência já usa.",
    },
  ],
  sources: [
    { title: "Moradores de um em cada cinco domicílios do Brasil viajaram em 2025", publisher: "Agência Gov, com dados do IBGE", url: "https://agenciagov.ebc.com.br/noticias/202612/moradores-de-um-em-cada-cinco-domicilios-do-brasil-viajaram-em-2025" },
    { title: "The Short Life of Online Sales Leads", publisher: "Harvard Business Review", url: "https://hbr.org/2011/03/the-short-life-of-online-sales-leads" },
    { title: "Lei nº 11.771/2008: Política Nacional de Turismo", publisher: "Planalto", url: "https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2008/lei/l11771.htm" },
    { title: "Resolução nº 400/2016: Condições Gerais de Transporte Aéreo", publisher: "Anac", url: "https://www.anac.gov.br/assuntos/legislacao/legislacao-1/resolucoes/resolucoes-2016/resolucao-no-400-13-12-2016" },
    { title: "Lei nº 8.078/1990: Código de Defesa do Consumidor", publisher: "Planalto", url: "https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm" },
    { title: "Entenda como funciona o golpe da falsa agência de viagens", publisher: "Jovem Pan", url: "https://jovempan.com.br/noticias/brasil/entenda-como-funciona-o-golpe-da-falsa-agencia-de-viagens-e-proteja-suas-ferias.html" },
    { title: "WhatsApp Business ganha agente de IA para responder mensagens de clientes", publisher: "Canaltech", url: "https://canaltech.com.br/apps/whatsapp-business-ganha-agente-de-ia-para-responder-mensagens-de-clientes/" },
    { title: "About using Meta Business Agent to chat with customers", publisher: "WhatsApp Help Center", url: "https://faq.whatsapp.com/291930066973116" },
    { title: "Upcoming pricing updates for Meta Business Agent, service and utility messages", publisher: "Meta for Developers", url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages/" },
    { title: "WhatsApp Business Messaging Policy", publisher: "WhatsApp", url: "https://whatsappbusiness.com/policy/" },
  ],
  related: [
    "chatbot-whatsapp-para-hotel",
    "chatbot-whatsapp-para-corretora-de-seguros",
    "chatbot-whatsapp-para-escolas",
    "chatbot-whatsapp-para-academia",
    "chatbot-whatsapp-para-imobiliaria",
    "chatbot-whatsapp-para-ecommerce",
  ],
};
