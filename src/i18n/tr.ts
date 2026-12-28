import type { Dictionary } from "./en";

const tr: Dictionary = {
  tagline: "Windows için yapay zekâ ajanı",
  ui: {
    language: "Dil",
    skip: "İçeriğe geç",
    menu: "Menüyü aç",
    close: "Kapat",
    pause: "Videoyu duraklat",
    play: "Videoyu oynat",
  },
  nav: {
    how: "Nasıl çalışır",
    safety: "Güvenlik",
    pricing: "Fiyat",
    about: "Hakkımızda",
    faq: "Sorular",
  },
  actions: {
    download: "Nero’yu indir",
    send: "Bağlantıyı bilgisayarıma gönder",
    seeHow: "Nasıl çalıştığını gör",
  },
  hero: {
    titleA: "Hedefi söyleyin.",
    titleB: "Nero halletsin.",
    body: "Windows bilgisayarınız için yapay zekâ ajanı. Dosyalarınızla, uygulamalarınızla ve kodunuzla çalışır, riskli bir işlemden önce sorar.",
    film: "Senaryolu tanıtım, hızlandırılmış. Sonuç, seçtiğiniz yapay zekâ modeline bağlıdır.",
  },
  examples: {
    label: "Neler isteyebilirsiniz",
    items: [
      ["Sunum hazırlat", "Konuyu söyleyin. Nero slaytları yazar ve size gerçek bir PowerPoint dosyası verir."],
      ["Hata düzelttir", "Nero yanlış satırı bulur, değişikliği gösterir ve testleri çalıştırır."],
      ["Ekrandakini açıklat", "Bir metin seçip Alt+G’ye basın. Nero onu hemen orada açıklar, çevirir veya kısaltır."],
    ],
  },
  how: {
    label: "Nasıl çalışır",
    title: "Siz istersiniz, Nero yapar, karar sizindir",
    items: [
      ["Ne istediğinizi söyleyin", "Bir iş arkadaşınıza söyler gibi yazın. Ezberlenecek komut yok."],
      ["Önce planı görün", "Nero işi adımlara böler ve hangisinde olduğunu gösterir."],
      ["Riskli kısmı siz onaylayın", "Silme, gönderme, kurma ve terminal komutları onayınızı bekler. Stop veya Esc işi hemen durdurur."],
      ["Kontrol edin ya da geri alın", "Nero dosyaları değiştirmeden önce bir geri dönüş noktası kaydeder, sonra kontrol eder. Tek adımda geri dönersiniz."],
    ],
  },
  code: {
    title: "Dosyalar, kod ve ajan tek pencerede",
    body: "Nero Code projenizi açar, okur, gereken satırları değiştirir ve komutları çalıştırır. Yaptığınız sayfa sohbetin hemen yanında durur.",
    points: [
      ["Dosya listesi", "Projenin tamamı önünüzde, her dosya bir tık uzakta."],
      ["Düzenleyici", "Ajanın değiştirdiği her satır işaretlenir."],
      ["Terminal", "Nero bir komutu çalıştırmadan önce sorar."],
      ["Sonuç", "Biten sayfayı aynı pencerede görürsünüz."],
    ],
    cli: ["Her terminalde de", "VS Code’da ya da herhangi bir terminalde nero yazın, ajan bulunduğunuz klasörde başlar."],
    connect: ["Kullandığınız hizmetlerle", "GitHub, Notion, Slack, veritabanları ve kendi MCP sunucularınızı bağlayın."],
  },
  browser: {
    title: "Chromium tabanlı bir Windows tarayıcısı",
    body: "Nero Browser, Chrome ve Edge ile aynı motoru kullanır, bu yüzden bildiğiniz siteler her zamanki gibi açılır. Ayrı bir uygulamadır, Nero AI ile birlikte kurulur.",
  },
  safety: {
    title: "Verileriniz nereye gider",
    items: [
      ["Yerel model", "Ollama ile her şey kendi bilgisayarınızda işlenir."],
      ["Çevrimiçi model", "İsteğiniz yalnızca seçtiğiniz sağlayıcıya gider, o da siz anahtar ekledikten sonra."],
      ["Parolalar ve anahtarlar", "SSH anahtarları, kimlik bilgisi dosyaları ve parola alanları ajana kapalıdır."],
      ["Yalıtım", "İsterseniz komutlar yalıtılmış ortamda çalışır: internet yok, proje klasörünün dışına çıkmak yok."],
    ],
  },
  setup: {
    title: "Üç adımda başlayın",
    steps: [
      ["İndirip kurun", "Nero ve Nero Browser tek bir Windows kurulum dosyasıyla gelir."],
      ["Bir model bağlayın", "Ollama’yı kurup bir model indirin ya da kendi API anahtarınızı yapıştırın."],
      ["Bir görev verin", "Chat veya Agent’ı açıp ne istediğinizi yazın."],
    ],
    note: "Yapay zekâ modelleri kuruluma dahil değildir. Çevrimiçi sağlayıcılar kendi modelleri için ücret alabilir.",
    youtube: "Nero’yu iş başında YouTube’da izle",
  },
  pricing: {
    title: "Ücretsiz başlayın",
    soonBody: "Nero şu anda ücretsiz. Pro planı yakında açılıyor.",
    freePoints: ["Sohbet, ajan ve widget", "Yerel model veya kendi API anahtarınız", "Nero Browser birlikte kurulur"],
    proPoints: ["Free’deki her şey", "Nero Code: düzenleyici (IDE) ve terminal", "Nero’nun gelişimini desteklersiniz"],
    per: "aylık",
    soon: "Yakında",
    soonNote: "Pro ödemesi henüz açılmadı. Açıldığında Kaspi ile ödenecek; hiçbir ücret kendiliğinden çekilmez.",
    soonAnswer:
      "Evet, Nero’yu indirmek ve kullanmak şu anda ücretsiz. Aylık {price} olan Pro planı yakında açılacak. Yapay zekâ modellerinin ve üçüncü taraf API’lerin kendi ücretleri olabilir.",
  },
  about: {
    title: "Bilgisayardaki işi yapan bir ajan geliştiriyoruz",
    body: "Nero yalnızca yanıt vermez: dosyalarla, terminalle ve uygulamalarla çalışır, riskli bir işlemden önce izin ister. Arayüzü Kazakça, Rusça ve İngilizcedir.",
    cards: [
      ["Amaç", "Herkesin kendi dilinde görev verip bitmiş bir sonuç alabildiği bir yardımcı."],
      ["İş modeli", "İndirme ve temel özellikler ücretsizdir. Pro planı aylık {price}."],
      ["Bugün", "Windows için Nero 1.0.0 demo sürümü bu siteden indirilebilir."],
      ["Sırada", "Girişten hemen sonra anahtarsız çalışan bir model, ofis belgeleri ve web sürümü."],
    ],
    team: "Ekip",
    founder: "Kurucu",
    contact: "İletişim",
  },
  faq: {
    title: "Sorular ve yanıtlar",
    free: "Nero ücretsiz mi?",
    terminal: ["Terminalde kullanabilir miyim?", "Evet. Kurulumdan sonra yeni bir terminal veya VS Code penceresi açıp nero yazın."],
    items: [
      ["İnternetsiz çalışır mı?", "Evet, Ollama’daki yerel bir modelle. Web araması ve çevrimiçi modeller için bağlantı gerekir."],
      ["Yapay zekâ modelleri dahil mi?", "Hayır. Ollama’yı kurup bir model indirin ya da kendi anahtarınızla çevrimiçi bir sağlayıcı bağlayın."],
      ["Hangi Windows gerekli?", "64 bit Windows 10 veya 11. Mac ve Linux sürümü henüz yok."],
      [
        "Kurarken Windows neden uyarı gösteriyor?",
        "Kurulum dosyasının henüz dijital imzası yok, bu yüzden Windows onu tanımıyor. Dosyayı yalnızca bu siteden veya GitHub sayfamızdan indirin ve SHA-256 kodunu orada yayımlanan kodla karşılaştırın.",
      ],
      [
        "Nero iznim olmadan işlem yapabilir mi?",
        "Varsayılan olarak silmeden, göndermeden, kurmadan ve terminal komutlarını çalıştırmadan önce sorar. Bir de Auto-approve anahtarı var; onu yalnızca siz açabilirsiniz.",
      ],
      ["Hangi diller var?", "Bu site 27 dilde. Nero 1.0.0’ın arayüzü Kazakça, Rusça ve İngilizce."],
      ["API anahtarlarım nerede saklanıyor?", "Bilgisayarınızda, sohbet ayarlarından ayrı olarak."],
    ],
  },
  final: "Nero’ya ilk görevini verin",
  footer: {
    follow: "Bizi takip edin",
    privacy: "Gizlilik",
  },
  privacy: {
    app: "Nero’da: yerel modelle her şey bilgisayarınızda işlenir. Web araması ve çevrimiçi modeller yalnızca siz açtıktan sonra çalışır. API anahtarları sohbet ayarlarından ayrı saklanır.",
    site: "Bu sitede: analiz aracı da reklam da yok. Dil seçiminiz tarayıcınızda saklanır, yazı tipleri Google Fonts’tan yüklenir.",
  },
  alt: {
    film: "Kısa film: Nero bir çiçekçi sitesi yapıyor, slayt hazırlıyor, bir hatayı düzeltiyor ve ekran görüntüsü alıyor",
    slides: "Nero’nun bir çiçekçinin iş planı için hazırladığı slaytlar",
    fix: "Nero’da kod düzeltmesi: bir satır silindi, bir satır eklendi, testler geçti",
    explain: "Nero paneli üç aylık rapordan seçilen bir satırı açıklıyor",
    goal: "Nero’ya yazılan istek: çiçekçi dükkânım için bir site yap",
    plan: "Nero’nun site için dört adımlık planı",
    approval: "Nero bilgisayarı kontrol etmek için izin istiyor, Approve ve Reject düğmeleri var",
    checks: "Nero’da değiştirilen bir dosya ve geçen kontrol",
    window: "Nero Code penceresi: sohbet, hazırlanan kahve dükkânı sitesi ve dosya listesi",
    cli: "Terminaldeki Nero istek üzerine dizüstü bilgisayarın sesini kapatıyor",
    browser: "Nero Browser’da yeni sekme",
  },
};

export default tr;
