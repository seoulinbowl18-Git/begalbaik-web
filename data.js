/* Data contoh — semua brand & campaign di bawah fiktif. Ganti dengan data asli dari backend.
   Pakai gambar asli: tambahkan  image: "https://.../thumbnail.jpg"  (rasio 16:9) di campaign mana pun,
   maka gambar itu yang tampil, bukan poster buatan.  isNew: true = muncul di popup "Campaign BARU". */
window.BB_DATA = (function () {
  const C = (o) => o;
  const campaigns = [
    C({ id: "kilau-cashback", isNew: true, brand: "KILAU", brandColor: "#ff5a1f", title: "KILAU CASHBACK X DENTA (WAJIB ADA SEBUT BRAND)", category: "Produk", rate: 5000, unit: "1rb views", joined: 8580, platforms: ["tiktok","instagram","facebook","shorts"], budget: 53, hot: true, start: "2 Desember 2026", maxClaim: "500.000 views",
      poster: { bg: "linear-gradient(120deg,#ff3d12,#ff6a2a 55%,#c71f0b)", text: "KILAU\nBACK", sub: "cashback tiap belanja", color: "#fff", person: "#7a1a10", align: "left", size: 34 } }),
    C({ id: "raka-mindset", brand: "BEGALBAIK Creator", brandColor: "#22c3e6", own: true, title: "RAKA WIJAYA (SEMUA BAHASAN BISA SUBMIT)", category: "Creator", rate: 500, unit: "1rb views", joined: 23320, platforms: ["tiktok","instagram"], budget: 93, hot: true, start: "18 November 2026", maxClaim: "1.000.000 views",
      poster: { bg: "linear-gradient(120deg,#2b2b2b,#0d0d0d 60%)", text: "MINIMUM\nVIEWS", sub: "0 bisa submit", color: "#f1f1f1", person: "#3a2f28", align: "right", size: 40 } }),
    C({ id: "dimas-ig", brand: "Dimas Pradana", brandColor: "#8b5cf6", title: "DIMAS PRADANA INSTAGRAM ONLY", category: "Creator", rate: 3500, unit: "1rb views", joined: 5883, platforms: ["instagram"], budget: 91, hot: true, start: "25 November 2026", maxClaim: "300.000 views",
      poster: { bg: "linear-gradient(120deg,#1b1b1f,#111 70%)", text: "DIMAS\nPRADANA", sub: "instagram only", color: "#fff", person: "#4a3322", align: "right", size: 32 } }),
    C({ id: "episode-begal", brand: "BEGALBAIK Creator", brandColor: "#22c3e6", own: true, title: "BEGALBAIK CAMPAIGN - EPISODE BEGAL CUAN", category: "Creator", rate: 1000, unit: "1rb views", joined: 35193, platforms: ["tiktok","instagram"], budget: 39, hot: true, start: "10 November 2026", maxClaim: "800.000 views",
      poster: { bg: "linear-gradient(120deg,#06223a,#0a3f66 55%,#052033)", text: "MINIMUM\nVIEWS", sub: "clip. upload. cuan", color: "#fff", person: "#0e5c8f", align: "left", size: 40, phone: true } }),
    C({ id: "pesta-arwah", brand: "Lentera Pictures", brandColor: "#b91c1c", title: "PESTA ARWAH FILM", category: "Film", rate: 4000, unit: "1rb views", joined: 18624, platforms: ["tiktok","instagram"], budget: 9, hot: true, start: "3 Desember 2026", maxClaim: "1.000.000 views",
      poster: { bg: "linear-gradient(120deg,#0e1512,#1d2a24 50%,#0a0f0c)", text: "PESTA\nARWAH", sub: "segera di bioskop", color: "#e0262f", person: "#2b3530", align: "right", size: 36, horror: true } }),
    C({ id: "emas-nusantara", brand: "EMAS NUSANTARA", brandColor: "#d4a017", title: "EMAS NUSANTARA", category: "Produk", rate: 400, unit: "1rb views", joined: 8361, platforms: ["tiktok","instagram"], budget: 4, hot: true, start: "1 November 2026", maxClaim: "2.000.000 views",
      poster: { bg: "linear-gradient(120deg,#3b2a12,#120d06 60%)", text: "EMAS\nNUSANTARA", sub: "jual beli emas", color: "#f5c451", person: "#5a3e20", align: "right", size: 30 } }),
    C({ id: "bima-talk", brand: "bima santoso", brandColor: "#0ea5e9", title: "BIMA SANTOSO (UTAMAKAN BAHASAN BISNIS)", category: "Creator", rate: 2500, unit: "1rb views", joined: 11359, platforms: ["tiktok","instagram"], budget: 3, hot: true, start: "12 November 2026", maxClaim: "600.000 views",
      poster: { bg: "linear-gradient(120deg,#151719,#0a0b0c)", text: "BIMA       SANTOSO", sub: "", color: "#fff", person: "#3b2c22", align: "center", size: 26 } }),
    C({ id: "bunda-sari", brand: "BUNDA SARI", brandColor: "#e8b4a0", title: "BUNDA SARI - (FOKUS BAHAS ZERO WASTE)", category: "Creator", rate: 2000, unit: "1rb views", joined: 1147, platforms: ["tiktok","instagram","facebook","shorts"], budget: 50, hot: false, start: "28 November 2026", maxClaim: "250.000 views",
      poster: { bg: "linear-gradient(120deg,#f6ede4,#e9d6c3)", text: "Sari", sub: "official channel", color: "#b08350", person: "#e7c9b3", align: "left", size: 46, script: true } }),
    C({ id: "aroma-ustad", brand: "AROMA PARFUME", brandColor: "#16a34a", title: "AROMA PARFUME X USTAD HAFIZ", category: "Produk", rate: 7000, unit: "video", joined: 1260, platforms: ["tiktok"], budget: 82, hot: false, yellow: true, start: "5 Desember 2026", maxClaim: "100 video",
      poster: { bg: "linear-gradient(120deg,#1b1510,#3b2b1d)", text: "SIGNATURE\nEDITION", sub: "by ust. hafiz", color: "#e8d7b5", person: "#e9e2d0", align: "left", size: 26, serif: true } }),
    C({ id: "madu-junior", brand: "BEGALBAIK Creator", brandColor: "#22c3e6", own: true, title: "MADU JUNIOR X AULIA X NINA PUTRI", category: "Produk", rate: 4000, unit: "1rb views", joined: 491, platforms: ["tiktok"], budget: 99, hot: false, start: "8 Desember 2026", maxClaim: "400.000 views",
      poster: { bg: "linear-gradient(120deg,#f8c52c,#f39b12)", text: "MADU\nJUNIOR", sub: "madu anak", color: "#7a2e00", person: "#f2d7c4", align: "left", size: 30 } }),
    C({ id: "belanja-yuk", brand: "BelanjaYuk", brandColor: "#f97316", title: "BELANJAYUK 12.12 SALE", category: "Produk", rate: 3000, unit: "1rb views", joined: 9120, platforms: ["tiktok","instagram","shorts"], budget: 64, hot: true, start: "1 Desember 2026", maxClaim: "1.500.000 views",
      poster: { bg: "linear-gradient(120deg,#ff7a18,#ff3d6e)", text: "12.12\nSALE", sub: "belanja yuk", color: "#fff", person: "#ffb38a", align: "left", size: 40 } }),
    C({ id: "ikonik-2026", brand: "Ikonik Awards", brandColor: "#eab308", title: "IKONIK AWARDS 2026", category: "Event", rate: 1500, unit: "1rb views", joined: 4402, platforms: ["tiktok","instagram"], budget: 71, hot: false, start: "20 November 2026", maxClaim: "500.000 views",
      poster: { bg: "linear-gradient(120deg,#0c0a05,#2a2208)", text: "IKONIK\n2026", sub: "awards night", color: "#f2c94c", person: "#4a3a14", align: "right", size: 36 } }),
    C({ id: "podcast-empat", brand: "Ngobrol Berempat", brandColor: "#64748b", title: "NGOBROL BEREMPAT PODCAST", category: "Podcast", rate: 1200, unit: "1rb views", joined: 6210, platforms: ["tiktok","instagram","shorts"], budget: 45, hot: false, start: "15 November 2026", maxClaim: "700.000 views",
      poster: { bg: "linear-gradient(120deg,#d9d4cc,#a8a196)", text: "NGOBROL\nBEREMPAT", sub: "podcast", color: "#1d1d1d", person: "#5b4a3d", align: "right", size: 28 } }),
    C({ id: "cantik-alami", brand: "CANTIK ALAMI", brandColor: "#a855f7", title: "CANTIK ALAMI BEAUTY UGC", category: "Produk", rate: 2500, unit: "1rb views", joined: 3007, platforms: ["tiktok","instagram"], budget: 77, hot: false, start: "30 November 2026", maxClaim: "400.000 views",
      poster: { bg: "linear-gradient(120deg,#c07ad8,#7d3ca8)", text: "CANTIK\nALAMI", sub: "skincare lokal", color: "#fff", person: "#f0c9d8", align: "left", size: 32 } }),
    C({ id: "ugc-begal", brand: "BEGALBAIK Creator", brandColor: "#22c3e6", own: true, title: "BEGALBAIK UGC CONTENT (MINIMUM VIEWS 0)", category: "UGC", rate: 800, unit: "1rb views", joined: 14880, platforms: ["tiktok","instagram","shorts"], budget: 58, hot: true, start: "1 Desember 2026", maxClaim: "1.000.000 views",
      poster: { bg: "linear-gradient(120deg,#04122a,#0b3a7a)", text: "UGC\nCONTENT", sub: "minimum views 0", color: "#fff", person: "#1d4f9a", align: "right", size: 36 } }),
    C({ id: "susu-bunda", brand: "NutriBunda", brandColor: "#be185d", title: "NUTRIBUNDA UGC (CLIP EVENT)", category: "Produk", rate: 4000, unit: "1rb views", joined: 7420, platforms: ["tiktok","instagram"], budget: 9, hot: false, start: "22 November 2026", maxClaim: "1.000.000 views",
      poster: { bg: "radial-gradient(circle at 60% 40%,#b0278a,#5a0f4a 70%)", text: "NUTRIBUNDA", sub: "nutrisi ibu hamil", color: "#f5e9f2", person: "", align: "center", size: 34, heart: true } }),
  ];

  const names = ["K***o","C***g S***u","F***r w***a","A***d m***d F***s","A*u A***a R***i","P***i","M***d L***n","A***a","T*. D*o","R***a S***i","N***l","B***s W***o","D***i P***a","Y***s"];
  const ticker = names.map((n, i) => ({
    name: n,
    verb: i % 2 ? "berhasil menarik" : "menghasilkan",
    clip: i % 2 === 0,
    amount: [104730,180832,113026,155160,111270,108568,531378,478965,251304,96220,301877,142500,88430,265019][i],
    color: ["#a78bfa","#f59e0b","#ef4444","#22c3e6","#ec4899","#10b981","#6366f1","#8b5cf6","#f97316","#14b8a6","#eab308","#3b82f6","#f43f5e","#84cc16"][i],
  }));

  const leaders = [
    ["Rizky Pratama", 12850000, 25.7], ["Salsa Ayunda", 9930500, 19.8], ["Fajar Nugroho", 8402300, 16.6],
    ["Dinda Maharani", 6210000, 12.4], ["Andre Wibowo", 5530120, 11.0], ["Putri Lestari", 4980000, 9.8],
    ["Yoga Saputra", 4120500, 8.2], ["Nabila Zahra", 3870000, 7.7], ["Hendra Kusuma", 3214000, 6.4],
    ["Maya Anggraini", 2905000, 5.8], ["Bagas Setiawan", 2650300, 5.3], ["Intan Permata", 2302000, 4.6],
  ].map(([name, earn, views]) => ({ name, earn, views }));

  const cities = ["Jakarta Pusat","Jakarta Selatan","Jakarta Barat","Jakarta Timur","Jakarta Utara","Bandung","Bekasi","Bogor","Depok","Tangerang","Tangerang Selatan","Surabaya","Malang","Semarang","Yogyakarta","Solo","Medan","Palembang","Pekanbaru","Padang","Batam","Lampung","Pontianak","Banjarmasin","Balikpapan","Samarinda","Makassar","Manado","Denpasar","Mataram","Kupang","Jayapura","Ambon","Cirebon","Tasikmalaya","Purwokerto","Kediri","Jember","Sidoarjo","Gresik"];
  const refs = ["TikTok","Instagram","YouTube","Facebook","Teman / Keluarga","Grup WhatsApp / Telegram","Google","Lainnya"];

  const faq = [
    ["Apa itu Begalbaik?", "Begalbaik adalah platform campaign clipping. Brand dan kreator memasang campaign, kamu memotong klip dari materi mereka, upload ke akun sosial mediamu, lalu dibayar berdasarkan jumlah views."],
    ["Bagaimana cara mulai?", "Daftar akun, tautkan akun TikTok/Instagram/YouTube kamu, pilih campaign, download materi, upload klip sesuai aturan, lalu submit link videonya di halaman campaign."],
    ["Berapa minimum views agar bisa dibayar?", "Tergantung campaign. Banyak campaign Begalbaik Creator dengan minimum views 0 — semua views dihitung."],
    ["Kapan saldo bisa ditarik?", "Saldo bisa ditarik setelah klip terverifikasi. Penarikan diproses 1×24 jam hari kerja ke rekening bank atau e-wallet."],
    ["Kenapa klip saya ditolak?", "Biasanya karena tidak sesuai aturan campaign (tidak menyebut brand, durasi kurang, re-upload utuh, atau views tidak wajar). Cek detail campaign sebelum submit."],
    ["Apakah boleh pakai lebih dari satu akun?", "Boleh, selama semua akun ditautkan ke profil Begalbaik kamu dan bukan akun hasil beli/bot."],
  ];

  return { campaigns, ticker, leaders, cities, refs, faq };
})();
