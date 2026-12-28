import type { Post } from "./types";

export const chatbotWhatsappParaConcessionaria: Post = {
  slug: "chatbot-whatsapp-para-concessionaria",
  lang: "pt-BR",
  title: "Chatbot para concessionária e loja de carros: responda compradores e qualifique leads no WhatsApp",
  seoTitle: "Chatbot para concessionária e loja de carros",
  description:
    "Um chatbot para concessionária responde sobre estoque e preço no WhatsApp, anota test drive e avaliação de usado. Com mensagens de pós-venda. Grátis.",
  section: "Automotivo",
  keywords: [
    "chatbot para concessionária",
    "chatbot para loja de carros",
    "ia para concessionária",
    "chatbot para revenda de veículos",
    "whatsapp para concessionária",
    "como vender carro pelo whatsapp",
    "mensagem para cliente de concessionária",
    "mensagem para cliente de loja de carros",
    "mensagem pós venda carro",
    "ia para loja de carros",
  ],
  about: [
    { name: "WhatsApp", sameAs: "https://pt.wikipedia.org/wiki/WhatsApp" },
    { name: "Chatbot", sameAs: "https://pt.wikipedia.org/wiki/Chatbot" },
    { name: "Automóvel", sameAs: "https://pt.wikipedia.org/wiki/Autom%C3%B3vel" },
    { name: "Código de Defesa do Consumidor", sameAs: "https://pt.wikipedia.org/wiki/C%C3%B3digo_de_Defesa_do_Consumidor" },
  ],
  published: "2026-12-17",
  updated: "2026-12-28",
  answer:
    "Um chatbot de WhatsApp para concessionária e loja de carros responde na hora sobre os carros do estoque, preço, quilometragem, opcionais e horário da loja, anota pedidos de test drive e de avaliação do usado, faz as perguntas que um vendedor faria e passa o cliente pronto para a equipe. Com o Wapzora, um criador de chatbots com IA para WhatsApp grátis e sem código, você sobe a planilha do estoque, conecta o número da loja e começa em cerca de um minuto.",
  takeaways: [
    "O mercado de usados bateu recorde em 2025: 18,5 milhões de veículos trocaram de dono, 17,3% a mais que em 2024, segundo a Fenauto. Os novos somaram 2,55 milhões de carros e comerciais leves, segundo a Fenabrave.",
    "Quem responde primeiro leva o cliente. Em pesquisa publicada na Harvard Business Review, empresas que tentaram contatar o lead em até uma hora tiveram quase sete vezes mais chance de qualificá-lo do que as que esperaram mais.",
    "Preço informado pelo robô vale como oferta: pelo art. 30 do Código de Defesa do Consumidor, a informação suficientemente precisa obriga a loja. A planilha de estoque precisa estar sempre certa.",
    "Financiamento, análise de crédito, negociação de preço e valor do usado ficam com pessoas. O robô coleta as informações e chama o vendedor.",
    "O Wapzora é grátis e sem código: o robô responde pelo estoque, anota pedidos de test drive e avaliação com fotos do usado e avisa o vendedor no WhatsApp.",
  ],
  body: [
    { type: "h2", id: "o-que-e", text: "O que é um chatbot para concessionária?" },
    {
      type: "p",
      text: "É um vendedor de primeiro atendimento no WhatsApp da loja. Quando alguém pergunta por um carro, ele responde na hora com as informações do estoque, descobre o que a pessoa procura, anota o pedido de test drive ou de avaliação do usado e passa a conversa para um vendedor quando o cliente está pronto.",
    },
    {
      type: "p",
      text: "Com IA, o robô entende perguntas como “ainda tem aquele Onix 2022 branco? quantos km?” ou um áudio mandado do trânsito, e lê as fotos do carro que o cliente quer dar na troca. Serve para concessionárias, lojas de seminovos, revendas independentes e lojas de motos.",
    },

    { type: "h2", id: "por-que", text: "Por que concessionárias e lojas de carros usam chatbot no WhatsApp" },
    {
      type: "p",
      text: "O mercado está grande e disputado. Segundo a Fenauto, [18,5 milhões de veículos seminovos e usados foram vendidos em 2025](https://www.autodata.com.br/noticias/2026/01/08/mercado-de-veiculos-usados-bate-novo-recorde/98356/), um recorde, 17,3% acima de 2024. No mesmo ano, a Fenabrave registrou [2.549.462 automóveis e comerciais leves novos emplacados](https://agenciabrasil.ebc.com.br/economia/noticia/2026-01/venda-de-automoveis-e-comerciais-leves-cresce-258-em-2025), alta de 2,58%. Boa parte dessas vendas começa com uma mensagem vinda de um anúncio em portal ou rede social.",
    },
    {
      type: "p",
      text: "E o cliente costuma perguntar para várias lojas ao mesmo tempo. Em pesquisa publicada na [Harvard Business Review](https://hbr.org/2011/03/the-short-life-of-online-sales-leads), empresas que tentaram contatar o lead em até uma hora tiveram quase sete vezes mais chance de qualificá-lo do que as que esperaram mais uma hora, e mais de 60 vezes mais chance do que as que esperaram 24 horas ou mais. O robô responde em segundos, inclusive à noite e no domingo, quando a loja está fechada e o cliente está navegando pelos anúncios.",
    },

    { type: "h2", id: "o-que-faz", text: "O que o chatbot da concessionária faz" },
    {
      type: "table",
      caption: "Tarefas de uma concessionária ou loja de carros que o chatbot resolve",
      head: ["Tarefa", "O que o chatbot faz", "Recurso do Wapzora"],
      rows: [
        ["Responder sobre o estoque", "Preço, ano, quilometragem, versão, cor, opcionais e se o carro ainda está disponível", "Knowledge Base"],
        ["Consultar o site", "Lê as páginas de estoque do site da loja quando o cliente pergunta", "Web Search"],
        ["Estoque ao vivo", "Consulta um carro no sistema de gestão da loja", "API Request"],
        ["Enviar fotos e fichas", "Manda fotos do carro, ficha técnica e catálogo", "Images & Files"],
        ["Pedidos de test drive", "Anota o carro, o dia e o horário preferidos, nome e telefone", "Take Order"],
        ["Avaliação do usado", "Coleta marca, modelo, ano, km e fotos do carro de troca", "Take Order, Read photos"],
        ["Oficina e revisão", "Anota o veículo, o serviço e o dia preferido para a oficina", "Take Order"],
        ["Qualificar o cliente", "Pergunta orçamento, novo ou usado, prazo, troca e interesse em financiamento", "System prompt"],
        ["Avisar o vendedor", "Manda cada pedido para o WhatsApp do vendedor ou da oficina", "Order alerts on WhatsApp"],
        ["Retomar o contato", "Prepara uma mensagem para quem perguntou e não marcou test drive", "Follow-ups"],
        ["Chamar o vendedor", "Financiamento, negociação, reclamações e dúvidas jurídicas", "Human Intervention"],
      ],
    },

    { type: "h2", id: "estoque", text: "Como preparar o estoque para o chatbot" },
    {
      type: "p",
      text: "O robô é tão preciso quanto a sua planilha. Exporte o estoque com um carro por linha e estas colunas:",
    },
    {
      type: "ul",
      items: [
        "Código, ano/modelo, marca, modelo e versão",
        "Quilometragem, cor, combustível, câmbio e carroceria",
        "Preço à vista e o que ele inclui, como transferência e documentação",
        "Opcionais, como central multimídia, couro ou câmera de ré",
        "Novo, seminovo ou usado, e a garantia que vale",
        "Situação: disponível, reservado ou vendido, e em qual loja está",
      ],
    },
    {
      type: "p",
      text: "Atualize a planilha toda vez que um carro for vendido, pelo menos uma vez por dia. Se o estoque está no seu site, ative **Web Search** com o endereço do site, para o robô consultar as páginas dos carros. Para dados ao vivo, crie uma ferramenta **API Request** em **Tools** (ferramentas) que consulta o sistema de gestão da loja pelo código ou modelo.",
    },
    {
      type: "note",
      title: "Preço no WhatsApp vale como oferta",
      text: "Pelo [art. 30 do Código de Defesa do Consumidor](https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm), toda informação suficientemente precisa sobre produtos e preços, por qualquer meio, obriga o fornecedor e integra o contrato. Se a loja se recusar a cumprir, o art. 35 permite ao cliente exigir o cumprimento da oferta. Um carro anunciado pelo robô com preço errado pode virar problema: mantenha a planilha certa e peça para o robô usar só os preços dela.",
    },

    { type: "h2", id: "nunca-sozinho", text: "O que o robô da concessionária nunca deve fazer sozinho" },
    {
      type: "ul",
      items: [
        "**Financiamento.** Taxa de juros, Custo Efetivo Total (CET), valor da parcela e aprovação dependem da análise de crédito do banco. O robô pergunta se o cliente quer financiar; a equipe simula e informa as condições.",
        "**Dados de crédito.** Nada de CPF, foto de documento, comprovante de renda ou dados bancários na conversa. Envie o cliente para a ficha de crédito segura do banco ou da loja. São dados pessoais protegidos pela [LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm).",
        "**Negociar preço e desconto.** O robô informa o preço da planilha. Negociação é com o vendedor.",
        "**Dar valor para o usado.** Fotos ajudam o avaliador, mas valor dado sem ver o carro é promessa que talvez não dê para cumprir. O robô coleta as informações e diz que o avaliador envia a proposta.",
        "**Garantia.** O robô repete só o que está escrito. Ele nunca diz que um usado é vendido “sem garantia”: o CDC prevê prazo de 90 dias para reclamar de defeitos em produtos duráveis (art. 26).",
        "**Histórico e estado do carro.** Se não está nos documentos, o robô diz que não sabe e oferece o laudo ou um vendedor.",
      ],
    },

    { type: "h2", id: "como-configurar", text: "Como configurar um chatbot grátis para a loja de carros (passo a passo)" },
    {
      type: "p",
      text: "O [Wapzora](/) é um criador de chatbots com IA para WhatsApp, grátis e sem código. Ele se conecta ao número que a loja já usa, sem cadastro na API nem número novo. Criar o agente e conectar o número leva cerca de um minuto. Organizar o estoque é a maior parte do trabalho.",
    },
    { type: "h3", text: "Passo 1: Reúna as informações da loja" },
    {
      type: "ul",
      items: [
        "A planilha do estoque, como descrito acima",
        "Horário do showroom e da oficina, endereço e link do mapa",
        "O que o test drive exige, como CNH e agendamento",
        "Como funciona a avaliação do usado e quais fotos o avaliador precisa",
        "Regras de garantia, revisões e documentação, escritas como no contrato",
        "Formas de pagamento: à vista, Pix, financiamento e consórcio",
      ],
    },
    { type: "h3", text: "Passo 2: Crie a base de conhecimento e o agente" },
    {
      type: "p",
      text: "No Wapzora, abra **Knowledge Base** (base de conhecimento), crie uma base e suba os arquivos. Em **Images & Files**, adicione fotos e fichas técnicas dos carros. Depois abra **Chat Agents** (agentes de chat), crie um agente, conecte a base e cole um prompt de sistema como este:",
    },
    {
      type: "templates",
      items: [
        {
          label: "Prompt de sistema para concessionária ou loja de carros",
          text: "Você é o assistente no WhatsApp da [nome da loja], [concessionária/loja de seminovos] em [cidade]. Ajude os clientes com o estoque, preços, opcionais, test drive, avaliação de usado e oficina. Responda só com base na base de conhecimento e no nosso site, e confira a situação do carro antes de dizer que está disponível. Use só os preços da planilha. Seja breve e simpático, no idioma do cliente. Descubra o que o cliente precisa: novo ou usado, modelo ou tipo de carro, orçamento, prazo, se tem carro para dar na troca e se quer financiar. Quando ele se interessar por um carro, ofereça um test drive. Nunca informe taxa, parcela ou aprovação de financiamento, nunca dê desconto nem valor de usado, e nunca peça CPF, documentos ou dados bancários. Em financiamento, negociação e reclamação, chame uma pessoa.",
        },
      ],
    },
    { type: "h3", text: "Passo 3: Ative os pedidos de test drive, avaliação e oficina" },
    {
      type: "p",
      text: "No agente, abra **Take Order** (receber pedidos), escreva as **Order instructions** (instruções do pedido) e ative **Enable order taking**. Em **Order alerts on WhatsApp**, coloque o número do gerente de vendas, para cada pedido chegar no WhatsApp da equipe.",
    },
    {
      type: "templates",
      items: [
        {
          label: "Instruções de pedido para concessionária",
          text: "Anote três tipos de pedido. Test drive: código ou modelo do carro, dia e horário preferidos, nome completo, telefone e se o cliente tem carro para dar na troca. Avaliação de usado: marca, modelo, ano, km, estado de conservação e se tem algum defeito, e peça quatro fotos: frente, traseira, interior e painel com a quilometragem. Oficina: veículo, km, o serviço ou problema e o dia preferido para deixar o carro. Repita o pedido e peça para o cliente responder SIM antes de salvar. Diga que a equipe confirma o horário ou envia a proposta do usado depois de ver as fotos.",
        },
      ],
    },
    {
      type: "p",
      text: "Ative **Read photos** (ler fotos) para o robô ver as fotos do usado e **Reply to voice messages** (responder áudios) para quem manda áudio. Cada pedido aparece em **Orders** (pedidos), onde a equipe confirma, anota e marca como concluído depois da visita.",
    },
    { type: "h3", text: "Passo 4: Defina quando uma pessoa assume" },
    {
      type: "p",
      text: "Em **Human Intervention** (intervenção humana), descreva quando chamar alguém: “O cliente pergunta sobre taxa, parcela ou aprovação de financiamento, quer negociar o preço, quer reservar o carro com sinal, reclama ou faz pergunta jurídica.” Coloque o número de um vendedor e, se preferir que a equipe termine a conversa, ative **Turn the AI off for that customer after calling a person**.",
    },
    { type: "h3", text: "Passo 5: Conecte o número e teste" },
    {
      type: "p",
      text: "Abra **Phone Numbers**, adicione o número da loja e leia o QR code em **Dispositivos conectados** no WhatsApp do celular. Atribua o número ao agente e teste com perguntas reais: um carro vendido semana passada, “quanto fica a parcela em 48 vezes?”, um usado com fotos, além de um áudio.",
    },
    {
      type: "note",
      title: "Mantenha o WhatsApp ativo no celular",
      text: "O Wapzora se conecta pelos **Dispositivos conectados**, como o WhatsApp Web, então continua respondendo com o celular desligado. O WhatsApp desconecta os dispositivos se o celular principal ficar mais de 14 dias sem uso: abra o WhatsApp no celular da loja pelo menos a cada duas semanas.",
    },

    { type: "h2", id: "follow-up", text: "Follow-up: retome o contato com quem sumiu" },
    {
      type: "p",
      text: "Quem procura carro compara várias lojas, e muita gente some depois da primeira resposta. Em **Follow-ups**, o Wapzora lê as conversas recentes e prepara uma mensagem curta e pessoal para quem se encaixa nas suas regras. Você revisa cada rascunho antes do envio. Mande mensagem só para quem falou com você primeiro e pare assim que a pessoa pedir.",
    },
    {
      type: "templates",
      items: [
        {
          label: "Regras de follow-up para concessionária",
          text: "Faça follow-up com clientes que perguntaram por um carro específico mas não marcaram test drive, depois de 24 horas. Mencione o carro pelo modelo e ano, diga se ele continua disponível segundo o estoque e ofereça um test drive. Use no máximo duas frases. Não faça follow-up com quem já comprou, reclamou ou disse que escolheu outro carro.",
        },
      ],
    },

    { type: "h2", id: "mensagens-prontas", text: "Mensagens prontas para concessionária no WhatsApp" },
    {
      type: "p",
      text: "Use estes modelos como mensagem de saudação e mensagens automáticas do WhatsApp Business, ou dê ao chatbot como exemplo de tom. Troque o texto entre [colchetes].",
    },
    {
      type: "templates",
      items: [
        {
          label: "Mensagem de saudação",
          text: "Olá, obrigado por chamar a [nome da loja]! Pergunte sobre qualquer carro do nosso estoque, ou me conte o que você procura e quanto quer investir, que eu sugiro algumas opções.",
        },
        {
          label: "Mensagem de ausência",
          text: "Obrigado pela mensagem! A loja está fechada agora. Abrimos [dias], das [hora] às [hora]. Mande sua pergunta por aqui que respondemos assim que abrirmos.",
        },
        {
          label: "Test drive confirmado",
          text: "Tudo certo, [nome]! Test drive do [ano, marca e modelo] na [dia], às [hora], na [endereço]. Traga a sua CNH. Se precisar mudar o horário, é só responder aqui.",
        },
        {
          label: "Avaliação do usado",
          text: "Avaliamos o seu carro na troca! Me mande marca, modelo, ano e km, e quatro fotos: frente, traseira, interior e painel. Nosso avaliador envia a proposta por aqui.",
        },
        {
          label: "Carro já vendido",
          text: "Poxa, [nome], o [ano, marca e modelo] acabou de ser vendido. Temos o [opção 1] e o [opção 2] na mesma faixa de preço. Quer ver as fotos?",
        },
        {
          label: "Financiamento",
          text: "Boa pergunta! Taxa e parcela dependem da análise de crédito do banco, então nossa equipe faz a simulação com você. Posso pedir para um vendedor chamar você por aqui?",
        },
        {
          label: "Depois da visita",
          text: "Obrigado pela visita hoje, [nome]! Se ficou alguma dúvida sobre o [modelo] ou quiser ver outro carro, é só responder aqui.",
        },
      ],
    },

    { type: "h2", id: "pos-venda", text: "Mensagem de pós-venda para cliente de loja de carros" },
    {
      type: "p",
      text: "A venda do próximo carro começa na semana da entrega. Quem comprou e foi bem atendido volta para a revisão, indica um primo e troca de carro com você daqui a alguns anos. O roteiro é curto:",
    },
    {
      type: "templates",
      items: [
        {
          label: "Dia da entrega",
          text: "Parabéns pelo carro novo, [nome]! Os documentos estão [situação], e a garantia vai até [data]. Qualquer dúvida sobre o painel ou os comandos, me chama aqui.",
        },
        {
          label: "Uma semana depois",
          text: "Oi, [nome]! Como foi a primeira semana com o [modelo]? Apareceu alguma dúvida ou barulho estranho? Prefiro saber agora.",
        },
        {
          label: "Primeira revisão",
          text: "[Nome], pelo tempo de uso, a revisão do seu [modelo] está chegando ([km] km ou [data]). Quer que eu veja um horário na oficina?",
        },
        {
          label: "Um ano com o carro",
          text: "[Nome], faz um ano que você saiu daqui com o [modelo]! Está gostando? Se um dia quiser saber quanto ele vale na troca, faço a avaliação sem compromisso.",
        },
        {
          label: "Pedido de indicação",
          text: "[Nome], fico feliz que deu tudo certo. Se alguém da família estiver procurando carro, pode passar o meu contato? Atendo com o mesmo cuidado.",
        },
      ],
    },
    {
      type: "p",
      text: "Quem vende é quem deve mandar, com o próprio nome. Deixe o chatbot com as perguntas de estoque e use o tempo que sobra nestas conversas.",
    },

    { type: "h2", id: "comparativo", text: "Comparativo: opções de chatbot para concessionária" },
    {
      type: "table",
      caption: "Formas de automatizar o WhatsApp de uma loja de carros",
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
          "CRM automotivo ou provedor da API oficial",
          "Mensalidade e tarifas da Meta por mensagem",
          "Dias a semanas",
          "Grupos de concessionárias que precisam integrar CRM e sistema de gestão",
          "Desde 1º de outubro de 2026, a Meta cobra também as mensagens de serviço",
        ],
        [
          "Wapzora",
          "Grátis",
          "Cerca de um minuto",
          "Revendas independentes, lojas de seminovos, lojas de motos e concessionárias pequenas",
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
        "**Tempo de resposta:** quanto o cliente espera pela primeira resposta, principalmente à noite e no fim de semana.",
        "**Pedidos de test drive:** quantos chegam em **Orders** por semana e quantos clientes compareceram.",
        "**Vendas que vieram do WhatsApp:** peça para a equipe anotar no pedido quando o cliente comprou.",
        "**Respostas erradas:** leia uma amostra das conversas em **Conversations** (conversas) toda semana. Carro vendido oferecido como disponível mostra que o estoque precisa ser atualizado com mais frequência.",
      ],
    },

    { type: "h2", id: "erros", text: "Erros comuns de lojas de carros com chatbot" },
    {
      type: "ul",
      items: [
        "**Estoque desatualizado.** Atualize todo dia, ou conecte o estoque ao vivo com uma ferramenta **API Request**.",
        "**Deixar o robô falar de parcela.** Parcela informada sem análise de crédito vira frustração na mesa do vendedor.",
        "**Pedir tudo de uma vez.** Uma ou duas perguntas por mensagem, não um formulário inteiro logo de cara.",
        "**Mandar promoção para todos os leads.** Ofertas só para quem aceitou receber, como exige a [Política do WhatsApp Business](https://whatsappbusiness.com/policy/).",
      ],
    },
    {
      type: "p",
      text: "A lógica de qualificar e passar o cliente pronto para o vendedor é a mesma do mercado imobiliário. Veja o [guia de chatbot para imobiliária](/blog/chatbot-whatsapp-para-imobiliaria).",
    },
  ],
  faqs: [
    {
      question: "Qual é a melhor IA para concessionária?",
      answer:
        "Para atender pelo WhatsApp, a melhor IA é a que responde pelo seu estoque real, qualifica o cliente e chama o vendedor na hora certa. O Wapzora é um criador de chatbots com IA para WhatsApp, grátis e sem código, que responde sobre os carros, anota pedidos de test drive e avaliação de usado e avisa a equipe no número que a loja já usa. Grupos de concessionárias que precisam integrar CRM e sistema de gestão costumam usar um provedor da API oficial do WhatsApp.",
    },
    {
      question: "Existe chatbot grátis para loja de carros?",
      answer:
        "Sim. O Wapzora é totalmente grátis: suba a planilha do estoque, crie o agente e conecte o número da loja em cerca de um minuto. As mensagens automáticas do WhatsApp Business também são grátis, mas só enviam texto fixo.",
    },
    {
      question: "O chatbot pode agendar test drive?",
      answer:
        "Ele anota o pedido de test drive com o carro, o dia, o horário, o nome e o telefone, e a equipe confirma. No Wapzora, ative **Take Order** e coloque o número de um vendedor em **Order alerts on WhatsApp**, para cada pedido chegar no WhatsApp da equipe.",
    },
    {
      question: "O chatbot avalia o carro na troca?",
      answer:
        "Ele coleta tudo o que o avaliador precisa, inclusive as fotos, mas não deve dar valor sozinho. Ative **Read photos**, peça marca, modelo, ano, km e quatro fotos nas instruções de pedido, e deixe o avaliador enviar a proposta.",
    },
    {
      question: "O chatbot pode simular financiamento?",
      answer:
        "Não deve. Taxa de juros, CET, parcela e aprovação dependem da análise de crédito do banco, e o robô não deve pedir CPF nem documentos na conversa. Ele pergunta se o cliente quer financiar e chama a equipe, que faz a simulação.",
    },
    {
      question: "Como vender carro pelo WhatsApp sem perder cliente à noite?",
      answer:
        "Deixe um chatbot respondendo fora do horário. Ele tira as dúvidas sobre o carro, anota o pedido de test drive e avisa a equipe, que confirma o horário no dia seguinte. Mantenha a planilha do estoque atualizada, porque o preço informado no WhatsApp vale como oferta.",
    },
    {
      question: "O WhatsApp vai proibir chatbots?",
      answer:
        "Não para lojas que usam IA para atender os próprios clientes. A mudança nos termos que a Meta anunciou em outubro de 2025 mira empresas de IA que oferecem assistentes de uso geral na Plataforma WhatsApp Business, e a Meta [afirmou ao TechCrunch](https://techcrunch.com/2025/10/18/whatssapp-changes-its-terms-to-bar-general-purpose-chatbots-from-its-platform/) que empresas que usam IA no atendimento não são afetadas. No Brasil, o Cade suspendeu a aplicação desses termos e, [em março de 2026, manteve a suspensão](https://www.cnnbrasil.com.br/economia/negocios/cade-mantem-medida-preventiva-que-obriga-meta-a-permitir-chatbots-de-ia-no-whatsapp/) enquanto investiga o caso.",
    },
    {
      question: "Que mensagem mandar para um cliente que comprou um carro?",
      answer:
        "No dia da entrega, parabenize e confirme documentos e garantia. Uma semana depois, pergunte se apareceu alguma dúvida. Só peça indicação ou avaliação quando souber que está tudo certo.",
    },
  ],
  sources: [
    {
      title: "Mercado de veículos usados bate novo recorde",
      publisher: "AutoData",
      url: "https://www.autodata.com.br/noticias/2026/01/08/mercado-de-veiculos-usados-bate-novo-recorde/98356/",
    },
    {
      title: "Venda de automóveis e comerciais leves cresce 2,58% em 2025",
      publisher: "Agência Brasil",
      url: "https://agenciabrasil.ebc.com.br/economia/noticia/2026-01/venda-de-automoveis-e-comerciais-leves-cresce-258-em-2025",
    },
    {
      title: "The Short Life of Online Sales Leads",
      publisher: "Harvard Business Review",
      url: "https://hbr.org/2011/03/the-short-life-of-online-sales-leads",
    },
    {
      title: "Lei nº 8.078/1990: Código de Defesa do Consumidor",
      publisher: "Planalto",
      url: "https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm",
    },
    {
      title: "Lei nº 13.709/2018: Lei Geral de Proteção de Dados Pessoais (LGPD)",
      publisher: "Planalto",
      url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm",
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
    "chatbot-whatsapp-para-oficina-mecanica",
    "chatbot-whatsapp-para-corretora-de-seguros",
    "chatbot-whatsapp-para-varejo",
    "chatbot-whatsapp-para-imobiliaria",
    "chatbot-whatsapp-para-ecommerce",
    "chatbot-whatsapp-para-provedor-de-internet",
  ],
};
