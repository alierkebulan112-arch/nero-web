import type { Dictionary } from "./en";

const az: Dictionary = {
  tagline: "Windows üçün süni intellekt agenti",
  ui: {
    language: "Dil",
    skip: "Məzmuna keç",
    menu: "Menyunu aç",
    close: "Bağla",
    pause: "Videonu dayandır",
    play: "Videonu oynat",
  },
  nav: {
    how: "Necə işləyir",
    safety: "Təhlükəsizlik",
    pricing: "Qiymət",
    about: "Haqqımızda",
    faq: "Suallar",
  },
  actions: {
    download: "Nero-nu yüklə",
    send: "Linki kompüterimə göndər",
    seeHow: "Necə işlədiyinə bax",
  },
  hero: {
    titleA: "Məqsədi deyin.",
    titleB: "Nero yerinə yetirir.",
    body: "Windows kompüteriniz üçün süni intellekt agenti. Fayllarla, proqramlarla və kodla işləyir, riskli addımdan əvvəl soruşur.",
    film: "Ssenari üzrə nümayiş, sürətləndirilib. Nəticə seçdiyiniz modeldən asılıdır.",
  },
  examples: {
    label: "Nə tapşırmaq olar",
    items: [
      ["Təqdimat hazırlatmaq", "Mövzunu deyin. Nero slaydları yazır və sizə hazır PowerPoint faylı verir."],
      ["Xətanı düzəltmək", "Nero səhv sətri tapır, dəyişikliyi göstərir və yoxlamanı işə salır."],
      ["Ekrandakını izah etmək", "Mətni seçib Alt+G basın. Nero onu elə oradaca izah edir, tərcümə edir və ya qısaldır."],
    ],
  },
  how: {
    label: "Necə işləyir",
    title: "Siz istəyirsiniz, Nero işləyir, qərar sizindir",
    items: [
      ["Nə lazım olduğunu deyin", "Həmkarınıza deyəcəyiniz kimi yazın. Əzbərlənməli əmr yoxdur."],
      ["Əvvəlcə plana baxın", "Nero işi addımlara bölür və hazırda hansını icra etdiyini göstərir."],
      ["Riskli yerini siz təsdiqləyin", "Silmə, göndərmə, quraşdırma və terminal əmrləri icazənizi gözləyir. Stop və ya Esc işi dərhal dayandırır."],
      ["Yoxlayın və ya geri qaytarın", "Nero faylları dəyişməzdən əvvəl bərpa nöqtəsi saxlayır, sonra nəticəni yoxlayır. Bir addımla hər şeyi geri qaytarmaq olur."],
    ],
  },
  code: {
    title: "Fayllar, kod və agent bir pəncərədə",
    body: "Nero Code layihənizi açır, oxuyur, lazımi sətirləri dəyişir və əmrləri işə salır. Qurduğunuz səhifə söhbətin lap yanında durur.",
    points: [
      ["Fayl siyahısı", "Bütün layihə göz önündə, istənilən fayl bir kliklə açılır."],
      ["Redaktor", "Agentin dəyişdiyi hər sətir işarələnir."],
      ["Terminal", "Nero əmri işə salmazdan əvvəl soruşur."],
      ["Nəticə", "Hazır səhifəni elə həmin pəncərədə görürsünüz."],
    ],
    cli: ["İstənilən terminalda da", "VS Code-da və ya istənilən terminalda nero yazın, agent olduğunuz qovluqda işə düşür."],
    connect: ["İstifadə etdiyiniz xidmətlərlə", "GitHub, Notion, Slack, verilənlər bazaları və öz MCP serverlərinizi qoşun."],
  },
  browser: {
    title: "Chromium əsaslı Windows brauzeri",
    body: "Nero Browser Chrome və Edge ilə eyni mühərrikdə işləyir, ona görə tanış saytlar həmişəki kimi açılır. Bu, ayrıca proqramdır və Nero AI ilə birlikdə quraşdırılır.",
  },
  safety: {
    title: "Məlumatlarınız hara gedir",
    items: [
      ["Lokal model", "Ollama ilə hər şey öz kompüterinizdə emal olunur."],
      ["Onlayn model", "Sorğunuz yalnız seçdiyiniz provayderə gedir, o da açar əlavə etdikdən sonra."],
      ["Parollar və açarlar", "SSH açarları, giriş məlumatları olan fayllar və parol xanaları agent üçün bağlıdır."],
      ["Təcrid", "İstəsəniz, əmrlər təcrid olunmuş mühitdə icra olunur: internetsiz və yalnız layihə qovluğunun içində."],
    ],
  },
  setup: {
    title: "Üç addımda başlayın",
    steps: [
      ["Yükləyib quraşdırın", "Nero və Nero Browser bir Windows quraşdırıcısında gəlir."],
      ["Modeli qoşun", "Ollama-nı quraşdırıb model yükləyin və ya öz API açarınızı yerləşdirin."],
      ["Tapşırıq verin", "Chat və ya Agent-i açıb nə lazım olduğunu yazın."],
    ],
    note: "AI modelləri quraşdırıcıya daxil deyil. Onlayn provayderlər öz modelləri üçün ödəniş ala bilər.",
    youtube: "Nero-nun işinə YouTube-da baxın",
  },
  pricing: {
    title: "Pulsuz başlayın",
    soonBody: "Nero hazırda pulsuzdur. Pro planı tezliklə açılır.",
    freePoints: ["Söhbət, agent və vidcet", "Lokal model və ya öz API açarınız", "Nero Browser birlikdə quraşdırılır"],
    proPoints: ["Free-dəki hər şey", "Nero Code: redaktor (IDE) və terminal", "Nero-nun inkişafına dəstək olursunuz"],
    per: "ayda",
    soon: "Tezliklə",
    soonNote: "Pro üçün ödəniş hələ açılmayıb. Açılanda Kaspi ilə ödəyəcəksiniz; pul öz-özünə çıxılmır.",
    soonAnswer:
      "Bəli, Nero-nu yükləmək və istifadə etmək hazırda pulsuzdur. Ayda {price} olan Pro planı tezliklə açılacaq. AI modellərinin və üçüncü tərəf API-lərin öz qiyməti ola bilər.",
  },
  about: {
    title: "Kompüterdəki işi görən agent qururuq",
    body: "Nero yalnız cavab vermir: fayllarla, terminalla və proqramlarla işləyir, riskli addımdan əvvəl icazə istəyir. İnterfeysi qazax, rus və ingilis dillərindədir.",
    cards: [
      ["Məqsəd", "Hər kəsin öz dilində tapşırıq verib hazır nəticə ala bildiyi köməkçi."],
      ["Biznes modeli", "Yükləmə və əsas imkanlar pulsuzdur. Pro planı ayda {price}-dir."],
      ["Bu gün", "Windows üçün Nero 1.0.0 demo versiyasını bu saytdan yükləmək olar."],
      ["Növbəti", "Daxil olan kimi açarsız işləyən model, ofis sənədləri və veb versiya."],
    ],
    team: "Komanda",
    founder: "Təsisçi",
    contact: "Əlaqə",
  },
  faq: {
    title: "Suallar və cavablar",
    free: "Nero pulsuzdur?",
    terminal: ["Terminalda istifadə etmək olar?", "Bəli. Quraşdırdıqdan sonra yeni terminal və ya VS Code pəncərəsi açıb nero yazın."],
    items: [
      ["İnternetsiz işləyir?", "Bəli, Ollama-dakı lokal modellə. İnternetdə axtarış və onlayn modellər üçün bağlantı lazımdır."],
      ["AI modelləri daxildir?", "Xeyr. Ollama-nı quraşdırıb model yükləyin və ya öz açarınızla onlayn provayder qoşun."],
      ["Hansı Windows lazımdır?", "64 bitlik Windows 10 və ya 11. Mac və Linux versiyası hələ yoxdur."],
      [
        "Quraşdıranda Windows niyə xəbərdarlıq göstərir?",
        "Quraşdırıcının hələ rəqəmsal imzası yoxdur, ona görə Windows onu tanımır. Onu yalnız bu saytdan və ya GitHub səhifəmizdən yükləyin və SHA-256 kodunu orada dərc olunmuş kodla müqayisə edin.",
      ],
      [
        "Nero mənim icazəm olmadan hərəkət edə bilər?",
        "Standart olaraq silməzdən, göndərməzdən, quraşdırmazdan və terminal əmrlərindən əvvəl soruşur. Auto-approve adlı keçid düyməsi də var, onu yalnız siz aça bilərsiniz.",
      ],
      ["Hansı dillər var?", "Bu sayt 27 dildədir. Nero 1.0.0-ın interfeysi qazax, rus və ingilis dillərindədir."],
      ["API açarlarım harada saxlanılır?", "Kompüterinizdə, söhbət ayarlarından ayrı."],
    ],
  },
  final: "Nero-ya ilk tapşırığı verin",
  footer: {
    follow: "Bizi izləyin",
    privacy: "Məxfilik",
  },
  privacy: {
    app: "Nero-da: lokal modellə hər şey kompüterinizdə emal olunur. İnternetdə axtarış və onlayn modellər yalnız siz açdıqdan sonra işləyir. API açarları söhbət ayarlarından ayrı saxlanılır.",
    site: "Bu saytda: nə analitika, nə də reklam var. Seçdiyiniz dil brauzerinizdə saxlanılır, şriftlər Google Fonts-dan yüklənir.",
  },
  alt: {
    film: "Qısa film: Nero gül mağazasının saytını qurur, slaydlar hazırlayır, xətanı düzəldir və ekran şəkli çəkir",
    slides: "Nero-nun gül mağazasının biznes planı üçün hazırladığı slaydlar",
    fix: "Nero-da kod düzəlişi: bir sətir silinib, biri əlavə olunub, yoxlama keçib",
    explain: "Nero paneli rüblük hesabatdan seçilmiş sətri izah edir",
    goal: "Nero-ya yazılmış tapşırıq: gül mağazam üçün sayt düzəlt",
    plan: "Nero-nun sayt üçün dörd addımlıq planı",
    approval: "Nero kompüteri idarə etmək üçün icazə istəyir, Approve və Reject düymələri var",
    checks: "Nero-da dəyişdirilmiş fayl və uğurlu yoxlama",
    window: "Nero Code pəncərəsi: söhbət, qurulmuş kafe saytı və fayl siyahısı",
    cli: "Terminaldakı Nero xahişlə noutbukun səsini söndürür",
    browser: "Nero Browser-də yeni vərəq",
  },
};

export default az;
