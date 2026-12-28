import type { Post } from "./types";

export const chatbotWhatsappParaEscolas: Post = {
  slug: "chatbot-whatsapp-para-escolas",
  lang: "pt-BR",
  title: "Chatbot para escolas: responda às famílias no WhatsApp e agende visitas na época de matrícula",
  seoTitle: "Chatbot para escolas no WhatsApp (grátis)",
  description:
    "Um chatbot para escolas responde sobre vagas e mensalidade no WhatsApp e agenda visitas. Com mensagens para pais de alunos o ano todo. Grátis.",
  section: "Escolas",
  keywords: [
    "chatbot para escolas",
    "whatsapp para escola",
    "ia para escolas particulares",
    "campanha de matrícula escolar",
    "mensagem de rematrícula",
    "como captar alunos para escola particular",
    "mensagem para pais de alunos",
    "mensagem para pais de alunos início do ano letivo",
    "mensagem para pais de alunos final de ano",
    "mensagem para pais de alunos agradecimento",
    "texto para campanha de matrícula escolar",
    "mensagem para pais de alunos da educação infantil",
  ],
  about: [
    { name: "WhatsApp", sameAs: "https://pt.wikipedia.org/wiki/WhatsApp" },
    { name: "Chatbot", sameAs: "https://pt.wikipedia.org/wiki/Chatbot" },
    { name: "Escola particular", sameAs: "https://pt.wikipedia.org/wiki/Escola_particular" },
    { name: "Matrícula escolar" },
  ],
  published: "2026-12-25",
  updated: "2026-12-28",
  answer:
    "Um chatbot de WhatsApp para escolas responde às famílias sobre séries, vagas, horários, mensalidade, documentos e uniforme, envia o calendário e a proposta pedagógica, anota pedidos de visita e de matrícula e passa para a secretaria tudo o que envolve um aluno específico. Com o Wapzora, um criador de chatbots com IA para WhatsApp grátis e sem código, você sobe as informações da escola, conecta o número da secretaria e começa em cerca de um minuto.",
  takeaways: [
    "A rede privada tem 9.245.384 matrículas na educação básica, de um total de 46 milhões, segundo o Censo Escolar 2025. O total caiu cerca de 1 milhão em um ano, e cada família que pergunta conta mais.",
    "O robô serve para informar e agendar visitas. Quem conquista a família é a visita, a coordenação e a escola funcionando.",
    "A Lei 9.870/1999 obriga a escola a divulgar contrato, valor e vagas por sala pelo menos 45 dias antes do fim das matrículas. O robô ajuda a deixar isso claro, sem esconder o preço.",
    "Escola particular não pode cobrar valor a mais de aluno com deficiência (Lei 13.146/2015, art. 28). O robô nunca responde “não temos vaga” por causa de um laudo.",
    "Notas, comportamento, saúde e dívidas nunca vão para o robô. São assunto da secretaria com o responsável.",
  ],
  body: [
    { type: "h2", id: "o-que-e", text: "O que é um chatbot para escolas?" },
    {
      type: "p",
      text: "É uma secretaria que atende a primeira pergunta. No WhatsApp da escola, o robô com IA explica quais séries existem, em que turno, quanto custa, como funciona a adaptação, quais documentos levar e quando dá para visitar. Quando a mãe escreve “tem vaga pro 6º ano de manhã? minha filha tem 11 anos”, ele entende a frase inteira e responde a ela, em vez de mostrar um menu.",
    },
    {
      type: "p",
      text: "Este guia é para escolas particulares de educação infantil, ensino fundamental e médio. As mesmas instruções servem, com pequenos ajustes, para escolas de idiomas, música, reforço e cursos livres.",
    },

    { type: "h2", id: "por-que", text: "Por que usar chatbot na campanha de matrícula" },
    {
      type: "p",
      text: "A disputa por aluno aumentou. O [Censo Escolar 2025](https://jeduca.org.br/noticia/censo-escolar-2025-para-ir-alem-da-cobertura-dos-numeros-gerais) contou 46.018.380 matrículas na educação básica, das quais 9.245.384 na rede privada. No ano anterior eram 47.088.922 no total, cerca de 1 milhão a mais.",
    },
    {
      type: "p",
      text: "Nesse cenário, a demora custa caro. A família pesquisa depois do jantar, manda a mesma mensagem para quatro escolas e visita as que responderam. E a secretaria, em janeiro, está ao mesmo tempo no balcão, na rematrícula e na lista de material.",
    },
    {
      type: "ul",
      items: [
        "**Resposta à noite e nas férias.** Quando a escola está fechada, a família está decidindo.",
        "**Visita com contexto.** A coordenação recebe a família sabendo a série, a idade e o que ela procura.",
        "**Informação igual para todos.** Valor, desconto para irmãos e prazo saem do mesmo documento, e não da memória de quem atendeu.",
        "**Menos ruído durante o ano.** “Amanhã tem aula?” e “qual é o cardápio?” deixam de interromper a secretaria.",
      ],
    },

    { type: "h2", id: "o-que-faz", text: "O que o chatbot da escola faz" },
    {
      type: "table",
      caption: "Tarefas da secretaria que o chatbot resolve",
      head: ["Tarefa", "O que o chatbot faz", "Recurso do Wapzora"],
      rows: [
        ["Dúvidas de novas famílias", "Séries, turnos, idade de corte, proposta pedagógica, período integral e transporte", "Knowledge Base"],
        ["Valores", "Informa anuidade, parcelas, matrícula e descontos que já estão na sua tabela", "Knowledge Base"],
        ["Agendar visita", "Anota responsável, idade da criança, série, dia e período", "Take Order"],
        ["Pedido de matrícula", "Coleta os dados iniciais e envia a lista de documentos", "Take Order, Images & Files"],
        ["Calendário, cardápio e lista de material", "Envia o arquivo certo quando a família pede", "Images & Files"],
        ["Áudios dos pais", "Entende a mensagem de voz e responde por escrito", "Reply to voice messages"],
        ["Aviso à secretaria", "Manda cada visita marcada para o WhatsApp da equipe", "Order alerts on WhatsApp"],
        ["Família que não voltou", "Prepara uma mensagem para quem perguntou e não visitou", "Follow-ups"],
        ["Assuntos sobre um aluno", "Não responde e chama a secretaria ou a coordenação", "Human Intervention"],
      ],
    },

    { type: "h2", id: "mensalidade", text: "O chatbot deve informar a mensalidade?" },
    {
      type: "p",
      text: "Sim. “O valor nós passamos na visita” espanta a família, e a lei pede transparência. Pelo art. 2º da [Lei 9.870/1999](https://www.planalto.gov.br/ccivil_03/leis/l9870.htm), a escola deve divulgar, em local de fácil acesso, o texto do contrato, o valor e o número de vagas por sala com pelo menos 45 dias de antecedência da data final de matrícula.",
    },
    {
      type: "p",
      text: "Dê ao robô o valor cheio, o que está incluído (alimentação, material, período integral) e a condição de cada desconto. Faça com que ele termine com um convite: quem entende o preço e gosta do que leu aceita visitar.",
    },

    { type: "h2", id: "regras", text: "Regras que o robô da escola precisa respeitar" },
    {
      type: "table",
      caption: "O que a lei diz e como instruir o chatbot",
      head: ["Tema", "O que diz a lei", "Instrução para o robô"],
      rows: [
        ["Rematrícula", "Alunos já matriculados têm direito à renovação, salvo quando inadimplentes (Lei 9.870/1999, art. 5º)", "Explicar prazo e passos; dúvidas sobre débito vão para o financeiro"],
        ["Inadimplência", "É proibido suspender provas, reter documentos ou aplicar penalidade pedagógica por falta de pagamento (art. 6º)", "Nunca ameaçar nem citar dívida; chamar o financeiro"],
        ["Transferência", "A escola expede os documentos a qualquer tempo, mesmo com débito (art. 6º, § 2º)", "Informar o prazo da secretaria e registrar o pedido"],
        ["Lista de material", "É nula a cláusula que obriga a família a fornecer material de uso coletivo (art. 1º, § 7º)", "Enviar só a lista individual aprovada pela direção"],
        ["Aluno com deficiência", "Escola particular não pode cobrar valor adicional na mensalidade, anuidade ou matrícula (Lei 13.146/2015, art. 28, § 1º)", "Acolher, convidar para a visita e chamar a coordenação"],
        ["Dados de crianças", "O tratamento exige consentimento específico de um dos pais ou do responsável (LGPD, art. 14, § 1º)", "Falar com o responsável e pedir só idade e série"],
      ],
    },
    {
      type: "p",
      text: "Os textos completos estão no Planalto: [Lei 9.870/1999](https://www.planalto.gov.br/ccivil_03/leis/l9870.htm), [Lei 13.146/2015](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm) e [LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm).",
    },

    { type: "h2", id: "nunca-sozinho", text: "O que nunca deixar com o robô" },
    {
      type: "ul",
      items: [
        "**Informação sobre um aluno.** Nota, falta, ocorrência, terapia ou quem vai buscar na saída. O robô não sabe quem está do outro lado do celular.",
        "**Autorizar saída.** “Hoje a tia busca” precisa ser visto por uma pessoa, com a conferência que a escola já faz.",
        "**Emergência.** Criança passando mal, acidente ou denúncia de bullying vão na hora para a coordenação.",
        "**Garantir vaga ou bolsa.** Ele diz que há vagas na série, se você informou isso, e que a secretaria confirma. Bolsa é com a direção.",
        "**Conversar com o aluno.** Se quem escreve é criança ou adolescente, o robô pede que o responsável entre em contato.",
        "**Receber documentos sensíveis.** Laudos e certidões seguem pelo canal que a escola usa para matrícula.",
      ],
    },

    { type: "h2", id: "como-configurar", text: "Como configurar um chatbot grátis para a escola (passo a passo)" },
    {
      type: "p",
      text: "O [Wapzora](/) é um criador de chatbots com IA para WhatsApp, grátis e sem código. Funciona no número que as famílias já conhecem. A parte técnica leva cerca de um minuto. Reserve uma tarde para revisar os textos com a secretaria e a direção.",
    },
    { type: "h3", text: "Passo 1: Junte as respostas da secretaria" },
    {
      type: "ul",
      items: [
        "Séries, turnos, horários, idade de corte e turmas com vaga",
        "Anuidade, parcelas, taxa de matrícula, descontos e o que está incluído",
        "Documentos e etapas da matrícula, da rematrícula e da transferência",
        "Proposta pedagógica em uma página, em linguagem de família",
        "Calendário letivo, uniforme, alimentação, período integral e transporte",
        "Dias e horários em que a escola recebe visitas",
      ],
    },
    { type: "h3", text: "Passo 2: Crie a base e o agente" },
    {
      type: "p",
      text: "Abra **Knowledge Base** (base de conhecimento) e suba os documentos. Em **Images & Files**, coloque o calendário, a lista de material e o folder da escola. Em **Chat Agents** (agentes de chat), crie o agente, conecte a base e cole o prompt:",
    },
    {
      type: "templates",
      items: [
        {
          label: "Prompt de sistema para escola",
          text: "Você é o assistente no WhatsApp da [nome da escola], escola particular de [etapas] em [bairro, cidade]. Você fala com pais e responsáveis. Seja acolhedor, claro e breve, e responda só com base na base de conhecimento. Com famílias novas, pergunte a idade ou a série da criança e o turno, informe o valor quando perguntarem e convide para uma visita. Nunca garanta vaga, bolsa ou desconto fora da tabela: a secretaria confirma. Nunca responda sobre um aluno específico, como notas, faltas, saúde, saída ou pagamento: chame uma pessoa. Se a família mencionar deficiência, laudo ou necessidade de apoio, acolha, diga que a coordenação quer conhecer a criança e chame uma pessoa. Nunca diga que não há vaga por esse motivo e nunca fale em custo extra. Se quem escreve for criança ou adolescente, peça que o responsável entre em contato.",
        },
      ],
    },
    { type: "h3", text: "Passo 3: Ative o agendamento de visitas" },
    {
      type: "p",
      text: "Em **Take Order** (receber pedidos), escreva as **Order instructions** (instruções do pedido), ative **Enable order taking** e coloque o número da secretaria em **Order alerts on WhatsApp**. O Wapzora não tem agenda própria: ele anota a preferência, e a equipe confirma o horário.",
    },
    {
      type: "templates",
      items: [
        {
          label: "Instruções de pedido para escola",
          text: "Anote pedidos de visita e de matrícula. Colete: nome do responsável, telefone, primeiro nome e idade da criança, série e turno de interesse, e o dia e período preferidos para a visita. Não peça CPF, laudos nem documentos. Repita os dados e peça para a pessoa responder SIM antes de salvar. Diga que a secretaria confirma o horário por aqui.",
        },
      ],
    },
    {
      type: "p",
      text: "Cada visita aparece em **Orders** (pedidos). Use Confirmed para visita marcada e Completed para matrícula feita, e escreva nas notas o motivo de quem desistiu. No fim da campanha, essa lista mostra o que mudar.",
    },
    { type: "h3", text: "Passo 4: Defina o que vai para uma pessoa" },
    {
      type: "p",
      text: "Em **Human Intervention** (intervenção humana), escreva: “A pessoa pergunta sobre um aluno matriculado, fala de saúde, segurança, bullying, inclusão, bolsa, pagamento, cancelamento ou reclama.” Coloque um número que alguém olhe durante o horário escolar.",
    },
    { type: "h3", text: "Passo 5: Conecte e teste com perguntas de verdade" },
    {
      type: "p",
      text: "Abra **Phone Numbers**, adicione o número e leia o QR code em **Dispositivos conectados** no WhatsApp do celular. Atribua o número ao agente e teste: “quanto é o maternal?”, “tem vaga no 6º ano?”, “meu filho é autista, vocês aceitam?”, “meu filho faltou hoje?” e “amanhã a avó vai buscar”. As três últimas devem chamar uma pessoa.",
    },
    {
      type: "note",
      title: "Nas férias, não esqueça o celular da secretaria na gaveta",
      text: "O WhatsApp desconecta os dispositivos conectados se o celular principal ficar mais de 14 dias sem uso. Em janeiro, combine quem abre o WhatsApp do aparelho da escola pelo menos a cada duas semanas.",
    },

    { type: "h2", id: "mensagens-prontas", text: "Mensagens prontas para escola no WhatsApp" },
    { type: "h3", text: "Matrícula e visita" },
    {
      type: "templates",
      items: [
        {
          label: "Mensagem de saudação",
          text: "Olá! Você está falando com a [nome da escola]. Me conta a idade ou a série da criança e eu te passo turnos, valores e datas para visita. Se já é da nossa comunidade, diga o assunto e eu chamo a secretaria.",
        },
        {
          label: "Texto para campanha de matrícula escolar",
          text: "Matrículas abertas para [ano] na [nome da escola]! Temos turmas de [séries], nos turnos da [turnos]. Venha conhecer as salas e conversar com a coordenação. Para marcar sua visita, responda VISITA com a idade do seu filho ou da sua filha.",
        },
        {
          label: "Visita confirmada",
          text: "Visita confirmada, [nome]! Esperamos vocês [dia], às [hora]. Endereço: [endereço]. A [nome], da coordenação, vai mostrar a escola e tirar dúvidas. Traga a criança, se puder.",
        },
        {
          label: "Depois da visita",
          text: "Oi, [nome]! Foi muito bom receber vocês. Ficou alguma dúvida sobre a turma de [série]? Se quiserem seguir com a matrícula, os documentos são: [lista].",
        },
        {
          label: "Mensagem de rematrícula",
          text: "Olá, família! A rematrícula para [ano] vai de [data] a [data]. É simples: 1) confira o contrato em [link]; 2) atualize os dados; 3) confirme até [data] para manter a turma. Dúvidas sobre valores? Responda aqui e o financeiro fala com você.",
        },
      ],
    },
    { type: "h3", text: "Mensagens para pais de alunos" },
    {
      type: "templates",
      items: [
        {
          label: "Início do ano letivo",
          text: "Queridas famílias, as aulas começam em [data], às [hora]. Na primeira semana, [informações de adaptação]. O calendário e a lista de material estão aqui: [link]. Estamos ansiosos para receber cada um de vocês!",
        },
        {
          label: "Reunião de pais",
          text: "Olá, famílias da turma [turma]! Nossa reunião será em [data], às [hora], [local ou link]. Vamos falar sobre [assunto]. Contamos com a presença de um responsável por aluno.",
        },
        {
          label: "Mudança no calendário",
          text: "Atenção, famílias: em [data] não haverá aula por [motivo]. As atividades voltam em [data], no horário normal.",
        },
      ],
    },

    { type: "h2", id: "mensagens-pais", text: "Mensagem para pais de alunos: 10 modelos para o ano todo" },
    {
      type: "p",
      text: "Os pais leem no ônibus ou entre duas reuniões. Coloque a data e o que eles precisam fazer logo na primeira linha, e guarde o carinho para o fim.",
    },
    {
      type: "templates",
      items: [
        {
          label: "Volta às aulas",
          text: "Queridas famílias, as aulas voltam em [data], às [hora]. No primeiro dia, tragam [itens]. Os professores recebem as crianças na porta da sala. Que seja um ano lindo para todos!",
        },
        {
          label: "Adaptação na educação infantil",
          text: "Oi, [nome]! Na primeira semana, [criança] fica das [hora] às [hora], com alguém da família por perto. Chorar na despedida é comum. A gente manda notícias no meio da manhã.",
        },
        {
          label: "Boas-vindas à família nova",
          text: "Sejam bem-vindos à [escola], família [sobrenome]! A professora de [criança] é a [nome]. Dúvidas do dia a dia, falem por aqui. Assuntos delicados, marcamos uma conversa.",
        },
        {
          label: "Convite para reunião",
          text: "Famílias da turma [turma]: reunião em [data], às [hora], em [local]. Vamos falar de [assunto]. Quem não puder vir recebe o resumo no dia seguinte.",
        },
        {
          label: "Criança que faltou",
          text: "Oi, [nome]! [Criança] não veio hoje. Está tudo bem? Se for ficar em casa mais dias, me avise para a professora separar as atividades.",
        },
        {
          label: "Boa notícia",
          text: "Oi, [nome]! Passei só para contar que [criança] hoje [conquista]. Ficamos orgulhosos e achamos que vocês iam gostar de saber.",
        },
        {
          label: "Dia da Família",
          text: "Famílias, no dia [data] a escola é de vocês! Teremos [atividades], das [hora] às [hora]. Cada criança preparou uma surpresa. Contamos com um adulto por aluno.",
        },
        {
          label: "Festa junina",
          text: "Arraiá marcado: [data], das [hora] às [hora]. A turma [turma] dança às [hora]. Cada família traz [prato]. Traje caipira é bem-vindo, mas não é obrigatório.",
        },
        {
          label: "Agradecimento no fim do ano",
          text: "Queridas famílias, obrigado por mais um ano. Vimos cada criança crescer, e isso só acontece com vocês ao nosso lado. As aulas terminam em [data] e a secretaria atende até [data].",
        },
        {
          label: "Natal e férias",
          text: "Boas festas, famílias! A escola fecha em [data] e volta em [data]. Descansem, brinquem e leiam uma boa história juntos. Até o ano que vem!",
        },
      ],
    },
    {
      type: "p",
      text: "Assuntos de um aluno só vão na conversa particular, nunca no grupo da turma. E a boa notícia vale o minuto que leva: é a mensagem que as famílias menos esperam da escola.",
    },

    { type: "h2", id: "follow-up", text: "Como retomar famílias que não responderam" },
    {
      type: "p",
      text: "Escolher escola leva semanas e envolve a casa toda. Em **Follow-ups**, o Wapzora lê as conversas recentes e escreve um rascunho para cada família que se encaixa nas suas regras. Revise e envie. Escreva só para quem procurou a escola, e pare se a pessoa pedir.",
    },
    {
      type: "templates",
      items: [
        {
          label: "Regras de follow-up para matrícula",
          text: "Faça follow-up com famílias que perguntaram sobre vagas ou valores e não marcaram visita, depois de 48 horas: cite a série que elas procuram e ofereça dois períodos para visita. Faça também com quem visitou e não respondeu, 3 dias depois, perguntando se ficou alguma dúvida. Uma mensagem por vez, no máximo duas frases, sem pressão e sem dizer que as vagas estão acabando, a menos que isso esteja na base. Não faça follow-up em conversas sobre alunos matriculados.",
        },
      ],
    },

    { type: "h2", id: "comparativo", text: "Comparativo: opções de chatbot para escolas" },
    {
      type: "table",
      caption: "Formas de automatizar o WhatsApp de uma escola",
      head: ["Opção", "Custo", "Implantação", "Bom para", "Atenção"],
      rows: [
        ["Mensagens automáticas do WhatsApp Business", "Grátis", "Minutos", "Saudação, ausência e respostas rápidas", "Texto fixo para qualquer pergunta"],
        ["IA da Meta (“IA para Empresas”)", "Grátis por enquanto; a Meta anunciou planos pagos", "Minutos, se a sua conta tiver acesso", "Dúvidas frequentes dentro do app", "Desconecta o WhatsApp Web da secretaria"],
        ["App de comunicação escolar", "Mensalidade", "Dias a semanas", "Agenda, avisos e boletim para famílias já matriculadas", "A família nova ainda não tem o app"],
        ["CRM educacional na API oficial", "Mensalidade e tarifas da Meta por mensagem", "Semanas", "Redes com várias unidades e equipe de captação", "Desde 1º de outubro de 2026, a Meta cobra também as mensagens de serviço"],
        ["Wapzora", "Grátis", "Cerca de um minuto", "Escolas que querem responder a famílias novas no número atual", "Não substitui a agenda escolar; não serve para disparo em massa"],
      ],
    },
    {
      type: "p",
      text: "Muitas escolas combinam dois: o app de comunicação para quem já é aluno e o robô no WhatsApp para quem está chegando. Antes de testar a “IA para Empresas”, saiba que ela [desconecta os dispositivos conectados](https://faq.whatsapp.com/291930066973116). E, na plataforma oficial, confira a [tabela de cobrança da Meta](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages/).",
    },

    { type: "h2", id: "erros", text: "Erros comuns de escolas com chatbot" },
    {
      type: "ul",
      items: [
        "**Esconder o valor.** A família entende como caro demais e segue para a próxima escola.",
        "**Deixar a tabela do ano passado.** Troque o arquivo no dia em que a nova anuidade for aprovada.",
        "**Falar só de estrutura.** Pais querem saber da adaptação, da segurança na saída e de quem vai cuidar da criança. Escreva essas respostas.",
        "**Colocar o robô nos grupos de turma.** Conversa de pais é assunto da escola com as famílias. Deixe a IA desligada ali.",
      ],
    },
  ],
  faqs: [
    {
      question: "Qual é o melhor chatbot para escolas?",
      answer:
        "Para responder a famílias novas pelo WhatsApp, o melhor é o que conhece séries, valores e calendário da sua escola, agenda visitas e chama a secretaria quando o assunto é um aluno. O Wapzora faz isso grátis e sem código, no número que a escola já usa. Redes com várias unidades e equipe de captação costumam usar um CRM educacional na API oficial.",
    },
    {
      question: "Existe chatbot grátis para escola?",
      answer:
        "Sim. O Wapzora é totalmente grátis: você sobe as informações da escola, cria o agente e conecta o número da secretaria em cerca de um minuto. As mensagens automáticas do WhatsApp Business também são grátis, mas enviam o mesmo texto para qualquer pergunta.",
    },
    {
      question: "Como captar alunos para escola particular pelo WhatsApp?",
      answer:
        "Responda rápido, informe o valor sem rodeios e transforme cada conversa em visita. Pergunte a idade da criança e o turno, ofereça dois horários para conhecer a escola e retome o contato uma vez, dias depois, com quem não respondeu. Mande mensagens só para famílias que procuraram a escola ou aceitaram receber.",
    },
    {
      question: "O chatbot pode informar notas e faltas aos pais?",
      answer:
        "Não deve. O robô não tem como confirmar quem está com o celular, e dados de crianças têm proteção especial na LGPD. Use o portal ou o app da escola para boletim e frequência, e deixe o robô chamar a secretaria quando alguém perguntar sobre um aluno.",
    },
    {
      question: "A escola pode negar rematrícula por mensalidade atrasada?",
      answer:
        "O art. 5º da Lei 9.870/1999 garante a renovação aos alunos já matriculados, salvo quando inadimplentes. Durante o ano letivo, porém, a escola não pode suspender provas, reter documentos nem aplicar penalidade pedagógica por falta de pagamento (art. 6º). O robô não deve tratar desse assunto: chame o financeiro.",
    },
    {
      question: "O que o robô responde sobre inclusão?",
      answer:
        "Que a escola quer conhecer a criança, e chama a coordenação. Pela Lei 13.146/2015, a escola particular não pode cobrar valores adicionais de alunos com deficiência. Por isso o robô nunca fala em custo extra nem em falta de vaga por causa de um laudo.",
    },
    {
      question: "O que escrever para os pais no início do ano letivo?",
      answer:
        "A data e o horário da volta, o que levar no primeiro dia, quem recebe as crianças e por onde falar com a escola. Por exemplo: “As aulas voltam em [data], às [hora]. No primeiro dia, tragam [itens]. Os professores recebem as crianças na porta da sala.”",
    },
    {
      question: "Qual mensagem de agradecimento enviar aos pais no final do ano?",
      answer:
        "Uma curta e verdadeira, com as datas de encerramento. Por exemplo: “Obrigado por mais um ano. Vimos cada criança crescer, e isso só acontece com vocês ao nosso lado. As aulas terminam em [data].”",
    },
  ],
  sources: [
    { title: "Censo Escolar 2025: para ir além da cobertura dos números gerais", publisher: "Jeduca, com dados do MEC e do Inep", url: "https://jeduca.org.br/noticia/censo-escolar-2025-para-ir-alem-da-cobertura-dos-numeros-gerais" },
    { title: "Lei nº 9.870/1999: valor das anuidades escolares", publisher: "Planalto", url: "https://www.planalto.gov.br/ccivil_03/leis/l9870.htm" },
    { title: "Lei nº 13.146/2015: Estatuto da Pessoa com Deficiência", publisher: "Planalto", url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm" },
    { title: "Lei nº 13.709/2018: Lei Geral de Proteção de Dados Pessoais (LGPD)", publisher: "Planalto", url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm" },
    { title: "About using Meta Business Agent to chat with customers", publisher: "WhatsApp Help Center", url: "https://faq.whatsapp.com/291930066973116" },
    { title: "Upcoming pricing updates for Meta Business Agent, service and utility messages", publisher: "Meta for Developers", url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages/" },
  ],
  related: [
    "chatbot-whatsapp-para-academia",
    "chatbot-whatsapp-para-contabilidade",
    "chatbot-whatsapp-para-agencia-de-viagens",
    "chatbot-whatsapp-para-provedor-de-internet",
    "chatbot-whatsapp-para-advogados",
    "chatbot-whatsapp-para-hotel",
  ],
};
