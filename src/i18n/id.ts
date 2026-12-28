import type { Dictionary } from "./en";

const id: Dictionary = {
  tagline: "Agen AI untuk Windows",
  ui: {
    language: "Bahasa",
    skip: "Langsung ke isi",
    menu: "Buka menu",
    close: "Tutup",
    pause: "Jeda video",
    play: "Putar video",
  },
  nav: {
    how: "Cara kerja",
    safety: "Keamanan",
    pricing: "Harga",
    about: "Tentang kami",
    faq: "Pertanyaan",
  },
  actions: {
    download: "Unduh Nero",
    send: "Kirim tautan ke komputer saya",
    seeHow: "Lihat cara kerjanya",
  },
  hero: {
    titleA: "Sebutkan tujuannya.",
    titleB: "Nero yang mengerjakan.",
    body: "Agen AI untuk komputer Windows Anda. Bekerja dengan berkas, aplikasi, dan kode Anda, serta bertanya dulu sebelum tindakan yang berisiko.",
    film: "Demo yang disiapkan, dipercepat. Hasilnya bergantung pada model AI yang Anda pilih.",
  },
  examples: {
    label: "Yang bisa Anda minta",
    items: [
      ["Membuat presentasi", "Sebutkan topiknya. Nero menulis salindianya dan memberi Anda berkas PowerPoint sungguhan."],
      ["Memperbaiki bug", "Nero menemukan baris yang salah, menunjukkan perubahannya, lalu menjalankan pemeriksaan."],
      ["Menjelaskan isi layar", "Pilih teks apa pun dan tekan Alt+G. Nero langsung menjelaskan, menerjemahkan, atau meringkasnya di situ."],
    ],
  },
  how: {
    label: "Cara kerja",
    title: "Anda meminta, Nero bekerja, Anda yang memutuskan",
    items: [
      ["Katakan yang Anda perlukan", "Tulis seperti berbicara dengan rekan kerja. Tidak ada perintah yang perlu dihafal."],
      ["Lihat rencananya dulu", "Nero membagi tugas menjadi beberapa langkah dan menunjukkan langkah yang sedang dikerjakan."],
      ["Setujui bagian yang berisiko", "Menghapus, mengirim, memasang, dan perintah terminal menunggu klik Anda. Stop atau Esc langsung menghentikan pekerjaan."],
      ["Periksa, atau batalkan", "Nero menyimpan titik pemulihan sebelum mengubah berkas, lalu memeriksa hasilnya. Satu langkah cukup untuk kembali."],
    ],
  },
  code: {
    title: "Berkas, kode, dan agen dalam satu jendela",
    body: "Nero Code membuka proyek Anda, membacanya, mengubah baris yang tepat, dan menjalankan perintah. Halaman yang Anda buat selalu ada di samping obrolan.",
    points: [
      ["Daftar berkas", "Seluruh proyek terlihat, setiap berkas cukup satu klik."],
      ["Editor", "Setiap baris yang diubah agen diberi tanda."],
      ["Terminal", "Nero bertanya sebelum menjalankan perintah."],
      ["Hasil", "Lihat halaman yang sudah jadi di jendela yang sama."],
    ],
    cli: ["Juga di terminal mana pun", "Ketik nero di VS Code atau terminal mana pun, dan agen mulai bekerja di folder tempat Anda berada."],
    connect: ["Dengan layanan yang Anda pakai", "Hubungkan GitHub, Notion, Slack, basis data, dan server MCP milik Anda."],
  },
  browser: {
    title: "Peramban Windows berbasis Chromium",
    body: "Nero Browser memakai mesin yang sama dengan Chrome dan Edge, jadi situs yang Anda kenal terbuka seperti biasa. Ini aplikasi terpisah yang dipasang bersama Nero AI.",
  },
  safety: {
    title: "Ke mana data Anda pergi",
    items: [
      ["Model lokal", "Dengan Ollama, semuanya diproses di komputer Anda sendiri."],
      ["Model daring", "Permintaan Anda hanya dikirim ke penyedia yang Anda pilih, dan hanya setelah Anda menambahkan kunci."],
      ["Kata sandi dan kunci", "Kunci SSH, berkas kredensial, dan kolom kata sandi tertutup bagi agen."],
      ["Isolasi", "Jika Anda mau, perintah berjalan di lingkungan terisolasi: tanpa jaringan dan hanya di dalam folder proyek."],
    ],
  },
  setup: {
    title: "Mulai dalam tiga langkah",
    steps: [
      ["Unduh dan pasang", "Nero dan Nero Browser hadir dalam satu penginstal Windows."],
      ["Hubungkan model", "Pasang Ollama dan unduh sebuah model, atau tempel kunci API Anda sendiri."],
      ["Beri tugas", "Buka Chat atau Agent dan tulis yang Anda perlukan."],
    ],
    note: "Model AI tidak termasuk dalam penginstal. Penyedia daring mungkin mengenakan biaya untuk modelnya.",
    youtube: "Lihat Nero bekerja di YouTube",
  },
  pricing: {
    title: "Mulai gratis",
    soonBody: "Saat ini Nero gratis. Paket Pro segera dibuka.",
    freePoints: ["Obrolan, agen, dan widget", "Model lokal atau kunci API Anda sendiri", "Nero Browser ikut terpasang"],
    proPoints: ["Semua yang ada di Free", "Nero Code: editor (IDE) dan terminal", "Anda mendukung pengembangan Nero"],
    per: "per bulan",
    soon: "Segera hadir",
    soonNote: "Pembayaran Pro belum dibuka. Saat dibuka, Anda membayar lewat Kaspi; tidak ada tagihan otomatis.",
    soonAnswer:
      "Ya, saat ini Nero gratis diunduh dan dipakai. Paket Pro seharga {price} per bulan segera hadir. Model AI dan API pihak ketiga mungkin punya biaya sendiri.",
  },
  about: {
    title: "Kami membuat agen yang mengerjakan tugas di komputer Anda",
    body: "Nero tidak hanya menjawab: ia bekerja dengan berkas, terminal, dan aplikasi, serta bertanya sebelum tindakan yang berisiko. Antarmukanya dalam bahasa Kazakh, Rusia, dan Inggris.",
    cards: [
      ["Tujuan", "Asisten yang bisa diberi tugas oleh siapa pun dalam bahasanya sendiri dan memberikan hasil yang sudah jadi."],
      ["Model bisnis", "Unduhan dan fitur utama gratis. Paket Pro seharga {price} per bulan."],
      ["Saat ini", "Demo Nero 1.0.0 untuk Windows bisa diunduh dari situs ini."],
      ["Berikutnya", "Model yang langsung berfungsi setelah masuk tanpa kunci, dokumen kantor, dan versi web."],
    ],
    team: "Tim",
    founder: "Pendiri",
    contact: "Kontak",
  },
  faq: {
    title: "Tanya jawab",
    free: "Apakah Nero gratis?",
    terminal: ["Bisakah dipakai di terminal?", "Bisa. Setelah memasang, buka terminal atau jendela VS Code baru dan ketik nero."],
    items: [
      ["Apakah berfungsi tanpa internet?", "Ya, dengan model lokal di Ollama. Pencarian web dan model daring memerlukan koneksi."],
      ["Apakah model AI sudah termasuk?", "Tidak. Pasang Ollama dan unduh sebuah model, atau hubungkan penyedia daring dengan kunci Anda sendiri."],
      ["Windows apa yang diperlukan?", "Windows 10 atau 11 versi 64-bit. Versi Mac atau Linux belum ada."],
      [
        "Mengapa Windows menampilkan peringatan saat pemasangan?",
        "Penginstalnya belum memiliki tanda tangan digital, jadi Windows tidak mengenalinya. Unduh hanya dari situs ini atau halaman GitHub kami, lalu cocokkan kode SHA-256-nya dengan yang diterbitkan di sana.",
      ],
      [
        "Bisakah Nero bertindak tanpa izin saya?",
        "Secara bawaan, Nero bertanya sebelum menghapus, mengirim, memasang, dan menjalankan perintah terminal. Ada juga sakelar Auto-approve yang hanya bisa Anda nyalakan sendiri.",
      ],
      ["Bahasa apa saja yang tersedia?", "Situs ini tersedia dalam 27 bahasa. Antarmuka Nero 1.0.0 dalam bahasa Kazakh, Rusia, dan Inggris."],
      ["Di mana kunci API saya disimpan?", "Di komputer Anda, terpisah dari pengaturan obrolan."],
    ],
  },
  final: "Beri Nero tugas pertamanya",
  footer: {
    follow: "Ikuti kami",
    privacy: "Privasi",
  },
  privacy: {
    app: "Di Nero: dengan model lokal, semuanya diproses di komputer Anda. Pencarian web dan model daring hanya bekerja setelah Anda menyalakannya. Kunci API disimpan terpisah dari pengaturan obrolan.",
    site: "Di situs ini: tidak ada analitik dan tidak ada iklan. Pilihan bahasa disimpan di peramban Anda, dan fon dimuat dari Google Fonts.",
  },
  alt: {
    film: "Film pendek: Nero membuat situs toko bunga, menyiapkan salindia, memperbaiki bug, dan mengambil tangkapan layar",
    slides: "Salindia rencana bisnis toko bunga buatan Nero",
    fix: "Perbaikan kode di Nero: satu baris dihapus, satu ditambahkan, pemeriksaan lulus",
    explain: "Panel Nero menjelaskan baris yang dipilih dari laporan triwulanan",
    goal: "Permintaan yang ditulis untuk Nero: buatkan situs untuk toko bunga saya",
    plan: "Rencana Nero untuk situs itu dalam empat langkah",
    approval: "Nero meminta izin mengendalikan komputer, dengan tombol Approve dan Reject",
    checks: "Berkas yang diubah dan pemeriksaan yang lulus di Nero",
    window: "Jendela Nero Code: obrolan, situs kedai kopi yang sudah jadi, dan daftar berkas",
    cli: "Nero di terminal membisukan laptop saat diminta",
    browser: "Tab baru di Nero Browser",
  },
};

export default id;
