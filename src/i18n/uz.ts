import type { Dictionary } from "./en";

const uz: Dictionary = {
  tagline: "Windows uchun AI agent",
  ui: {
    language: "Til",
    skip: "Asosiy qismga oʻtish",
    menu: "Menyuni ochish",
    close: "Yopish",
    pause: "Videoni toʻxtatib turish",
    play: "Videoni ijro etish",
  },
  nav: {
    how: "Qanday ishlaydi",
    safety: "Xavfsizlik",
    pricing: "Narx",
    about: "Biz haqimizda",
    faq: "Savollar",
  },
  actions: {
    download: "Neroʼni yuklab olish",
    send: "Havolani kompyuterimga yuborish",
    seeHow: "Qanday ishlashini koʻrish",
  },
  hero: {
    titleA: "Maqsadni ayting.",
    titleB: "Nero bajaradi.",
    body: "Windows kompyuteringiz uchun AI agent. Fayllar, ilovalar va kod bilan ishlaydi, xavfli amaldan oldin sizdan soʻraydi.",
    film: "Ssenariy asosidagi namoyish, tezlashtirilgan. Natija siz tanlagan AI modelga bogʻliq.",
  },
  examples: {
    label: "Nima topshirish mumkin",
    items: [
      ["Taqdimot tayyorlash", "Mavzuni ayting. Nero slaydlarni yozib, tayyor PowerPoint faylini beradi."],
      ["Xatoni tuzatish", "Nero notoʻgʻri qatorni topadi, oʻzgarishni koʻrsatadi va tekshiruvni ishga tushiradi."],
      ["Ekrandagini tushuntirish", "Matnni belgilab, Alt+G bosing. Nero uni shu yerning oʻzida tushuntiradi, tarjima qiladi yoki qisqartiradi."],
    ],
  },
  how: {
    label: "Qanday ishlaydi",
    title: "Siz soʻraysiz, Nero bajaradi, qaror sizniki",
    items: [
      ["Nima kerakligini ayting", "Hamkasbingizga aytgandek yozing. Yod olinadigan buyruqlar yoʻq."],
      ["Avval rejani koʻring", "Nero vazifani qadamlarga boʻladi va hozir qaysi birini bajarayotganini koʻrsatadi."],
      ["Xavfli joyini oʻzingiz tasdiqlang", "Oʻchirish, yuborish, oʻrnatish va terminal buyruqlari ruxsatingizni kutadi. Stop yoki Esc ishni darhol toʻxtatadi."],
      ["Tekshiring yoki qaytaring", "Nero fayllarni oʻzgartirishdan oldin tiklash nuqtasini saqlaydi, keyin natijani tekshiradi. Bir qadamda hammasini qaytarish mumkin."],
    ],
  },
  code: {
    title: "Fayllar, kod va agent bitta oynada",
    body: "Nero Code loyihangizni ochadi, oʻqiydi, kerakli qatorlarni oʻzgartiradi va buyruqlarni ishga tushiradi. Yaratayotgan sahifangiz chatning yonida turadi.",
    points: [
      ["Fayllar roʻyxati", "Butun loyiha koʻz oldingizda, istalgan fayl bir bosishda ochiladi."],
      ["Muharrir", "Agent oʻzgartirgan har bir qator belgilanadi."],
      ["Terminal", "Nero buyruqni ishga tushirishdan oldin soʻraydi."],
      ["Natija", "Tayyor sahifani shu oynaning oʻzida koʻrasiz."],
    ],
    cli: ["Istalgan terminalda ham", "VS Code yoki istalgan terminalda nero deb yozing, agent siz turgan papkada ishga tushadi."],
    connect: ["Siz ishlatadigan xizmatlar bilan", "GitHub, Notion, Slack, maʼlumotlar bazalari va oʻz MCP serverlaringizni ulang."],
  },
  browser: {
    title: "Chromium asosidagi Windows brauzeri",
    body: "Nero Browser Chrome va Edge ishlatadigan dvigatelda ishlaydi, shuning uchun odatdagi saytlar avvalgidek ochiladi. Bu alohida ilova, u Nero AI bilan birga oʻrnatiladi.",
  },
  safety: {
    title: "Maʼlumotlaringiz qayerga boradi",
    items: [
      ["Mahalliy model", "Ollama bilan hamma narsa oʻz kompyuteringizda qayta ishlanadi."],
      ["Onlayn model", "Soʻrovingiz faqat oʻzingiz tanlagan provayderga boradi, u ham kalit qoʻshganingizdan keyin."],
      ["Parollar va kalitlar", "SSH kalitlari, kirish maʼlumotlari saqlangan fayllar va parol maydonlari agent uchun yopiq."],
      ["Ajratilgan muhit", "Xohlasangiz, buyruqlar ajratilgan muhitda bajariladi: internetsiz va faqat loyiha papkasi ichida."],
    ],
  },
  setup: {
    title: "Uch qadamda boshlang",
    steps: [
      ["Yuklab olib, oʻrnating", "Nero va Nero Browser bitta Windows oʻrnatuvchisida keladi."],
      ["Modelni ulang", "Ollamaʼni oʻrnatib, model yuklab oling yoki oʻz API kalitingizni qoʻying."],
      ["Vazifa bering", "Chat yoki Agentʼni ochib, nima kerakligini yozing."],
    ],
    note: "AI modellar oʻrnatuvchiga kirmaydi. Onlayn provayderlar oʻz modellari uchun haq olishi mumkin.",
    youtube: "Neroʼning ishini YouTubeʼda koʻrish",
  },
  pricing: {
    title: "Bepul boshlang",
    soonBody: "Nero hozir bepul. Pro tarifi tez orada ochiladi.",
    freePoints: ["Chat, agent va vidjet", "Mahalliy model yoki oʻz API kalitingiz", "Nero Browser birga oʻrnatiladi"],
    proPoints: ["Freeʼdagi hamma narsa", "Nero Code: muharrir (IDE) va terminal", "Neroʼning rivojlanishini qoʻllab-quvvatlaysiz"],
    per: "oyiga",
    soon: "Tez orada",
    soonNote: "Pro uchun toʻlov hali ochilmagan. Ochilganda Kaspi orqali toʻlanadi; pul oʻz-oʻzidan yechilmaydi.",
    soonAnswer:
      "Ha, Neroʼni yuklab olish va ishlatish hozir bepul. Oyiga {price} turadigan Pro tarifi tez orada ochiladi. AI modellar va uchinchi tomon API xizmatlarining oʻz narxi boʻlishi mumkin.",
  },
  about: {
    title: "Kompyuterdagi ishni bajaradigan agent yaratyapmiz",
    body: "Nero faqat javob bermaydi: u fayllar, terminal va ilovalar bilan ishlaydi, xavfli amaldan oldin ruxsat soʻraydi. Interfeysi qozoq, rus va ingliz tillarida.",
    cards: [
      ["Maqsad", "Har kim oʻz tilida vazifa berib, tayyor natija oladigan yordamchi."],
      ["Biznes model", "Yuklab olish va asosiy imkoniyatlar bepul. Pro tarifi oyiga {price}."],
      ["Hozir", "Windows uchun Nero 1.0.0 demo versiyasini shu saytdan yuklab olish mumkin."],
      ["Keyingisi", "Kirishingiz bilan kalitsiz ishlaydigan model, ofis hujjatlari va veb-versiya."],
    ],
    team: "Jamoa",
    founder: "Asoschi",
    contact: "Aloqa",
  },
  faq: {
    title: "Savollar va javoblar",
    free: "Nero bepulmi?",
    terminal: ["Terminalda ishlatsa boʻladimi?", "Ha. Oʻrnatgandan keyin yangi terminal yoki VS Code oynasini ochib, nero deb yozing."],
    items: [
      ["Internetsiz ishlaydimi?", "Ha, Ollamaʼdagi mahalliy model bilan. Internetdan qidirish va onlayn modellar uchun aloqa kerak."],
      ["AI modellar ichiga kiradimi?", "Yoʻq. Ollamaʼni oʻrnatib, model yuklab oling yoki oʻz kalitingiz bilan onlayn provayderni ulang."],
      ["Qanday Windows kerak?", "64 bitli Windows 10 yoki 11. Mac va Linux uchun versiya hozircha yoʻq."],
      [
        "Oʻrnatayotganda Windows nega ogohlantiradi?",
        "Oʻrnatuvchida hali raqamli imzo yoʻq, shuning uchun Windows uni tanimaydi. Uni faqat shu saytdan yoki GitHub sahifamizdan yuklab oling va SHA-256 kodini oʻsha yerda eʼlon qilingan kod bilan solishtiring.",
      ],
      [
        "Nero mening ruxsatimsiz harakat qila oladimi?",
        "Standart holatda u oʻchirish, yuborish, oʻrnatish va terminal buyruqlaridan oldin soʻraydi. Auto-approve degan tugma ham bor, uni faqat oʻzingiz yoqa olasiz.",
      ],
      ["Qanday tillar bor?", "Bu sayt 27 tilda. Nero 1.0.0 interfeysi qozoq, rus va ingliz tillarida."],
      ["API kalitlarim qayerda saqlanadi?", "Kompyuteringizda, chat sozlamalaridan alohida."],
    ],
  },
  final: "Neroʼga birinchi vazifani bering",
  footer: {
    follow: "Bizni kuzatib boring",
    privacy: "Maxfiylik",
  },
  privacy: {
    app: "Neroʼda: mahalliy model bilan hamma narsa kompyuteringizda qayta ishlanadi. Internetdan qidirish va onlayn modellar faqat oʻzingiz yoqqaningizdan keyin ishlaydi. API kalitlari chat sozlamalaridan alohida saqlanadi.",
    site: "Bu saytda: tahlil tizimlari ham, reklama ham yoʻq. Tanlagan tilingiz brauzeringizda saqlanadi, shriftlar Google Fontsʼdan yuklanadi.",
  },
  alt: {
    film: "Qisqa film: Nero gul doʻkoni uchun sayt yaratadi, slaydlar tayyorlaydi, xatoni tuzatadi va skrinshot oladi",
    slides: "Nero tayyorlagan gul doʻkonining biznes-reja slaydlari",
    fix: "Neroʼda kodni tuzatish: bitta qator olib tashlandi, bittasi qoʻshildi, tekshiruv oʻtdi",
    explain: "Nero paneli choraklik hisobotdan belgilangan qatorni tushuntirmoqda",
    goal: "Neroʼga yozilgan vazifa: gul doʻkonim uchun sayt yarat",
    plan: "Neroʼning sayt uchun toʻrt qadamli rejasi",
    approval: "Nero kompyuterni boshqarish uchun ruxsat soʻramoqda, Approve va Reject tugmalari bor",
    checks: "Neroʼda oʻzgartirilgan fayl va muvaffaqiyatli oʻtgan tekshiruv",
    window: "Nero Code oynasi: chat, yaratilgan qahvaxona sayti va fayllar roʻyxati",
    cli: "Terminaldagi Nero iltimosga koʻra noutbuk ovozini oʻchiradi",
    browser: "Nero Browserʼdagi yangi varaq",
  },
};

export default uz;
