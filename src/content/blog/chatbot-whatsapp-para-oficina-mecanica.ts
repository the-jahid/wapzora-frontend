import type { Post } from "./types";

export const chatbotWhatsappParaOficinaMecanica: Post = {
  slug: "chatbot-whatsapp-para-oficina-mecanica",
  lang: "pt-BR",
  title: "Chatbot para oficina mecânica: atenda no WhatsApp sem sair de baixo do carro",
  seoTitle: "Chatbot para oficina mecânica (grátis)",
  description:
    "Um chatbot para oficina mecânica responde no WhatsApp e anota carro, placa e defeito. Com modelo de orçamento de oficina para copiar. Grátis.",
  section: "Oficinas",
  keywords: [
    "chatbot para oficina mecânica",
    "ia para oficina mecânica",
    "melhor ia para oficina mecânica",
    "whatsapp para oficina mecânica",
    "mensagem para clientes de oficina mecânica",
    "como atrair clientes para oficina mecânica",
    "orçamento de oficina mecânica",
    "modelo de orçamento oficina mecânica",
    "como fazer um orçamento de oficina mecânica",
    "modelo de orçamento de serviço oficina",
    "mensagem para cliente de oficina",
  ],
  about: [
    { name: "WhatsApp", sameAs: "https://pt.wikipedia.org/wiki/WhatsApp" },
    { name: "Chatbot", sameAs: "https://pt.wikipedia.org/wiki/Chatbot" },
    { name: "Oficina mecânica" },
    { name: "Manutenção automotiva" },
  ],
  published: "2026-12-25",
  updated: "2026-12-28",
  answer:
    "Um chatbot de WhatsApp para oficina mecânica responde enquanto a equipe trabalha: informa serviços, horários e endereço, anota modelo, ano, placa e o que o carro está fazendo, recebe fotos e áudios, registra o dia preferido para a avaliação e avisa o mecânico. Ele não dá diagnóstico nem fecha orçamento. Com o Wapzora, um criador de chatbots com IA para WhatsApp grátis e sem código, você sobe a lista de serviços, conecta o número da oficina e começa em cerca de um minuto.",
  takeaways: [
    "Os carros estão ficando velhos: a idade média dos automóveis no Brasil chegou a 11 anos e 5 meses em 2025, segundo o Sindipeças. Mais idade é mais manutenção.",
    "Confiança vale mais que preço. Em pesquisa do IQA com a Ipsos, 33% escolhem a oficina pela confiança nos profissionais, e só 8% pelo preço.",
    "O Código de Defesa do Consumidor exige orçamento prévio e autorização expressa antes do serviço. O “pode fazer” do cliente precisa ficar registrado.",
    "O robô recebe o carro na conversa, com placa, sintoma e foto, mas quem diz o que o carro tem é o mecânico, com o carro na oficina.",
    "O Wapzora é grátis e sem código: anota avaliações, chama você em casos de risco e prepara o lembrete de quem pediu preço e não voltou.",
  ],
  body: [
    { type: "h2", id: "o-que-e", text: "O que é um chatbot para oficina mecânica?" },
    {
      type: "p",
      text: "É alguém no balcão do WhatsApp enquanto você está com a mão na graxa. O cliente escreve “meu Onix tá fazendo um barulho quando freia, quanto fica?”, e o robô com IA responde na hora: pergunta ano e placa, quando o barulho aparece, aceita um áudio se for mais fácil explicar, explica que o preço depende da avaliação e pergunta qual dia é melhor para trazer.",
    },
    {
      type: "p",
      text: "Serve para mecânica geral, autoelétrica, funilaria e pintura, ar-condicionado, pneus e alinhamento, troca de óleo e oficina de motos. Se você vende carros, veja o [guia de chatbot para concessionária](/blog/chatbot-whatsapp-para-concessionaria).",
    },

    { type: "h2", id: "por-que", text: "Por que oficinas perdem cliente no WhatsApp" },
    {
      type: "p",
      text: "Serviço não falta. Segundo o Relatório da Frota Circulante 2026 do Sindipeças, [a idade média dos automóveis é de 11 anos e 5 meses](https://www.vrum.com.br/mercado/2026/07/7453060-frota-brasileira-envelhece-e-achar-pecas-de-reposicao-vira-um-desafio.html), e a frota envelhece desde 2014. Também não falta concorrente: o Sindirepa estimava [cerca de 118 mil oficinas independentes](https://diariodeturismo.com.br/oficina-transparente-vende-mais-o-que-o-cliente-quer-ver-antes-de-aprovar-o-orcamento/) no país em janeiro de 2026.",
    },
    {
      type: "p",
      text: "O que decide é a confiança. Em outubro de 2026, uma [pesquisa do IQA com a Ipsos](https://www.itatiaia.com.br/auto/manutencao-de-automoveis-confianca-pesa-mais-que-preco-na-escolha-dos-brasileiros-revela-estudo/), com 400 donos de veículos, mostrou os motivos da escolha:",
    },
    {
      type: "table",
      caption: "Principal motivo para escolher onde fazer a manutenção (IQA/Ipsos, 2026)",
      head: ["Motivo", "Entrevistados"],
      rows: [
        ["Confiança nos profissionais", "33%"],
        ["Qualidade e garantia dos serviços", "17%"],
        ["Preço", "8%"],
      ],
    },
    {
      type: "p",
      text: "Confiança começa na primeira resposta. Mensagem visualizada às 9h e respondida às 18h diz ao cliente como vai ser o resto. O robô segura essa ponta: responde rápido, explica com clareza e nunca inventa um preço para agradar.",
    },

    { type: "h2", id: "o-que-faz", text: "O que o chatbot da oficina faz" },
    {
      type: "table",
      caption: "Tarefas de uma oficina mecânica que o chatbot resolve",
      head: ["Tarefa", "O que o chatbot faz", "Recurso do Wapzora"],
      rows: [
        ["Dúvidas do dia a dia", "Serviços, marcas atendidas, horário, endereço, garantia e formas de pagamento", "Knowledge Base"],
        ["Preço de serviço tabelado", "Informa valores que você já fixou, como troca de óleo ou alinhamento", "Knowledge Base"],
        ["Relato do defeito", "Pergunta modelo, ano, placa, km, sintoma e quando ele aparece", "Take Order"],
        ["Áudio e foto", "Entende o áudio do cliente e lê a foto do painel ou da peça", "Reply to voice messages, Read photos"],
        ["Pedido de avaliação", "Anota dia e período preferidos e avisa a oficina", "Take Order, Order alerts on WhatsApp"],
        ["“Meu carro ficou pronto?”", "Chama você, ou consulta o sistema da oficina se ele tiver API", "Human Intervention, API Request"],
        ["Localização e guincho", "Envia o link do mapa e o telefone do guincho parceiro", "Send Text"],
        ["Pediu preço e sumiu", "Prepara uma mensagem lembrando da avaliação", "Follow-ups"],
      ],
    },

    { type: "h2", id: "orcamento", text: "O chatbot pode passar orçamento pelo WhatsApp?" },
    {
      type: "p",
      text: "Ele informa preço de serviço tabelado. Orçamento de conserto, só depois que alguém viu o carro. E a lei diz como ele deve ser. O [Código de Defesa do Consumidor](https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm) tem quatro regras que toda oficina precisa conhecer:",
    },
    {
      type: "table",
      caption: "Orçamento de oficina no Código de Defesa do Consumidor",
      head: ["Regra", "O que significa na prática", "Artigo"],
      rows: [
        ["Orçamento prévio e detalhado", "Mão de obra, peças, condições de pagamento e datas de início e término", "Art. 40"],
        ["Validade de 10 dias", "Conta do recebimento pelo cliente, salvo se vocês combinarem outro prazo", "Art. 40, § 1º"],
        ["Autorização expressa", "É prática abusiva fazer o serviço sem orçamento e sem o “sim” do cliente", "Art. 39, VI"],
        ["Peças originais ou equivalentes", "Peças novas e adequadas, ou que mantenham a especificação do fabricante, salvo autorização do cliente", "Art. 21"],
      ],
    },
    {
      type: "p",
      text: "Aqui o WhatsApp ajuda a oficina: o orçamento enviado e o “pode fazer” ficam por escrito, com data e hora. Apareceu outro defeito com o carro desmontado? Mande foto, novo valor e espere o novo “sim”. Depois de aprovado, o orçamento só muda se os dois concordarem (art. 40, § 2º). E o cliente tem 90 dias para reclamar de defeito aparente em serviço durável (art. 26, II).",
    },

    { type: "h2", id: "modelo-orcamento", text: "Modelo de orçamento de oficina mecânica para copiar" },
    {
      type: "p",
      text: "Você não precisa de planilha para mandar um orçamento correto. Este modelo cabe numa mensagem e traz o que o art. 40 do Código de Defesa do Consumidor pede: mão de obra, materiais, condições de pagamento e datas.",
    },
    {
      type: "templates",
      items: [
        {
          label: "Orçamento completo",
          text: "ORÇAMENTO nº [número] – [nome da oficina]\nCNPJ: [número] | Data: [data] | Válido até: [data]\n\nCliente: [nome]\nVeículo: [modelo, ano] | Placa: [placa] | Km: [km]\n\nProblema relatado: [descrição]\nO que encontramos: [diagnóstico]\n\nPeças\n• [peça, marca] – [quantidade] × R$ [valor]\n• [peça, marca] – [quantidade] × R$ [valor]\nSubtotal: R$ [valor]\n\nMão de obra\n• [serviço] – R$ [valor]\nSubtotal: R$ [valor]\n\nTOTAL: R$ [valor]\nPagamento: [condições]\nInício: [data] | Entrega: [data]\nGarantia: [prazo]\n\nPara autorizar, responda: APROVO o orçamento [número].",
        },
        {
          label: "Orçamento de funilaria e pintura",
          text: "ORÇAMENTO nº [número] – [nome da oficina]\nVeículo: [modelo] | Placa: [placa]\n\n• Desamassar [peça] – R$ [valor]\n• Pintura de [peça], cor [código] – R$ [valor]\n• Polimento – R$ [valor]\n• Peças: [lista] – R$ [valor]\n\nTOTAL: R$ [valor] | Prazo: [número] dias úteis\nFotos do antes em anexo. Responda APROVO para começar.",
        },
      ],
    },
    { type: "h3", text: "Como fazer um orçamento de oficina mecânica em 5 passos" },
    {
      type: "ol",
      items: [
        "**Anote os dados antes de abrir o capô:** cliente, telefone, modelo, placa e quilometragem.",
        "**Fotografe o defeito.** A foto explica o preço melhor do que o nome da peça.",
        "**Separe peça de mão de obra.** O cliente compara, e a lei pede.",
        "**Coloque prazo e validade.** Sem prazo combinado, o orçamento vale por 10 dias.",
        "**Espere o “aprovo” por escrito.** Apareceu outro defeito? Faça um orçamento novo só para ele.",
      ],
    },
    {
      type: "p",
      text: "O chatbot não monta o orçamento, porque não viu o carro. Ele adianta o passo 1: quando o cliente chega, os dados já estão em **Orders** (pedidos).",
    },

    { type: "h2", id: "nunca-sozinho", text: "O que o robô da oficina nunca deve fazer sozinho" },
    {
      type: "ul",
      items: [
        "**Dar diagnóstico.** “Deve ser a pastilha” vira cobrança se não for. O robô anota o sintoma e marca a avaliação.",
        "**Dizer que dá para continuar rodando.** Freio, direção, superaquecimento, cheiro de combustível, fumaça ou luz vermelha no painel: ele orienta a parar em local seguro, não dirigir e chama você.",
        "**Ensinar conserto.** Principalmente em freio, airbag, suspensão e carro elétrico ou híbrido.",
        "**Autorizar serviço.** O robô não aprova nada em nome do cliente nem da oficina.",
        "**Prometer prazo.** Peça atrasa. Quem dá a data é quem vai fazer o serviço.",
        "**Discutir garantia ou reclamação.** Carro que voltou com o mesmo defeito precisa do dono da oficina na conversa.",
      ],
    },

    { type: "h2", id: "como-configurar", text: "Como configurar um chatbot grátis para a oficina (passo a passo)" },
    {
      type: "p",
      text: "O [Wapzora](/) é um criador de chatbots com IA para WhatsApp, grátis e sem código. Ele fica no número que está na fachada e no adesivo da troca de óleo. Criar o agente e conectar o número leva cerca de um minuto, e dá para fazer do computador do balcão.",
    },
    { type: "h3", text: "Passo 1: Escreva o que você repete todo dia" },
    {
      type: "ul",
      items: [
        "Serviços que a oficina faz, e os que ela não faz",
        "Marcas, modelos e tipos de veículo atendidos",
        "Preço dos serviços tabelados, com o que está incluso",
        "Se a avaliação é cobrada, quanto custa e se o valor é abatido no conserto",
        "Garantia, formas de pagamento e parcelamento",
        "Horário, endereço, ponto de referência e guincho de confiança",
      ],
    },
    {
      type: "p",
      text: "Pode ser um texto simples de uma página. Se for mais fácil, grave um áudio explicando, transcreva e corrija.",
    },
    { type: "h3", text: "Passo 2: Crie a base e o agente" },
    {
      type: "p",
      text: "Suba o texto em **Knowledge Base** (base de conhecimento). Em **Chat Agents** (agentes de chat), crie o agente, conecte a base e cole:",
    },
    {
      type: "templates",
      items: [
        {
          label: "Prompt de sistema para oficina mecânica",
          text: "Você é o atendente no WhatsApp da [nome da oficina], oficina de [especialidade] em [bairro, cidade]. Fale simples, sem termo técnico, como quem atende no balcão. Responda só com base na base de conhecimento. Quando a pessoa contar um problema, pergunte modelo, ano e placa, o que o carro está fazendo e quando acontece, uma ou duas perguntas por vez, e aceite áudio ou foto. Informe preço só de serviço tabelado. Para o resto, diga que o valor sai depois da avaliação e ofereça um dia. Nunca dê diagnóstico, nunca diga que o carro pode continuar rodando e nunca ensine a consertar. Se houver problema de freio ou direção, superaquecimento, fumaça, cheiro de combustível ou luz vermelha no painel, oriente a parar em local seguro, não dirigir, e chame uma pessoa. Se perguntarem se o carro ficou pronto, ou falarem de garantia ou reclamação, chame uma pessoa.",
        },
      ],
    },
    { type: "h3", text: "Passo 3: Ative os pedidos de avaliação" },
    {
      type: "p",
      text: "Em **Take Order** (receber pedidos), escreva as **Order instructions** (instruções do pedido), ative **Enable order taking** e coloque o seu número em **Order alerts on WhatsApp**. O aviso chega com tudo o que o mecânico quer saber antes de o carro entrar.",
    },
    {
      type: "templates",
      items: [
        {
          label: "Instruções de pedido para oficina",
          text: "Anote pedidos de avaliação e de serviço tabelado. Colete: nome, modelo, ano e placa do veículo, quilometragem aproximada, o problema nas palavras do cliente, desde quando acontece, se o carro está rodando ou precisa de guincho, e o melhor dia e período. Repita tudo e peça para a pessoa responder SIM. Diga que a oficina confirma o horário por aqui e que nenhum serviço é feito sem orçamento aprovado.",
        },
      ],
    },
    {
      type: "p",
      text: "Em **Orders** (pedidos), dá para seguir o carro: New quando chega o pedido, Confirmed com o dia marcado, Processing com o carro no elevador e Completed na entrega.",
    },
    { type: "h3", text: "Passo 4: Diga quando chamar você" },
    {
      type: "p",
      text: "Em **Human Intervention** (intervenção humana), escreva: “O problema envolve segurança, o carro está parado na rua, a pessoa pergunta do carro que está na oficina, quer aprovar ou negociar orçamento, fala de garantia ou reclama.” O aviso chega no seu WhatsApp, e você responde quando sair de baixo do carro.",
    },
    { type: "h3", text: "Passo 5: Conecte e teste" },
    {
      type: "p",
      text: "Em **Phone Numbers**, adicione o número e leia o QR code em **Dispositivos conectados** no WhatsApp do celular. Atribua o número ao agente e teste com o que você ouve toda semana: “quanto é a embreagem do Gol?”, “tá saindo fumaça do capô”, “meu carro já ficou pronto?”, uma foto do painel e um áudio com barulho de rua.",
    },
    {
      type: "note",
      title: "Não deixe o WhatsApp do celular parado",
      text: "O robô segue funcionando com o celular desligado. Mas o WhatsApp desconecta os aparelhos ligados ao número se o celular principal ficar mais de 14 dias sem uso, o que acontece fácil nas férias coletivas.",
    },

    { type: "h2", id: "mensagens-prontas", text: "Mensagens prontas para clientes de oficina mecânica" },
    { type: "h3", text: "Atendimento" },
    {
      type: "templates",
      items: [
        {
          label: "Mensagem de saudação",
          text: "Olá, aqui é da [nome da oficina]! Me diga o modelo e o ano do carro e o que está acontecendo. Se preferir, mande um áudio ou uma foto do painel. Já te digo o próximo passo.",
        },
        {
          label: "Mensagem de ausência",
          text: "A oficina está fechada agora. Abrimos [dias], das [hora] às [hora]. Deixe modelo, placa e o problema, e a gente te chama assim que abrir. Se o carro estiver parado na rua, o guincho parceiro é [telefone].",
        },
        {
          label: "Avaliação marcada",
          text: "Marcado, [nome]! Esperamos o [modelo], placa [placa], [dia], às [hora]. Endereço: [endereço], [link do mapa]. Nada é feito antes de você aprovar o orçamento.",
        },
      ],
    },
    { type: "h3", text: "Orçamento e entrega" },
    {
      type: "templates",
      items: [
        {
          label: "Envio do orçamento",
          text: "[Nome], avaliamos o seu [modelo]. O que encontramos: [problema]. Peças: [lista], R$ [valor]. Mão de obra: R$ [valor]. Total: R$ [valor]. Começamos em [data] e entregamos em [data]. Pagamento: [condições]. Este orçamento vale por 10 dias. Podemos fazer?",
        },
        {
          label: "Serviço extra encontrado",
          text: "[Nome], ao desmontar, encontramos [problema], que aparece nesta foto. Para resolver, são mais R$ [valor], e a entrega passa para [data]. Se preferir não fazer agora, seguimos só com o que você já aprovou. O que você decide?",
        },
        {
          label: "Carro pronto",
          text: "Seu [modelo] está pronto, [nome]! Pode retirar até as [hora]. O total ficou em R$ [valor], como combinado. As peças trocadas estão separadas, se quiser ver.",
        },
      ],
    },
    { type: "h3", text: "Pós-venda" },
    {
      type: "templates",
      items: [
        {
          label: "Depois do serviço",
          text: "Oi, [nome]! Faz uma semana que o [modelo] saiu daqui. Está tudo certo com o [serviço]? Qualquer coisa estranha, me avise. Se gostou, uma avaliação no Google ajuda muito: [link].",
        },
        {
          label: "Lembrete de revisão",
          text: "[Nome], a última troca de óleo do seu [modelo] foi em [data], com [km] km. A próxima é com [km] km ou em [mês]. Quer deixar um dia marcado?",
        },
      ],
    },

    { type: "h2", id: "follow-up", text: "Como trazer de volta quem só pediu preço" },
    {
      type: "p",
      text: "Em **Follow-ups**, o Wapzora lê as conversas recentes e escreve um rascunho para cada pessoa que se encaixa na regra. Você confere antes de enviar. Só escreva para quem procurou a oficina, como pede a [Política do WhatsApp Business](https://whatsappbusiness.com/policy/).",
    },
    {
      type: "templates",
      items: [
        {
          label: "Regras de follow-up para oficina",
          text: "Faça follow-up com quem contou um problema no carro e não marcou a avaliação, depois de 24 horas: cite o carro e o problema e ofereça um dia nesta semana. Faça também com quem recebeu orçamento e não respondeu, depois de 3 dias, perguntando se ficou alguma dúvida. Uma mensagem, no máximo duas frases, sem assustar a pessoa sobre o defeito. Não faça follow-up com quem reclamou, já trouxe o carro ou disse que não quer.",
        },
      ],
    },

    { type: "h2", id: "comparativo", text: "Qual é a melhor IA para oficina mecânica?" },
    {
      type: "p",
      text: "Se a dúvida é técnica, como um código de falha, um assistente geral pode ajudar o mecânico a pesquisar, sempre conferindo no manual. Se a dúvida é o atendimento, compare assim:",
    },
    {
      type: "table",
      caption: "Formas de automatizar o WhatsApp de uma oficina",
      head: ["Opção", "Custo", "Implantação", "Bom para", "Atenção"],
      rows: [
        ["Mensagens automáticas do WhatsApp Business", "Grátis", "Minutos", "Saudação, ausência e respostas rápidas", "Não entende o defeito nem anota a placa"],
        ["IA da Meta (“IA para Empresas”)", "Grátis por enquanto; a Meta anunciou planos pagos", "Minutos, se a sua conta tiver acesso", "Dúvidas frequentes dentro do app", "Desconecta os dispositivos conectados"],
        ["Sistema de gestão para oficina", "Em geral, mensalidade", "Dias", "Ordem de serviço, estoque de peças e nota fiscal", "Nem todos respondem ao cliente com IA"],
        ["Wapzora", "Grátis", "Cerca de um minuto", "Oficinas de bairro e redes pequenas que perdem mensagem no horário de pico", "Não emite ordem de serviço nem nota"],
      ],
    },
    {
      type: "p",
      text: "O robô e o sistema de gestão se completam: um atende, o outro controla o serviço. Sobre a “IA para Empresas”, que [chegou ao Brasil em 2026](https://canaltech.com.br/apps/whatsapp-business-ganha-agente-de-ia-para-responder-mensagens-de-clientes/), lembre que ativá-la [desconecta o WhatsApp Web](https://faq.whatsapp.com/291930066973116) do computador do balcão.",
    },

    { type: "h2", id: "atrair", text: "Como atrair clientes para a oficina pelo WhatsApp" },
    {
      type: "ul",
      items: [
        "**Coloque o link do WhatsApp no Perfil da Empresa no Google.** É onde a pessoa procura “oficina perto de mim” com o carro parado.",
        "**Peça avaliação a quem saiu satisfeito.** Confiança é o primeiro critério de escolha, e avaliação de vizinho é prova.",
        "**Mostre o serviço.** Uma foto da peça gasta ao lado da nova, no Status, explica mais do que uma promoção.",
        "**Anote a próxima revisão.** Data e quilometragem na nota do pedido viram lembrete, e lembrete vira serviço.",
        "**Responda rápido, sempre.** De nada adianta aparecer se a mensagem espera até o fim do dia.",
      ],
    },
  ],
  faqs: [
    {
      question: "Qual é a melhor IA para oficina mecânica?",
      answer:
        "Para atender clientes, a melhor é a que anota carro, placa e defeito, não arrisca diagnóstico e chama o mecânico quando há risco. O Wapzora faz isso grátis e sem código, no WhatsApp que a oficina já usa. Para ordem de serviço, estoque e nota fiscal, você ainda precisa de um sistema de gestão.",
    },
    {
      question: "Existe chatbot grátis para oficina mecânica?",
      answer:
        "Sim. O Wapzora é totalmente grátis: você sobe a lista de serviços, cria o agente e conecta o número em cerca de um minuto. As mensagens automáticas do WhatsApp Business também são grátis, mas só enviam texto fixo.",
    },
    {
      question: "O orçamento da oficina vale por quantos dias?",
      answer:
        "Dez dias a partir do recebimento pelo cliente, salvo se vocês combinarem outro prazo. Está no art. 40, § 1º, do Código de Defesa do Consumidor. Depois de aprovado, o orçamento só pode mudar com a concordância dos dois.",
    },
    {
      question: "A aprovação do orçamento pelo WhatsApp vale?",
      answer:
        "O Código de Defesa do Consumidor exige autorização expressa do cliente (art. 39, VI) e não determina o meio. Uma mensagem escrita aprovando um orçamento detalhado é um bom registro. Guarde a conversa e não comece o serviço só com um “ok” solto, sem os valores na mensagem anterior.",
    },
    {
      question: "O robô consegue dizer o que o carro tem?",
      answer:
        "Não, e não deve tentar. Ele recebe a descrição, o áudio e a foto e organiza tudo para o mecânico. O diagnóstico depende de ver o carro. Em casos de freio, direção, fumaça ou superaquecimento, ele orienta a não dirigir e chama uma pessoa.",
    },
    {
      question: "O robô avisa quando o carro fica pronto?",
      answer:
        "Quem avisa é a oficina, com uma mensagem pronta. Se o cliente perguntar, o robô chama você. Se o seu sistema de gestão tiver API, uma ferramenta **API Request** permite que ele consulte a situação da ordem de serviço.",
    },
    {
      question: "Como fazer um orçamento de oficina mecânica?",
      answer:
        "Identifique o cliente e o carro, descreva o defeito, liste peças e mão de obra separadas, some o total e informe pagamento, prazo de início, entrega e validade. Mande por escrito e só comece depois do “aprovo” do cliente.",
    },
    {
      question: "O que não pode faltar no orçamento da oficina?",
      answer:
        "Valor da mão de obra, peças e materiais, condições de pagamento e datas de início e término do serviço. É o que pede o art. 40 do Código de Defesa do Consumidor.",
    },
  ],
  sources: [
    { title: "Frota brasileira envelhece e achar peças de reposição vira um desafio", publisher: "Vrum, com dados do Sindipeças", url: "https://www.vrum.com.br/mercado/2026/07/7453060-frota-brasileira-envelhece-e-achar-pecas-de-reposicao-vira-um-desafio.html" },
    { title: "Manutenção de automóveis: confiança pesa mais que preço na escolha dos brasileiros", publisher: "Itatiaia, com pesquisa IQA/Ipsos", url: "https://www.itatiaia.com.br/auto/manutencao-de-automoveis-confianca-pesa-mais-que-preco-na-escolha-dos-brasileiros-revela-estudo/" },
    { title: "Oficina transparente vende mais: o que o cliente quer ver antes de aprovar o orçamento", publisher: "Diário de Turismo, com estimativa do Sindirepa", url: "https://diariodeturismo.com.br/oficina-transparente-vende-mais-o-que-o-cliente-quer-ver-antes-de-aprovar-o-orcamento/" },
    { title: "Lei nº 8.078/1990: Código de Defesa do Consumidor", publisher: "Planalto", url: "https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm" },
    { title: "WhatsApp Business ganha agente de IA para responder mensagens de clientes", publisher: "Canaltech", url: "https://canaltech.com.br/apps/whatsapp-business-ganha-agente-de-ia-para-responder-mensagens-de-clientes/" },
    { title: "About using Meta Business Agent to chat with customers", publisher: "WhatsApp Help Center", url: "https://faq.whatsapp.com/291930066973116" },
    { title: "WhatsApp Business Messaging Policy", publisher: "WhatsApp", url: "https://whatsappbusiness.com/policy/" },
  ],
  related: [
    "chatbot-whatsapp-para-concessionaria",
    "chatbot-whatsapp-para-provedor-de-internet",
    "chatbot-whatsapp-para-varejo",
    "chatbot-whatsapp-para-corretora-de-seguros",
    "chatbot-whatsapp-para-contabilidade",
    "chatbot-whatsapp-para-delivery",
  ],
};
