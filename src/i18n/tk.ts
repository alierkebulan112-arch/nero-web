import type { Dictionary } from "./en";

const tk: Dictionary = {
  tagline: "Windows üçin AI agent",
  ui: {
    language: "Dil",
    skip: "Mazmuna geç",
    menu: "Menýuny aç",
    close: "Ýap",
    pause: "Wideony sakla",
    play: "Wideony oýnat",
  },
  nav: {
    how: "Nähili işleýär",
    safety: "Howpsuzlyk",
    pricing: "Baha",
    about: "Biz barada",
    faq: "Soraglar",
  },
  actions: {
    download: "Nero-ny ýükle",
    send: "Salgyny kompýuterime iber",
    seeHow: "Nähili işleýşini gör",
  },
  hero: {
    titleA: "Maksady aýdyň.",
    titleB: "Nero ony ýerine ýetirer.",
    body: "Windows kompýuteriňiz üçin AI agent. Faýllar, programmalar we kod bilen işleýär, howply hereketden öň sizden soraýar.",
    film: "Öňünden taýýarlanan görkeziliş, tizleşdirilen. Netije siziň saýlan AI modeliňize bagly.",
  },
  examples: {
    label: "Näme tabşyryp bolýar",
    items: [
      ["Prezentasiýa taýýarlatmak", "Temasyny aýdyň. Nero slaýdlary ýazyp, taýýar PowerPoint faýlyny berýär."],
      ["Ýalňyşy düzetmek", "Nero nädogry setiri tapýar, üýtgeşmäni görkezýär we barlagy işledýär."],
      ["Ekrandakyny düşündirmek", "Teksti saýlap, Alt+G basyň. Nero ony şol ýerde düşündirýär, terjime edýär ýa-da gysgaldýar."],
    ],
  },
  how: {
    label: "Nähili işleýär",
    title: "Siz soraýarsyňyz, Nero işleýär, karar siziňki",
    items: [
      ["Näme gerekdigini aýdyň", "Kärdeşiňize aýdyşyňyz ýaly ýazyň. Ýat tutmaly buýruk ýok."],
      ["Ilki meýilnamany görüň", "Nero işi ädimlere bölýär we häzir haýsysynyň edilýändigini görkezýär."],
      ["Howply ýerini özüňiz tassyklaň", "Pozmak, ibermek, gurnamak we terminal buýruklary siziň rugsadyňyza garaşýar. Stop ýa-da Esc işi derrew duruzýar."],
      ["Barlaň ýa-da yzyna gaýtaryň", "Nero faýllary üýtgetmezden öň dikeldiş nokadyny ýatda saklaýar, soňra netijäni barlaýar. Bir ädim bilen hemme zady yzyna gaýtaryp bolýar."],
    ],
  },
  code: {
    title: "Faýllar, kod we agent bir penjirede",
    body: "Nero Code taslamaňyzy açýar, okaýar, gerekli setirleri üýtgedýär we buýruklary işledýär. Ýasaýan sahypaňyz çatyň gapdalynda durýar.",
    points: [
      ["Faýllaryň sanawy", "Bütin taslama göz öňüňizde, islendik faýl bir basyşda açylýar."],
      ["Redaktor", "Agentiň üýtgeden her setiri bellenilýär."],
      ["Terminal", "Nero buýrugy işletmezden öň soraýar."],
      ["Netije", "Taýýar sahypany şol penjirede görýärsiňiz."],
    ],
    cli: ["Islendik terminalda hem", "VS Code-da ýa-da islendik terminalda nero diýip ýazyň, agent duran bukjaňyzda işläp başlaýar."],
    connect: ["Ulanýan hyzmatlaryňyz bilen", "GitHub, Notion, Slack, maglumat binýatlary we öz MCP serwerleriňizi birikdiriň."],
  },
  browser: {
    title: "Chromium esasly Windows brauzeri",
    body: "Nero Browser Chrome we Edge bilen şol bir hereketlendirijide işleýär, şonuň üçin tanyş saýtlaryňyz öňküsi ýaly açylýar. Bu aýratyn programma, ol Nero AI bilen bilelikde gurnalýar.",
  },
  safety: {
    title: "Maglumatlaryňyz nirä gidýär",
    items: [
      ["Ýerli model", "Ollama bilen hemme zat öz kompýuteriňizde işlenýär."],
      ["Onlaýn model", "Soragyňyz diňe özüňiziň saýlan üpjün edijiňize gidýär, ol hem açar goşanyňyzdan soň."],
      ["Parollar we açarlar", "SSH açarlary, giriş maglumatly faýllar we parol meýdançalary agente ýapyk."],
      ["Üzňe gurşaw", "Isleseňiz, buýruklar üzňe gurşawda ýerine ýetirilýär: internetsiz we diňe taslamanyň bukjasynyň içinde."],
    ],
  },
  setup: {
    title: "Üç ädimde başlaň",
    steps: [
      ["Ýükläp, gurnaň", "Nero we Nero Browser bir Windows gurnaýjysynda gelýär."],
      ["Modeli birikdiriň", "Ollama-ny gurnap, model ýükläň ýa-da öz API açaryňyzy goýuň."],
      ["Iş tabşyryň", "Chat ýa-da Agent-i açyp, näme gerekdigini ýazyň."],
    ],
    note: "AI modeller gurnaýja girmeýär. Onlaýn üpjün edijiler öz modelleri üçin töleg alyp biler.",
    youtube: "Nero-nyň işini YouTube-da görüň",
  },
  pricing: {
    title: "Mugt başlaň",
    soonBody: "Nero häzir mugt. Pro meýilnamasy ýakynda açylýar.",
    freePoints: ["Çat, agent we widjet", "Ýerli model ýa-da öz API açaryňyz", "Nero Browser bilelikde gurnalýar"],
    proPoints: ["Free-däki hemme zat", "Nero Code: redaktor (IDE) we terminal", "Nero-nyň ösüşini goldaýarsyňyz"],
    per: "aýda",
    soon: "Ýakynda",
    soonNote: "Pro tölegi entek açylmady. Açylanda Kaspi arkaly tölenýär; pul öz-özünden alynmaýar.",
    soonAnswer:
      "Hawa, Nero-ny ýüklemek we ulanmak häzir mugt. Aýda {price} bolan Pro meýilnamasy ýakynda açylýar. AI modelleriň we üçünji tarap API hyzmatlarynyň öz bahasy bolup biler.",
  },
  about: {
    title: "Kompýuterdäki işi edýän agent döredýäris",
    body: "Nero diňe jogap bermeýär: faýllar, terminal we programmalar bilen işleýär, howply hereketden öň rugsat soraýar. Interfeýsi gazak, rus we iňlis dillerinde.",
    cards: [
      ["Maksat", "Her kim öz dilinde iş tabşyryp, taýýar netije alyp bilýän kömekçi."],
      ["Biznes modeli", "Ýüklemek we esasy mümkinçilikler mugt. Pro meýilnamasy aýda {price}."],
      ["Häzir", "Windows üçin Nero 1.0.0 demo wersiýasyny şu saýtdan ýükläp bolýar."],
      ["Indiki", "Girilenden soň derrew açarsyz işleýän model, ofis resminamalary we web wersiýasy."],
    ],
    team: "Topar",
    founder: "Esaslandyryjy",
    contact: "Habarlaşmak",
  },
  faq: {
    title: "Soraglar we jogaplar",
    free: "Nero mugtmy?",
    terminal: ["Terminalda ulanyp bolýarmy?", "Hawa. Gurnanyňyzdan soň täze terminal ýa-da VS Code penjiresini açyp, nero diýip ýazyň."],
    items: [
      ["Internetsiz işleýärmi?", "Hawa, Ollama-daky ýerli model bilen. Internetden gözlemek we onlaýn modeller üçin birikme gerek."],
      ["AI modeller içindemi?", "Ýok. Ollama-ny gurnap, model ýükläň ýa-da öz açaryňyz bilen onlaýn üpjün edijini birikdiriň."],
      ["Haýsy Windows gerek?", "64 bitli Windows 10 ýa-da 11. Mac we Linux üçin wersiýa entek ýok."],
      [
        "Gurnanda Windows näme üçin duýduryş berýär?",
        "Gurnaýjynyň entek sanly goly ýok, şonuň üçin Windows ony tanamaýar. Ony diňe şu saýtdan ýa-da GitHub sahypamyzdan ýükläň we SHA-256 koduny şol ýerde çap edilen kod bilen deňeşdiriň.",
      ],
      [
        "Nero meniň rugsadymsyz hereket edip bilýärmi?",
        "Başlangyç sazlamada ol pozmakdan, ibermekden, gurnamakdan we terminal buýruklaryndan öň soraýar. Auto-approve diýen düwme hem bar, ony diňe özüňiz açyp bilersiňiz.",
      ],
      ["Haýsy diller bar?", "Bu saýt 27 dilde. Nero 1.0.0 interfeýsi gazak, rus we iňlis dillerinde."],
      ["API açarlarym nirede saklanýar?", "Kompýuteriňizde, çat sazlamalaryndan aýratynlykda."],
    ],
  },
  final: "Nero bilen ilkinji işiňizi başlaň",
  footer: {
    follow: "Bizi yzarlaň",
    privacy: "Gizlinlik",
  },
  privacy: {
    app: "Nero-da: ýerli model bilen hemme zat kompýuteriňizde işlenýär. Internetden gözlemek we onlaýn modeller diňe siz açanyňyzdan soň işleýär. API açarlary çat sazlamalaryndan aýratyn saklanýar.",
    site: "Bu saýtda: seljeriş ulgamy hem, mahabat hem ýok. Saýlan diliňiz brauzeriňizde saklanýar, şriftler Google Fonts-dan ýüklenýär.",
  },
  alt: {
    film: "Gysga film: Nero gül dükanynyň saýtyny ýasaýar, slaýdlary taýýarlaýar, ýalňyşy düzedýär we ekran suratyny alýar",
    slides: "Nero-nyň taýýarlan gül dükanynyň biznes meýilnamasynyň slaýdlary",
    fix: "Nero-da kod düzedişi: bir setir aýryldy, bir setir goşuldy, barlag geçdi",
    explain: "Nero paneli çärýek hasabatyndan saýlanan setiri düşündirýär",
    goal: "Nero üçin ýazylan iş: gül dükanym üçin saýt ýasa",
    plan: "Nero-nyň saýt üçin dört ädimli meýilnamasy",
    approval: "Nero kompýuteri dolandyrmaga rugsat soraýar, Approve we Reject düwmeleri bar",
    checks: "Nero-da üýtgedilen faýl we üstünlikli geçen barlag",
    window: "Nero Code penjiresi: çat, ýasalan kofe dükanynyň saýty we faýllaryň sanawy",
    cli: "Terminaldaky Nero haýyş boýunça noutbugyň sesini öçürýär",
    browser: "Nero Browser-däki täze sahypa",
  },
};

export default tk;
