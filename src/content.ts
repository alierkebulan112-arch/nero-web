export type Language = "kk" | "ru" | "en";

export const languages: { code: Language; label: string }[] = [
  { code: "kk", label: "ҚАЗ" },
  { code: "ru", label: "РУС" },
  { code: "en", label: "ENG" },
];

const kk = {
  ui: {
    language: "Тіл",
    carousel: "Скриншоттар мен фотолар",
    prev: "Алдыңғы слайд",
    next: "Келесі слайд",
    pause: "Слайдтарды кідірту",
    play: "Слайдтарды жалғастыру",
    colProduct: "Өнім",
    colResources: "Ресурстар",
    colLegal: "Заңдық ақпарат",
    install: "Орнату",
  },
  browser: {
    eyebrow: "NERO BROWSER",
    title: "Windows үшін Chromium негізіндегі браузер.",
    body: "Nero Browser — Nero AI-дан бөлек өнім. Ол Chrome мен Edge-ге негіз болған Chromium қозғалтқышында жасалған, сондықтан сіз күнделікті пайдаланатын сайттар әдеттегідей жұмыс істейді.",
    points: [
      ["Chromium қозғалтқышы", "Chrome мен Edge-ге негіз болған ашық қозғалтқыш. Қазіргі сайттар қалыпты ашылады."],
      ["Windows үшін", "Осы беттен тікелей жүктелетін Windows орнатушысы."],
      ["Nero AI-дан бөлек", "Жеке өнім, оның өз орнатушысы бар. Nero AI-дің бөлігі емес."],
    ],
    cta: "Nero Browser жүктеу",
    note: "Windows · Chromium негізінде · Nero AI-дан бөлек жүктеледі",
  },
  nav: {
    product: "Өнім",
    capabilities: "Мүмкіндіктер",
    browser: "Браузер",
    safety: "Қауіпсіздік",
    youtube: "YouTube",
    faq: "Сұрақтар",
  },
  actions: {
    download: "Nero Demo жүктеу",
    seeHow: "Қалай жұмыс істейді",
    learnAccess: "Қолжетімділікті білу",
    viewOptions: "Нұсқаларды көру",
    close: "Жабу",
    menu: "Мәзірді ашу",
  },
  hero: {
    badge: "NERO 1.0.0 · DEMO VERSION",
    titleA: "Ойды айтыңыз.",
    titleB: "Nero оны орындайды.",
    body: "Компьютеріңізді түсінетін, жоспар құратын және тапсырманы көзіңіздің алдында орындайтын жергілікті AI агент.",
    note: "Windows-first · Жергілікті модель немесе Online API · Модельдер бөлек орнатылады",
    signal: "ЖҮЙЕ СИГНАЛЫ",
  },
  demo: {
    live: "AGENT LIVE",
    goal: "Мақсат",
    goalText: "Жобаны тексеріп, қатені түзет",
    plan: "Жоспар",
    steps: ["Жоба құрылымын оқу", "Қате себебін табу", "Өзгерісті тексеру"],
    running: "tests/login.test.ts іске қосылуда",
    approval: "Nero терминалды іске қосқысы келеді",
    command: "pnpm test login",
    deny: "Бас тарту",
    allow: "Рұқсат беру",
  },
  proof: ["Жергілікті жұмыс", "Көрінетін әрекеттер", "Тәуекелге дейін рұқсат", "ҚАЗ · РУС · ENG"],
  compare: {
    eyebrow: "САЛЫСТЫРУ",
    title: "Чат емес. Жұмыс істейтін агент.",
    body: "Nero-ны әдеттегі бұлтты AI чатпен қатар қойсаңыз, айырмашылық жауап сапасында емес, нені істей алатынында.",
    colNero: "Nero",
    colOther: "Әдеттегі бұлтты AI чат",
    rows: [
      ["Жұмыс орны", "Компьютеріңіздегі қолданба, файл, терминал", "Көбіне браузердегі мәтіндік жауап"],
      ["Модель таңдауы", "Жергілікті Ollama немесе Online API", "Әдетте бір провайдер, бұлтта"],
      ["Әрекет көрінісі", "Курсор, мақсат жақтауы, жоспар HUD", "Тек соңғы жауап"],
      ["Бақылау", "Рұқсат, тоқтату, checkpoint, қорғалған құпия жолдар", "Агент әрекеті болса да, бақылау әртүрлі"],
      ["Тіл", "Қазақша, орысша, ағылшынша интерфейс", "Қызметке байланысты"],
    ],
    note: "Салыстыру жалпы санат бойынша: нақты қызметтердің мүмкіндіктері әртүрлі болуы мүмкін.",
  },
  intro: {
    eyebrow: "ЖАЙ ЧАТ ЕМЕС",
    title: "Бір интерфейс. Бүкіл жұмыс жүйесі.",
    body: "Nero сұраққа жауап беріп қана қоймайды. Ол экранды көреді, файлдармен жұмыс істейді және әр қадамын сізге көрсетеді.",
  },
  features: [
    {
      key: "system",
      label: "SYSTEM AGENT",
      title: "Компьютермен бірге жұмыс істейді",
      body: "Қолданбаларды ашады, экрандағы мәтінді табады, файлдарды реттейді және пернетақта мен тінтуір әрекеттерін орындайды.",
      meta: "SEE → ACT → VERIFY",
    },
    {
      key: "project",
      label: "PROJECT AGENT",
      title: "Кодты түсінеді. Нақты өзгертеді.",
      body: "Жоба файлдарын оқиды, қажетті жолдарды түзетеді, командаларды іске қосады және әр өзгерістен бұрын checkpoint сақтайды.",
      meta: "FILES · TERMINAL · UNDO",
    },
    {
      key: "cli",
      label: "NERO CLI",
      title: "Терминалда әрдайым дайын",
      body: "VS Code немесе кез келген терминалда nero командасын теріп, агентті ағымдағы жобаңызда іске қосыңыз.",
      meta: "nero › fix the failing test",
    },
    {
      key: "models",
      label: "MODEL FREEDOM",
      title: "Жергілікті немесе online",
      body: "Ollama арқылы жергілікті модельді таңдаңыз немесе қажет кезде өз Online API провайдеріңізді қосыңыз.",
      meta: "LOCAL-FIRST",
    },
    {
      key: "connect",
      label: "CONNECTORS",
      title: "Құралдарыңызбен байланысады",
      body: "GitHub, web, файлдар, дерекқорлар, Notion, Slack және custom MCP серверлерін бір агентке қосыңыз.",
      meta: "MCP READY",
    },
    {
      key: "widget",
      label: "ASSISTANT",
      title: "Жұмыс үстелінде әрдайым жақын",
      body: "Floating widget арқылы Nero-ны жылдам ашыңыз, таңдалған мәтінді түсіндіріңіз және жауаптарды дауыстап тыңдаңыз.",
      meta: "ALT + G",
    },
  ],
  workflow: {
    eyebrow: "ҚАЛАЙ ЖҰМЫС ІСТЕЙДІ",
    title: "Автономды. Бірақ бақылаусыз емес.",
    body: "Nero мақсатты қысқа жоспарға айналдырады, жұмысты көрінетін түрде орындайды және маңызды сәтте сізден шешім сұрайды.",
    tabs: [
      {
        title: "Мақсат қойыңыз",
        short: "01 · Сұрау",
        body: "Кәдімгі тілмен не қажет екенін жазыңыз. Техникалық командаларды жаттаудың қажеті жоқ.",
        prompt: "“Жүктеулер папкасындағы шоттарды реттеп, айлық кесте жаса.”",
      },
      {
        title: "Жоспарды көріңіз",
        short: "02 · Жоспар",
        body: "Nero тапсырманы қадамдарға бөледі. Қай әрекет орындалып жатқанын live HUD арқылы көресіз.",
        prompt: "4 файл табылды · 3 қадам · шамамен 40 секунд",
      },
      {
        title: "Бақылауды сақтаңыз",
        short: "03 · Рұқсат",
        body: "Жою, жіберу, орнату немесе terminal командалары секілді тәуекелді әрекеттер сіздің рұқсатыңызды күтеді.",
        prompt: "Әрекет тоқтатылды — сіздің шешіміңіз күтілуде",
      },
    ],
  },
  showcase: {
    eyebrow: "ІСТЕ",
    title: "Нақты жұмыс. Нақты экрандар.",
    body: "Windows-та жұмыс істеп тұрған Nero қолданбасының скриншоттары.",
    items: [
      ["Жобаны жұмыс аймағында құрыңыз", "Nero файлдарды қарап, қадамдарды жоспарлап, кодты жазады және чаттың жанында көрсетеді."],
      ["Терминалдан басқарыңыз", "Қарапайым сөзбен сұраңыз. Nero файлдарды оқып, жүйені тексеріп, әр қадамды хабарлайды."],
      ["Кез келген жерден шақырыңыз", "Alt+G басып, жылдам панельді ашыңыз: сұраңыз, скриншот алыңыз, аймақты таңдаңыз немесе браузерге өтіңіз."],
    ],
  },
  safety: {
    eyebrow: "SAFETY BY DESIGN",
    title: "Сенім — әр қадамды көруден басталады.",
    body: "Nero әрекетті жасырмайды. Не істеп жатқанын көрсетеді, құпия аймақтарды қорғайды және басқаруды бір сәтте қайтаруға мүмкіндік береді.",
    items: [
      [
        "Тәуекелге сай рұқсат",
        "Жою, жіберу, сатып алу және маңызды командалар автоматты түрде орындалмайды.",
      ],
      [
        "Plan HUD және Stop",
        "Қадамдарды live көріңіз. Stop батырмасы немесе Esc арқылы жұмысты бірден тоқтатыңыз.",
      ],
      [
        "Құпия деректер қорғалған",
        "SSH кілттері, credential файлдары және password аймақтары агентке жабық.",
      ],
      [
        "Checkpoint және undo",
        "Файл өзгерістерінен бұрын сақтық көшірме жасалады, соңғы қадамды қайтаруға болады.",
      ],
      [
        "Қосымша isolation",
        "Қажет кезде агент командаларын OS sandbox ішінде, желісіз және жоба шекарасында іске қосыңыз.",
      ],
      [
        "Local by default",
        "Ollama қолданғанда өңдеу құрылғыңызда қалады. Online қызметтерді өзіңіз қосасыз.",
      ],
    ],
    cardLabel: "СЕЗІМТАЛ ӘРЕКЕТ",
    cardTitle: "Файлдарды өзгертуге рұқсат бересіз бе?",
    cardBody: "Nero 3 файлды жаңартып, test командасын іске қосады.",
  },
  useCases: {
    eyebrow: "БІР NERO. ҮШ ЖҰМЫС РЕЖИМІ.",
    title: "Күнделікті істен күрделі жобаға дейін.",
    cards: [
      [
        "Күнделікті жұмыс",
        "Құжаттарды қорытындылау, файлдарды ұйымдастыру, экрандағы ақпаратты түсіндіру және қолданбалармен жұмыс.",
      ],
      [
        "Әзірлеуші workflow",
        "Кодты зерттеу, нақты файлдарды өзгерту, тест іске қосу және VS Code ішінде CLI қолдану.",
      ],
      [
        "Зерттеу және байланыс",
        "Қажет кезде web search, GitHub, Notion, дерекқор және басқа MCP құралдарын қосу.",
      ],
    ],
  },
  community: {
    eyebrow: "ТЕГІН",
    title: "Nero — тегін. Үйренуді YouTube-тан бастаңыз.",
    body: "Nero-ны ақысыз жүктеңіз. Орнату мен пайдалану бойынша бейнелер біздің YouTube арнасында. Сайтпен және арнамен бірге болыңыздар.",
    cta: "YouTube арнасын ашу",
    cards: [
      ["Орнату", "Windows-қа қадамдап орнату: Ollama немесе Online API арқылы."],
      ["Қалай пайдалану", "Chat, Pro және Agent режимдері, рұқсат беру және Alt+G жылдам панелі."],
      ["Жаңа нұсқалар", "Nero дамыған сайын жаңартулар мен кеңестер: арнаны қадағалаңыз."],
    ],
    note: "AI модельдері мен үшінші тарап API қызметтері бөлек орнатылады, олардың өз бағасы болуы мүмкін.",
  },
  setup: {
    eyebrow: "3 ҚАДАМ",
    title: "Бастау оңай.",
    steps: [
      ["Nero-ны жүктеңіз", "Windows installer-ді жүктеп, орнатуды аяқтаңыз."],
      ["Модельді қосыңыз", "Ollama орнатып, модель жүктеңіз немесе өз Online API-іңізді қосыңыз."],
      ["Режимді таңдаңыз", "Chat, Pro немесе Agent режимін ашып, алғашқы мақсатыңызды жазыңыз."],
    ],
    note: "AI модельдері Nero құрамына кірмейді. Үшінші тарап API қызметтері жеке есептелуі мүмкін.",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Нақты жауаптар.",
    items: [
      [
        "Nero тегін бе?",
        "Иә. Nero-ны жүктеу мен пайдалану тегін. AI модельдері мен үшінші тарап API қызметтері бөлек орнатылады және олардың өз бағасы болуы мүмкін.",
      ],
      [
        "Орнату мен пайдалануды қайдан үйренемін?",
        "Nero YouTube арнасында. Онда орнату және пайдалану бойынша бейнелер бар.",
      ],
      [
        "Nero интернетсіз жұмыс істей ме?",
        "Иә. Ollama және жергілікті модель орнатылған болса, негізгі AI өңдеуі компьютеріңізде орындалады. Online search және API функциялары тек оларды қосқанда интернетті пайдаланады.",
      ],
      [
        "AI модельдері Nero-мен бірге беріле ме?",
        "Жоқ. Модель салмақтары пакетке кірмейді. Ollama орнатып, үйлесімді модельді бөлек жүктейсіз немесе өз Online API провайдеріңізді қосасыз.",
      ],
      [
        "Қай операциялық жүйеге арналған?",
        "Nero — Windows-first өнім. Берілген негізгі жүктеу Windows installer болып табылады.",
      ],
      [
        "Nero компьютерді рұқсатсыз басқара ма?",
        "Сезімтал әрекеттерге рұқсат қажет. Жою, жіберу, орнату және terminal командалары сияқты әрекеттер approval экранын көрсетеді. Агентті Stop немесе Esc арқылы тоқтатуға болады.",
      ],
      [
        "Қандай тілдерді қолдайды?",
        "Nero интерфейсі мен негізгі assistant workflow-ы қазақ, орыс және ағылшын тілдерін қолдайды.",
      ],
      [
        "Nero-ны терминалда қолдануға бола ма?",
        "Иә. Орнатқаннан кейін жаңа terminal немесе VS Code терезесінде nero командасын іске қосуға болады.",
      ],
      [
        "API кілттері қалай сақталады?",
        "Nero құпияларды chat баптауларынан бөлек сақтайды. Online API қолдану міндетті емес және кілттерді пайдаланушы өзі қосады.",
      ],
    ],
  },
  final: {
    eyebrow: "NERO DEMO 1.0.0",
    title: "Компьютермен жұмыс істеудің жаңа тәсілі.",
    body: "Жергілікті интеллект. Көрінетін әрекет. Бақылау әрдайым сізде.",
    meta: "Windows installer · Demo 1.0.0",
  },
  footer: {
    statement: "Local-first AI system agent.",
    privacy: "Құпиялық",
    license: "Лицензия",
    rights:
      "Nero — proprietary software. Үшінші тарап модельдері мен API-лері өз лицензияларына бағынады.",
  },
  legal: {
    privacyTitle: "Құпиялық туралы",
    privacyBody:
      "Әдепкіде Ollama арқылы өңдеу пайдаланушы құрылғысында орындалады. Online search және Online API тек пайдаланушы қосқанда қолданылады. Құпиялар chat баптауларынан бөлек сақталады.",
    licenseTitle: "Лицензия туралы",
    licenseBody:
      "Nero proprietary лицензиямен таратылады. AI модельдері, Ollama және үшінші тарап API қызметтері Nero меншігі емес және өз лицензияларына бағынады. Толық шарттар installer ішіндегі EULA құжатында беріледі.",
  },
};

const ru: typeof kk = {
  ...kk,
  browser: {
    eyebrow: "NERO BROWSER",
    title: "Браузер для Windows на базе Chromium.",
    body: "Nero Browser — отдельный продукт, не связанный с Nero AI. Он работает на Chromium, движке, на котором построены Chrome и Edge, поэтому привычные сайты открываются как обычно.",
    points: [
      ["Движок Chromium", "Открытый движок, на котором построены Chrome и Edge. Современные сайты открываются и работают как обычно."],
      ["Для Windows", "Установщик для Windows, который скачивается прямо с этой страницы."],
      ["Отдельно от Nero AI", "Самостоятельный продукт со своим установщиком. Не входит в состав Nero AI."],
    ],
    cta: "Скачать Nero Browser",
    note: "Windows · на базе Chromium · скачивается отдельно от Nero AI",
  },
  ui: {
    language: "Язык",
    carousel: "Скриншоты и фото",
    prev: "Предыдущий слайд",
    next: "Следующий слайд",
    pause: "Остановить слайды",
    play: "Продолжить слайды",
    colProduct: "Продукт",
    colResources: "Ресурсы",
    colLegal: "Юридическая информация",
    install: "Установка",
  },
  nav: {
    product: "Продукт",
    capabilities: "Возможности",
    browser: "Браузер",
    safety: "Безопасность",
    youtube: "YouTube",
    faq: "Вопросы",
  },
  actions: {
    download: "Скачать Nero Demo",
    seeHow: "Как это работает",
    learnAccess: "Узнать о доступе",
    viewOptions: "Посмотреть варианты",
    close: "Закрыть",
    menu: "Открыть меню",
  },
  hero: {
    badge: "NERO 1.0.0 · DEMO VERSION",
    titleA: "Сформулируйте цель.",
    titleB: "Nero её выполнит.",
    body: "Локальный AI-агент, который понимает ваш компьютер, строит план и выполняет задачу у вас на глазах.",
    note: "Windows-first · Локальная модель или Online API · Модели устанавливаются отдельно",
    signal: "СИСТЕМНЫЙ СИГНАЛ",
  },
  demo: {
    live: "AGENT LIVE",
    goal: "Цель",
    goalText: "Проверить проект и исправить ошибку",
    plan: "План",
    steps: ["Прочитать структуру проекта", "Найти причину ошибки", "Проверить изменение"],
    running: "Запускается tests/login.test.ts",
    approval: "Nero хочет запустить терминал",
    command: "pnpm test login",
    deny: "Отклонить",
    allow: "Разрешить",
  },
  proof: ["Локальная работа", "Видимые действия", "Разрешение до риска", "ҚАЗ · РУС · ENG"],
  compare: {
    eyebrow: "СРАВНЕНИЕ",
    title: "Не чат. Агент, который работает.",
    body: "Поставьте Nero рядом с обычным облачным AI-чатом: разница не в качестве ответа, а в том, что он умеет делать.",
    colNero: "Nero",
    colOther: "Обычный облачный AI-чат",
    rows: [
      ["Где работает", "Приложения, файлы и терминал на вашем компьютере", "Чаще всего текстовый ответ в браузере"],
      ["Выбор модели", "Локальная Ollama или Online API", "Обычно один провайдер в облаке"],
      ["Видимость действий", "Курсор, рамка цели, HUD плана", "Только итоговый ответ"],
      ["Контроль", "Подтверждения, стоп, checkpoint, защищённые секретные пути", "Зависит от сервиса"],
      ["Язык", "Интерфейс на казахском, русском и английском", "Зависит от сервиса"],
    ],
    note: "Сравнение по общей категории: возможности конкретных сервисов могут отличаться.",
  },
  intro: {
    eyebrow: "НЕ ПРОСТО ЧАТ",
    title: "Один интерфейс. Целая рабочая система.",
    body: "Nero не ограничивается ответами. Он видит экран, работает с файлами и показывает каждый свой шаг.",
  },
  features: [
    {
      key: "system",
      label: "SYSTEM AGENT",
      title: "Работает вместе с компьютером",
      body: "Открывает приложения, находит текст на экране, организует файлы и выполняет действия мышью и клавиатурой.",
      meta: "SEE → ACT → VERIFY",
    },
    {
      key: "project",
      label: "PROJECT AGENT",
      title: "Понимает код. Меняет точно.",
      body: "Читает файлы проекта, правит нужные строки, запускает команды и сохраняет checkpoint перед изменениями.",
      meta: "FILES · TERMINAL · UNDO",
    },
    {
      key: "cli",
      label: "NERO CLI",
      title: "Всегда готов в терминале",
      body: "Введите команду nero в VS Code или любом терминале и запустите агента в текущем проекте.",
      meta: "nero › fix the failing test",
    },
    {
      key: "models",
      label: "MODEL FREEDOM",
      title: "Локально или online",
      body: "Выберите локальную модель через Ollama или при необходимости подключите своего Online API провайдера.",
      meta: "LOCAL-FIRST",
    },
    {
      key: "connect",
      label: "CONNECTORS",
      title: "Связан с вашими инструментами",
      body: "Подключите GitHub, web, файлы, базы данных, Notion, Slack и custom MCP серверы к одному агенту.",
      meta: "MCP READY",
    },
    {
      key: "widget",
      label: "ASSISTANT",
      title: "Всегда рядом на рабочем столе",
      body: "Быстро открывайте Nero через floating widget, объясняйте выделенный текст и слушайте ответы вслух.",
      meta: "ALT + G",
    },
  ],
  workflow: {
    eyebrow: "КАК ЭТО РАБОТАЕТ",
    title: "Автономный. Но не бесконтрольный.",
    body: "Nero превращает цель в короткий план, выполняет работу наглядно и просит вашего решения в важный момент.",
    tabs: [
      {
        title: "Поставьте цель",
        short: "01 · Запрос",
        body: "Опишите нужный результат обычным языком. Запоминать технические команды не нужно.",
        prompt: "«Разбери счета в папке загрузок и собери месячную таблицу.»",
      },
      {
        title: "Увидьте план",
        short: "02 · План",
        body: "Nero делит задачу на шаги. В live HUD видно, какое действие выполняется сейчас.",
        prompt: "Найдено 4 файла · 3 шага · около 40 секунд",
      },
      {
        title: "Сохраните контроль",
        short: "03 · Доступ",
        body: "Рискованные действия — удаление, отправка, установка и команды terminal — ждут вашего разрешения.",
        prompt: "Действие приостановлено — ожидается ваше решение",
      },
    ],
  },
  showcase: {
    eyebrow: "В РАБОТЕ",
    title: "Реальная работа. Реальные экраны.",
    body: "Скриншоты приложения Nero, запущенного на Windows.",
    items: [
      ["Соберите проект в рабочем пространстве", "Nero изучает файлы, строит план, пишет код и показывает результат рядом с чатом."],
      ["Управляйте из терминала", "Пишите простыми словами. Nero читает файлы, проверяет систему и сообщает о каждом шаге."],
      ["Вызывайте из любого места", "Нажмите Alt+G, чтобы открыть быструю панель: спросить, сделать скриншот, выбрать область или открыть браузер."],
    ],
  },
  safety: {
    eyebrow: "SAFETY BY DESIGN",
    title: "Доверие начинается с видимых действий.",
    body: "Nero не скрывает работу. Он показывает процесс, защищает секретные области и позволяет мгновенно вернуть контроль.",
    items: [
      [
        "Разрешения по уровню риска",
        "Удаление, отправка, покупка и важные команды не выполняются автоматически.",
      ],
      [
        "Plan HUD и Stop",
        "Следите за шагами live. Остановите работу кнопкой Stop или клавишей Esc.",
      ],
      ["Защита секретных данных", "SSH-ключи, credential-файлы и поля паролей закрыты для агента."],
      [
        "Checkpoint и undo",
        "Перед изменением файлов создаётся контрольная точка, последний шаг можно отменить.",
      ],
      [
        "Дополнительная изоляция",
        "При необходимости запускайте команды агента в OS sandbox, без сети и за пределами проекта.",
      ],
      [
        "Local by default",
        "При работе через Ollama обработка остаётся на устройстве. Online-функции включаете вы.",
      ],
    ],
    cardLabel: "ЧУВСТВИТЕЛЬНОЕ ДЕЙСТВИЕ",
    cardTitle: "Разрешить изменить файлы?",
    cardBody: "Nero обновит 3 файла и запустит test-команду.",
  },
  useCases: {
    eyebrow: "ОДИН NERO. ТРИ РЕЖИМА РАБОТЫ.",
    title: "От ежедневных задач до сложного проекта.",
    cards: [
      [
        "Повседневная работа",
        "Резюме документов, организация файлов, объяснение информации на экране и работа с приложениями.",
      ],
      [
        "Workflow разработчика",
        "Исследование кода, точечные изменения файлов, запуск тестов и CLI внутри VS Code.",
      ],
      [
        "Исследования и связи",
        "При необходимости подключайте web search, GitHub, Notion, базы данных и другие MCP-инструменты.",
      ],
    ],
  },
  community: {
    eyebrow: "БЕСПЛАТНО",
    title: "Nero бесплатный. Учитесь на YouTube.",
    body: "Скачайте Nero бесплатно. Видео по установке и использованию на нашем YouTube-канале. Оставайтесь с сайтом и каналом.",
    cta: "Открыть YouTube-канал",
    cards: [
      ["Установка", "Пошаговая установка на Windows: с Ollama или Online API."],
      ["Как пользоваться", "Режимы Chat, Pro и Agent, подтверждения и быстрая панель Alt+G."],
      ["Новые версии", "Обновления и советы по мере развития Nero: следите за каналом."],
    ],
    note: "ИИ-модели и сторонние API устанавливаются отдельно и могут быть платными.",
  },
  setup: {
    eyebrow: "3 ШАГА",
    title: "Начать просто.",
    steps: [
      ["Скачайте Nero", "Загрузите Windows installer и завершите установку."],
      ["Подключите модель", "Установите Ollama и загрузите модель или добавьте свой Online API."],
      ["Выберите режим", "Откройте Chat, Pro или Agent и сформулируйте первую цель."],
    ],
    note: "AI-модели не входят в Nero. Сторонние API-сервисы могут оплачиваться отдельно.",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Чёткие ответы.",
    items: [
      [
        "Nero бесплатный?",
        "Да. Скачивать и использовать Nero можно бесплатно. ИИ-модели и сторонние API устанавливаются отдельно и могут иметь свою стоимость.",
      ],
      [
        "Где научиться устанавливать и использовать?",
        "На YouTube-канале Nero. Там есть видео по установке и использованию.",
      ],
      [
        "Работает ли Nero без интернета?",
        "Да. При установленных Ollama и локальной модели основная AI-обработка выполняется на компьютере. Online search и API используют интернет только после включения.",
      ],
      [
        "AI-модели входят в Nero?",
        "Нет. Веса моделей не входят в пакет. Установите Ollama и отдельно загрузите совместимую модель либо подключите своего Online API провайдера.",
      ],
      [
        "Для какой операционной системы создан Nero?",
        "Nero — Windows-first продукт. Основная загрузка — Windows installer.",
      ],
      [
        "Nero управляет компьютером без разрешения?",
        "Чувствительные действия требуют разрешения. Удаление, отправка, установка и terminal-команды показывают approval-экран. Агента можно остановить через Stop или Esc.",
      ],
      [
        "Какие языки поддерживаются?",
        "Интерфейс Nero и основной assistant workflow поддерживают казахский, русский и английский языки.",
      ],
      [
        "Можно использовать Nero в терминале?",
        "Да. После установки откройте новое окно terminal или VS Code и запустите команду nero.",
      ],
      [
        "Как хранятся API-ключи?",
        "Nero хранит секреты отдельно от настроек чата. Online API не обязателен, ключи добавляет сам пользователь.",
      ],
    ],
  },
  final: {
    eyebrow: "NERO DEMO 1.0.0",
    title: "Новый способ работать с компьютером.",
    body: "Локальный интеллект. Видимые действия. Контроль всегда у вас.",
    meta: "Windows installer · Demo 1.0.0",
  },
  footer: {
    statement: "Local-first AI system agent.",
    privacy: "Конфиденциальность",
    license: "Лицензия",
    rights:
      "Nero — proprietary software. Сторонние модели и API подчиняются собственным лицензиям.",
  },
  legal: {
    privacyTitle: "О конфиденциальности",
    privacyBody:
      "По умолчанию обработка через Ollama выполняется на устройстве пользователя. Online search и Online API используются только после включения. Секреты хранятся отдельно от настроек чата.",
    licenseTitle: "О лицензии",
    licenseBody:
      "Nero распространяется по proprietary-лицензии. AI-модели, Ollama и сторонние API не принадлежат Nero и регулируются собственными лицензиями. Полные условия приведены в EULA внутри installer.",
  },
};

const en: typeof kk = {
  ...kk,
  browser: {
    eyebrow: "NERO BROWSER",
    title: "A Windows browser built on Chromium.",
    body: "Nero Browser is a separate product from Nero AI. It runs on Chromium, the engine behind Chrome and Edge, so the websites you already use work as expected.",
    points: [
      ["Chromium engine", "The open-source engine behind Chrome and Edge. Modern websites load and behave the way you expect."],
      ["Made for Windows", "A Windows installer you download directly from this page."],
      ["Separate from Nero AI", "Its own product with its own installer. It is not part of Nero AI."],
    ],
    cta: "Download Nero Browser",
    note: "Windows · Chromium-based · downloaded separately from Nero AI",
  },
  ui: {
    language: "Language",
    carousel: "Screenshots and photos",
    prev: "Previous slide",
    next: "Next slide",
    pause: "Pause slides",
    play: "Play slides",
    colProduct: "Product",
    colResources: "Resources",
    colLegal: "Legal",
    install: "Installation",
  },
  nav: {
    product: "Product",
    capabilities: "Capabilities",
    browser: "Browser",
    safety: "Safety",
    youtube: "YouTube",
    faq: "FAQ",
  },
  actions: {
    download: "Download Nero Demo",
    seeHow: "See how it works",
    learnAccess: "Explore access",
    viewOptions: "View options",
    close: "Close",
    menu: "Open menu",
  },
  hero: {
    badge: "NERO 1.0.0 · DEMO VERSION",
    titleA: "State the goal.",
    titleB: "Nero gets it done.",
    body: "A local AI agent that understands your computer, builds a plan, and carries out the work right before your eyes.",
    note: "Windows-first · Local model or Online API · Models installed separately",
    signal: "SYSTEM SIGNAL",
  },
  demo: {
    live: "AGENT LIVE",
    goal: "Goal",
    goalText: "Inspect the project and fix the issue",
    plan: "Plan",
    steps: ["Read the project structure", "Find the root cause", "Verify the change"],
    running: "Running tests/login.test.ts",
    approval: "Nero wants to use the terminal",
    command: "pnpm test login",
    deny: "Deny",
    allow: "Allow",
  },
  proof: ["Local-first", "Visible actions", "Approval before risk", "ҚАЗ · РУС · ENG"],
  compare: {
    eyebrow: "COMPARE",
    title: "Not a chat. An agent that works.",
    body: "Put Nero next to a typical cloud AI chat. The difference is not answer quality, it is what it can actually do.",
    colNero: "Nero",
    colOther: "Typical cloud AI chat",
    rows: [
      ["Where it works", "Apps, files and terminal on your computer", "Usually a text reply in a browser"],
      ["Model choice", "Local Ollama or an online API", "Usually one cloud provider"],
      ["Visible actions", "Cursor, target frames, plan HUD", "Only the final answer"],
      ["Control", "Approvals, stop, checkpoints, protected secret paths", "Varies by service"],
      ["Language", "Kazakh, Russian and English interface", "Varies by service"],
    ],
    note: "Compared by general category: specific services may differ in what they offer.",
  },
  intro: {
    eyebrow: "MORE THAN CHAT",
    title: "One interface. An entire work system.",
    body: "Nero does more than answer. It sees the screen, works with files, and shows you every step along the way.",
  },
  features: [
    {
      key: "system",
      label: "SYSTEM AGENT",
      title: "Works with your computer",
      body: "Opens apps, finds text on screen, organizes files, and carries out mouse and keyboard actions.",
      meta: "SEE → ACT → VERIFY",
    },
    {
      key: "project",
      label: "PROJECT AGENT",
      title: "Understands code. Edits precisely.",
      body: "Reads project files, changes the right lines, runs commands, and saves a checkpoint before edits.",
      meta: "FILES · TERMINAL · UNDO",
    },
    {
      key: "cli",
      label: "NERO CLI",
      title: "Always ready in your terminal",
      body: "Type nero in VS Code or any terminal to start the agent inside your current project.",
      meta: "nero › fix the failing test",
    },
    {
      key: "models",
      label: "MODEL FREEDOM",
      title: "Local or online",
      body: "Choose a local model through Ollama, or connect your own Online API provider when you need it.",
      meta: "LOCAL-FIRST",
    },
    {
      key: "connect",
      label: "CONNECTORS",
      title: "Connected to your tools",
      body: "Bring GitHub, web, files, databases, Notion, Slack, and custom MCP servers into one agent.",
      meta: "MCP READY",
    },
    {
      key: "widget",
      label: "ASSISTANT",
      title: "Always close on your desktop",
      body: "Open Nero quickly from the floating widget, explain selected text, and optionally hear answers aloud.",
      meta: "ALT + G",
    },
  ],
  workflow: {
    eyebrow: "HOW IT WORKS",
    title: "Autonomous. Never out of sight.",
    body: "Nero turns a goal into a short plan, performs the work visibly, and asks for your decision when it matters.",
    tabs: [
      {
        title: "Set the goal",
        short: "01 · Ask",
        body: "Describe the outcome in ordinary language. There are no technical commands to memorize.",
        prompt: "“Organize the invoices in Downloads and create a monthly sheet.”",
      },
      {
        title: "See the plan",
        short: "02 · Plan",
        body: "Nero breaks work into steps. A live HUD shows exactly what is happening now.",
        prompt: "4 files found · 3 steps · about 40 seconds",
      },
      {
        title: "Stay in control",
        short: "03 · Approve",
        body: "Risky actions like deleting, sending, installing, or running terminal commands wait for your approval.",
        prompt: "Action paused — waiting for your decision",
      },
    ],
  },
  showcase: {
    eyebrow: "IN ACTION",
    title: "Real work. Real screens.",
    body: "Screenshots of the Nero app running on Windows.",
    items: [
      ["Build a project in the workspace", "Nero inspects your files, plans the steps, writes the code and shows it live next to the chat."],
      ["Work from the terminal", "Ask in plain words. Nero reads files, checks the system and reports every step as it goes."],
      ["Summon it from anywhere", "Press Alt+G to open the quick panel: ask, take a screenshot, select a region or browse."],
    ],
  },
  safety: {
    eyebrow: "SAFETY BY DESIGN",
    title: "Trust begins with seeing every step.",
    body: "Nero never hides the work. It shows what it is doing, protects sensitive areas, and lets you take back control instantly.",
    items: [
      [
        "Risk-aware approvals",
        "Delete, send, buy, and important command actions never happen silently.",
      ],
      [
        "Plan HUD and Stop",
        "Follow each live step. Stop the work immediately with the Stop button or Esc.",
      ],
      [
        "Protected secrets",
        "SSH keys, credential files, and password fields stay outside the agent’s reach.",
      ],
      [
        "Checkpoint and undo",
        "A checkpoint is saved before file changes, so you can restore the last step.",
      ],
      [
        "Optional isolation",
        "Run agent commands in an OS sandbox, without network access and within project boundaries.",
      ],
      [
        "Local by default",
        "With Ollama, processing stays on your device. You decide when online services are enabled.",
      ],
    ],
    cardLabel: "SENSITIVE ACTION",
    cardTitle: "Allow file changes?",
    cardBody: "Nero will update 3 files and run the test command.",
  },
  useCases: {
    eyebrow: "ONE NERO. THREE WAYS TO WORK.",
    title: "From daily tasks to complex projects.",
    cards: [
      [
        "Everyday work",
        "Summarize documents, organize files, explain what is on screen, and work across applications.",
      ],
      [
        "Developer workflow",
        "Explore code, edit exact files, run tests, and use the CLI directly inside VS Code.",
      ],
      [
        "Research and connections",
        "Connect web search, GitHub, Notion, databases, and other MCP tools when needed.",
      ],
    ],
  },
  community: {
    eyebrow: "FREE",
    title: "Nero is free. Learn it on YouTube.",
    body: "Download Nero at no cost. Installation and how-to videos live on our YouTube channel.",
    cta: "Open the YouTube channel",
    cards: [
      ["Installation", "Step-by-step setup on Windows, with Ollama or an online API."],
      ["How to use", "Chat, Pro and Agent modes, approvals and the Alt+G quick panel."],
      ["New releases", "Updates and tips as Nero grows. Follow the channel so you don’t miss them."],
    ],
    note: "AI models and third-party APIs are installed separately and may have their own costs.",
  },
  setup: {
    eyebrow: "3 STEPS",
    title: "Simple to start.",
    steps: [
      ["Download Nero", "Get the Windows installer and complete setup."],
      ["Connect a model", "Install Ollama and pull a model, or add your own Online API."],
      ["Choose a mode", "Open Chat, Pro, or Agent and enter your first goal."],
    ],
    note: "AI models are not bundled with Nero. Third-party API services may be billed separately.",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Straight answers.",
    items: [
      [
        "Is Nero free?",
        "Yes. Nero is free to download and use. AI models and third-party APIs are installed separately and may have their own costs.",
      ],
      [
        "Where can I learn to install and use it?",
        "On the Nero YouTube channel, which has installation and how-to videos.",
      ],
      [
        "Does Nero work without the internet?",
        "Yes. With Ollama and a local model installed, core AI processing runs on your computer. Online search and API features use the internet only when enabled.",
      ],
      [
        "Are AI models included with Nero?",
        "No. Model weights are not bundled. Install Ollama and pull a compatible model separately, or connect your own Online API provider.",
      ],
      [
        "Which operating system is Nero for?",
        "Nero is Windows-first. The primary download is a Windows installer.",
      ],
      [
        "Can Nero control my computer without permission?",
        "Sensitive actions require approval. Deleting, sending, installing, and terminal commands display an approval screen. You can stop the agent with Stop or Esc.",
      ],
      [
        "Which languages are supported?",
        "The Nero interface and core assistant workflow support Kazakh, Russian, and English.",
      ],
      [
        "Can developers use Nero in a terminal?",
        "Yes. After installation, open a new terminal or VS Code window and run the nero command.",
      ],
      [
        "How are API keys handled?",
        "Nero stores secrets separately from chat settings. Online APIs are optional, and users add their own keys.",
      ],
    ],
  },
  final: {
    eyebrow: "NERO DEMO 1.0.0",
    title: "A new way to work with your computer.",
    body: "Local intelligence. Visible actions. Control stays with you.",
    meta: "Windows installer · Demo 1.0.0",
  },
  footer: {
    statement: "Local-first AI system agent.",
    privacy: "Privacy",
    license: "License",
    rights:
      "Nero is proprietary software. Third-party models and APIs remain under their own licenses.",
  },
  legal: {
    privacyTitle: "About privacy",
    privacyBody:
      "By default, processing through Ollama happens on the user’s device. Online search and Online API are only used when enabled. Secrets are stored separately from chat settings.",
    licenseTitle: "About licensing",
    licenseBody:
      "Nero is distributed under a proprietary license. AI models, Ollama, and third-party APIs are not owned by Nero and remain under their own licenses. Full terms are provided in the installer EULA.",
  },
};

export const translations = { kk, ru, en };
