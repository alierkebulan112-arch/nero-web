import type { Dictionary } from "./en";

const pt: Dictionary = {
  tagline: "Agente de IA para Windows",
  ui: {
    language: "Idioma",
    skip: "Ir para o conteúdo",
    menu: "Abrir o menu",
    close: "Fechar",
    pause: "Pausar o vídeo",
    play: "Reproduzir o vídeo",
  },
  nav: {
    how: "Como funciona",
    safety: "Segurança",
    pricing: "Preço",
    about: "Sobre nós",
    faq: "Perguntas",
  },
  actions: {
    download: "Baixar o Nero",
    send: "Enviar o link para o meu computador",
    seeHow: "Ver como funciona",
  },
  hero: {
    titleA: "Diga o objetivo.",
    titleB: "O Nero resolve.",
    body: "Um agente de IA para o seu computador com Windows. Trabalha com seus arquivos, aplicativos e código, e pergunta antes de qualquer ação arriscada.",
    film: "Demonstração roteirizada, acelerada. O resultado depende do modelo de IA que você escolher.",
  },
  examples: {
    label: "O que você pode pedir",
    items: [
      ["Fazer uma apresentação", "Diga o tema. O Nero escreve os slides e entrega um arquivo de PowerPoint de verdade."],
      ["Corrigir um erro", "O Nero encontra a linha errada, mostra a mudança e executa as verificações."],
      ["Explicar o que está na tela", "Selecione um texto e pressione Alt+G. O Nero explica, traduz ou encurta ali mesmo."],
    ],
  },
  how: {
    label: "Como funciona",
    title: "Você pede, o Nero trabalha, você decide",
    items: [
      ["Diga do que precisa", "Escreva como diria a um colega. Não há comandos para aprender."],
      ["Veja o plano primeiro", "O Nero divide a tarefa em etapas e mostra em qual está."],
      ["Aprove o que é arriscado", "Apagar, enviar, instalar e comandos do terminal esperam o seu clique. Stop ou Esc interrompe o trabalho na hora."],
      ["Confira ou desfaça", "O Nero salva um ponto de retorno antes de editar arquivos e depois verifica o resultado. Um passo basta para voltar."],
    ],
  },
  code: {
    title: "Arquivos, código e agente em uma só janela",
    body: "O Nero Code abre o seu projeto, lê, edita as linhas certas e executa comandos. A página que você está criando fica bem ao lado do chat.",
    points: [
      ["Lista de arquivos", "O projeto inteiro à vista, qualquer arquivo a um clique."],
      ["Editor", "Cada linha que o agente mudou fica marcada."],
      ["Terminal", "O Nero pergunta antes de executar um comando."],
      ["Resultado", "Você vê a página pronta na mesma janela."],
    ],
    cli: ["Também em qualquer terminal", "Digite nero no VS Code ou em qualquer terminal, e o agente começa na pasta em que você está."],
    connect: ["Com os serviços que você usa", "Conecte GitHub, Notion, Slack, bancos de dados e seus próprios servidores MCP."],
  },
  browser: {
    title: "Um navegador para Windows baseado no Chromium",
    body: "O Nero Browser usa o mesmo motor do Chrome e do Edge, então os sites que você conhece abrem normalmente. É um aplicativo separado, instalado junto com o Nero AI.",
  },
  safety: {
    title: "Para onde vão os seus dados",
    items: [
      ["Modelo local", "Com o Ollama, tudo é processado no seu próprio computador."],
      ["Modelo online", "O seu pedido vai só para o provedor que você escolheu, e só depois que você adiciona uma chave."],
      ["Senhas e chaves", "Chaves SSH, arquivos de credenciais e campos de senha são fechados para o agente."],
      ["Isolamento", "Se você quiser, os comandos rodam em um ambiente isolado: sem rede e sem sair da pasta do projeto."],
    ],
  },
  setup: {
    title: "Comece em três etapas",
    steps: [
      ["Baixe e instale", "O Nero e o Nero Browser vêm em um único instalador para Windows."],
      ["Conecte um modelo", "Instale o Ollama e baixe um modelo, ou cole a sua própria chave de API."],
      ["Dê uma tarefa", "Abra o Chat ou o Agent e escreva do que precisa."],
    ],
    note: "Os modelos de IA não fazem parte do instalador. Provedores online podem cobrar pelos deles.",
    youtube: "Ver o Nero em ação no YouTube",
  },
  pricing: {
    title: "Comece de graça",
    soonBody: "Hoje o Nero é gratuito. O plano Pro abre em breve.",
    freePoints: ["Chat, agente e widget", "Um modelo local ou a sua própria chave de API", "O Nero Browser é instalado junto"],
    proPoints: ["Tudo do Free", "Nero Code: o editor (IDE) e o terminal", "Você apoia o desenvolvimento do Nero"],
    per: "por mês",
    soon: "Em breve",
    soonNote: "O pagamento do Pro ainda não está aberto. Quando estiver, você paga pelo Kaspi; nada é cobrado automaticamente.",
    soonAnswer:
      "Sim, hoje o Nero é gratuito para baixar e usar. Em breve chega o plano Pro, por {price} por mês. Modelos de IA e APIs de terceiros podem ter custo próprio.",
  },
  about: {
    title: "Estamos criando um agente que faz o trabalho no computador",
    body: "O Nero não só responde: ele trabalha com arquivos, o terminal e aplicativos, e pergunta antes de uma ação arriscada. A interface está em cazaque, russo e inglês.",
    cards: [
      ["Objetivo", "Um ajudante a quem qualquer pessoa possa dar uma tarefa no próprio idioma e receber o resultado pronto."],
      ["Modelo de negócio", "O download e os recursos principais são gratuitos. O plano Pro custa {price} por mês."],
      ["Hoje", "A demo do Nero 1.0.0 para Windows está disponível para baixar neste site."],
      ["Próximos passos", "Um modelo que funcione sem chave logo após o login, documentos de escritório e uma versão web."],
    ],
    team: "Equipe",
    founder: "Fundador",
    contact: "Contato",
  },
  faq: {
    title: "Perguntas e respostas",
    free: "O Nero é gratuito?",
    terminal: ["Posso usar em um terminal?", "Sim. Depois de instalar, abra um novo terminal ou uma janela do VS Code e digite nero."],
    items: [
      ["Funciona sem internet?", "Sim, com um modelo local no Ollama. A busca na web e os modelos online precisam de conexão."],
      ["Os modelos de IA estão incluídos?", "Não. Instale o Ollama e baixe um modelo, ou conecte um provedor online com a sua própria chave."],
      ["De qual Windows eu preciso?", "Windows 10 ou 11 de 64 bits. Ainda não há versão para Mac nem Linux."],
      [
        "Por que o Windows mostra um aviso na instalação?",
        "O instalador ainda não tem assinatura digital, por isso o Windows não o reconhece. Baixe-o somente deste site ou da nossa página no GitHub e compare o código SHA-256 com o publicado lá.",
      ],
      [
        "O Nero pode agir sem a minha permissão?",
        "Por padrão, ele pergunta antes de apagar, enviar, instalar e executar comandos do terminal. Também existe a opção Auto-approve, que só você pode ativar.",
      ],
      ["Quais idiomas existem?", "Este site está em 27 idiomas. A interface do Nero 1.0.0 está em cazaque, russo e inglês."],
      ["Onde ficam as minhas chaves de API?", "No seu computador, separadas das configurações do chat."],
    ],
  },
  final: "Dê ao Nero a primeira tarefa",
  footer: {
    follow: "Siga a gente",
    privacy: "Privacidade",
  },
  privacy: {
    app: "No Nero: com um modelo local, tudo é processado no seu computador. A busca na web e os modelos online só funcionam depois que você os ativa. As chaves de API ficam separadas das configurações do chat.",
    site: "Neste site: sem análise de visitas e sem publicidade. O idioma escolhido fica salvo no seu navegador, e as fontes são carregadas do Google Fonts.",
  },
  alt: {
    film: "Vídeo curto: o Nero cria o site de uma floricultura, prepara slides, corrige um erro e faz uma captura de tela",
    slides: "Slides do plano de negócios de uma floricultura, feitos pelo Nero",
    fix: "Uma correção de código no Nero: uma linha removida, uma adicionada, verificações aprovadas",
    explain: "O painel do Nero explica uma linha selecionada de um relatório trimestral",
    goal: "Um pedido escrito ao Nero: crie um site para a minha floricultura",
    plan: "O plano do Nero para o site, em quatro etapas",
    approval: "O Nero pede permissão para controlar o computador, com os botões Approve e Reject",
    checks: "Um arquivo alterado e uma verificação aprovada no Nero",
    window: "A janela do Nero Code: o chat, o site da cafeteria pronto e a lista de arquivos",
    cli: "O Nero, em um terminal, silencia o notebook a pedido",
    browser: "Uma nova aba no Nero Browser",
  },
};

export default pt;
