/**
 * forestKnowledge.js
 * Basis Pengetahuan Lengkap untuk AI Ranger Chatbot mengenai Hutan Kampus UNESA Lidah Wetan
 */

export const quickSuggestions = [
  { label: "🌱 Manfaat Mahoni", prompt: "Apa manfaat medis dan ekologis dari pohon mahoni di hutan kampus?" },
  { label: "❤️ Kenapa Disebut Jalur Cinta?", prompt: "Mengapa jalur lari di hutan kampus UNESA dinamai Jalur Cinta?" },
  { label: "🌳 Pohon Penyerap Karbon Terbesar", prompt: "Pohon apa yang paling banyak menyerap karbondioksida di Hutan UNESA?" },
  { label: "🌿 Koleksi Kebun TOGA", prompt: "Tanaman obat herbal apa saja yang dibudidayakan di zona TOGA?" },
  { label: "🦜 Satwa & Burung", prompt: "Hewan dan burung apa saja yang hidup di hutan kampus UNESA?" },
  { label: "📍 Koordinat & Luas Hutan", prompt: "Berapa koordinat dan perkiraan luas kawasan Hutan Kampus UNESA Lidah Wetan?" },
  { label: "💧 Fungsi Danau Kampus", prompt: "Apa fungsi ekologis Danau Kampus UNESA bagi lingkungan sekitar?" }
];

export const forestKnowledgeBase = [
  {
    topic: "Jalur Cinta UNESA",
    keywords: ["jalur cinta", "cinta", "asal usul jalur cinta", "kenapa jalur cinta", "sejarah jalur cinta", "panjang rute", "jogging", "lari"],
    answer: `**Jalur Cinta Hutan Kota UNESA Lidah Wetan** adalah lintasan jalan setapak/jogging sepanjang kurang lebih **1.45 kilometer** yang mengelilingi kawasan arboretum kampus.\n\n` +
      `❤️ **Mengapa dinamakan Jalur Cinta?**\n` +
      `1. **Bentuk Geografis:** Jika dilihat dari citra satelit atau foto udara drone, kelokan lintasan ini secara alami membentuk siluet menyerupai lambang hati (*heart-shaped loop*).\n` +
      `2. **Nilai Filosofis & Keakraban:** Jalur ini dinaungi kanopi pepohonan mahoni dan trembesi yang sangat rimbun, sejuk, dan asri. Sejak era 1990-an, rute ini menjadi tempat favorit mahasiswa untuk jalan santai pagi/sore, berdiskusi tugas, bertukar inspirasi, serta menumbuhkan kecintaan terhadap kelestarian alam (*biophilia*).`
  },
  {
    topic: "Pohon Mahoni Afrika (Swietenia macrophylla)",
    keywords: ["mahoni", "swietenia", "tk-14", "biji mahoni", "pahit", "obat mahoni", "manfaat mahoni"],
    answer: `**Pohon Mahoni Afrika (*Swietenia macrophylla King*)** adalah salah satu vegetasi peneduh utama di koridor barat Jalur Cinta UNESA.\n\n` +
      `🌿 **Fakta Menarik:**\n` +
      `• **Fisik:** Tinggi rata-rata 25-28 meter dengan usia pohon mencapai ~38 tahun.\n` +
      `• **Ekologis:** Mampu mereduksi suhu mikro di sekitarnya hingga **3.2°C** dan menyerap sekitar **2.8 ton CO₂ per tahun**.\n` +
      `• **Khasiat Medis:** Biji mahoni berasa sangat pahit karena mengandung senyawa aktif *flavonoid*, *saponin*, dan *alkaloid*. Sering diteliti oleh mahasiswa Biologi FMIPA UNESA sebagai bahan alami penurun kadar gula darah (antidiabetes), antioksidan, dan pelancar peredaran darah.`
  },
  {
    topic: "Pohon Trembesi (Samanea saman)",
    keywords: ["trembesi", "samanea", "ki hujan", "rain tree", "tk-08", "serapan karbon", "co2", "paling rindang"],
    answer: `**Pohon Trembesi (*Samanea saman*) #TK-08** adalah juara penyerap karbon di kawasan Hutan Kampus UNESA.\n\n` +
      `🌳 **Keistimewaan Trembesi:**\n` +
      `• **Daya Serap Karbon:** Satu pohon trembesi dewasa berukuran besar mampu menyerap hingga **28.5 ton gas CO₂ per tahun**, menjadikannya benteng pembersih polusi udara paling efektif dari kawasan jalan raya Surabaya Barat.\n` +
      `• **Julukan Rain Tree:** Daunnya bersifat sensitif cahaya (*nyctinasty*)—daun akan menguncup di malam hari atau saat langit mendung berawan tebal, sehingga air hujan langsung menyentuh tanah di bawahnya.\n` +
      `• **Tajuk Lebar:** Diameter tajuknya bisa mencapai 30 meter lebih, berfungsi sebagai payung peneduh alami bagi fauna kampus.`
  },
  {
    topic: "Zona Kebun Tanaman Obat Keluarga (TOGA)",
    keywords: ["toga", "tanaman obat", "herbal", "jamu", "jahe", "temulawak", "sirih", "kunyit", "kebun obat"],
    answer: `**Zona Kebun TOGA (*Hortus Medicus UNESA*)** adalah laboratorium hidup di area selatan hutan kampus yang mengoleksi lebih dari **45 jenis tanaman obat tradisional**.\n\n` +
      `🌱 **Koleksi Unggulan:**\n` +
      `• **Rimpang:** Jahe merah (*Zingiber officinale*), Temulawak, Kunyit, Kencur, dan Lengkuas.\n` +
      `• **Daun & Semak:** Sirih merah (*Piper ornatum*), Sambiloto, Kumis Kucing, Daun Kelor, dan Pecah Beling.\n` +
      `• **Peran Akademik:** Menjadi wahana praktikum mahasiswa Biologi dan Sains UNESA dalam mempelajari etnobotani, fitokimia, serta ekstraksi bahan biofarmaka herbal.`
  },
  {
    topic: "Bambu Petung Raksasa",
    keywords: ["bambu", "bambu petung", "bp-02", "dendrocalamus", "rumpun bambu", "erosi", "tata air"],
    answer: `**Bambu Petung Raksasa (*Dendrocalamus asper*) #BP-02** terletak di koridor timur menuju kolam konservasi.\n\n` +
      `🎍 **Peran Konservasi:**\n` +
      `• Batang kokoh berdiameter 18–20 cm dengan tinggi mencapai 22 meter.\n` +
      `• Sistem perakaran serabut yang sangat rapat dan saling mengikat, berfungsi menahan bahaya erosi tebing tanggul serta meningkatkan resapan air tanah hingga 90% dibanding lahan terbuka.\n` +
      `• Gemersik daun bambu saat ditiup angin menghasilkan *soundscape* alami yang menenangkan pikiran (efek relaksasi biophilic).`
  },
  {
    topic: "Satwa & Avifauna (Burung & Kupu-kupu)",
    keywords: ["fauna", "hewan", "satwa", "burung", "kupu-kupu", "burung madu", "troides", "troides helena", "pleci"],
    answer: `Hutan Kampus UNESA Lidah Wetan menjadi suaka bagi beragam satwa liar perkotaan (*urban wildlife*):\n\n` +
      `🦜 **Avifauna (Burung):**\n` +
      `• **Burung Madu Kelapa (*Anthreptes malacensis*):** Berbulu punggung zaitun metalik, bertugas sebagai penyerbuk alami bunga kanopi.\n` +
      `• **Kacamata Biasa / Pleci (*Zosterops chloris*):** Hidup berkelompok di ranting atas, memangsa serangga ulat pengganggu daun.\n` +
      `• **Raja Udang Meninting (*Alcedo atthis*):** Sering terlihat menukik di dekat Kolam Teratai.\n\n` +
      `🦋 **Lepidoptera (Kupu-kupu):**\n` +
      `• **Troides helena (Kupu-kupu Sayap Burung):** Satwa langka yang dilindungi undang-undang, berwarna hitam dan sayap belakang kuning cerah menyala.`
  },
  {
    topic: "Danau Kampus & Kolam Teratai",
    keywords: ["danau", "kolam", "teratai", "air", "retensi", "biota air", "ikan nila", "banjir"],
    answer: `**Danau Kampus & Kolam Teratai UNESA** memegang peran penting dalam tata kelola lingkungan air (*eco-hydrology*):\n\n` +
      `💧 **Fungsi Danau Retensi:**\n` +
      `• Memiliki luas permukaan sekitar 1.2 hektar dengan kapasitas tampung lebih dari 20.000 m³ air.\n` +
      `• Berfungsi mengendalikan limpasan air hujan (*run-off*), mencegah genangan air di kawasan Lidah Wetan dan sekitarnya.\n` +
      `• Membantu menurunkan efek pulau panas perkotaan (*Urban Heat Island*).\n\n` +
      `🪷 **Kolam Konservasi Teratai:**\n` +
      `• Ditumbuhi teratai (*Nymphaea*) yang secara alami menyaring endapan lumpur (fitoremediasi) dan kaya mikroorganisme air tawar.`
  },
  {
    topic: "Kualitas Udara (AQI) & Iklim Mikro",
    keywords: ["aqi", "kualitas udara", "suhu", "cuaca", "iklim mikro", "udara bersih", "sejuk"],
    answer: `📊 **Indikator Lingkungan Hutan Kampus UNESA:**\n\n` +
      `• **Air Quality Index (AQI):** Terpantau stabil di angka **15 - 25** (Kategori **Baik / Sangat Bersih**). Polutan partikulat PM2.5 tersaring efektif oleh tajuk lebat dedaunan mahoni dan trembesi.\n` +
      `• **Suhu Mikro:** Berkisar antara **27°C - 30°C**, lebih sejuk 2°C hingga 3.5°C dibandingkan suhu di ruas jalan protokol Surabaya.\n` +
      `• **Kelembaban Relatif:** Rata-rata 65% - 80%, memberikan kenyamanan termal optimal bagi pejalan kaki.`
  },
  {
    topic: "Fasilitas & Lab Merdeka Belajar",
    keywords: ["fasilitas", "lab", "merdeka belajar", "gazebo", "gerbang", "sensor", "stasiun cuaca"],
    answer: `🏛️ **Fasilitas di Kawasan Hutan Kampus:**\n\n` +
      `1. **Lab Merdeka Belajar Lingkungan:** Stasiun riset instrumentasi kualitas udara, pengujian tanah, dan pemantauan sensor cuaca otomatis (*Automatic Weather Station*).\n` +
      `2. **Gazebo Edukasi Lingkungan (Eco-Pod):** Pendopo terbuka bertenaga panel surya 300W untuk ruang diskusi ilmiah dan istirahat.\n` +
      `3. **Portal Masuk Selatan:** Pintu masuk ramah pejalan kaki dengan papan informasi digital dan QR code peta flora-fauna.\n` +
      `4. **Jalur Boardwalk:** Jalur titian kayu ramah disabilitas yang menghubungkan koridor kanopi dengan tepi kolam teratai.`
  },
  {
    topic: "Etika & Tata Tertib Kunjungan",
    keywords: ["tata tertib", "aturan", "etika", "jam buka", "sampah", "merokok", "kunjungan"],
    answer: `🌿 **Etika Menjelajah Hutan Kampus UNESA:**\n\n` +
      `1. **Zero Waste:** Wajib membawa kembali botol/wadah bekal atau membuang sampah pada tempat pilah yang disediakan.\n` +
      `2. **No Smoking & No Vaping:** Dilarang menyalakan api dan merokok demi menjaga kemurnian udara dan mencegah kebakaran serasah kering.\n` +
      `3. **Menghormati Satwa:** Jangan berteriak keras atau mengganggu sarang burung serta kupu-kupu yang sedang mencari makan.\n` +
      `4. **Tidak Memetik Flora:** Dilarang merusak dahan, mengukir batang pohon, atau memetik tanaman koleksi TOGA tanpa izin pengelola.\n` +
      `5. **Jam Kunjungan:** Kawasan hutan dibuka untuk umum setiap hari pukul **06.00 - 18.00 WIB**.`
  },
  {
    topic: "Koordinat & Lokasi Geografis",
    keywords: ["koordinat", "lokasi", "dimana", "posisi", "gps", "peta", "lintang", "bujur"],
    answer: `📍 **Lokasi & Koordinat Geografis:**\n\n` +
      `Hutan Kota / Arboretum UNESA berlokasi di **Kampus Lidah Wetan, Surabaya Barat, Jawa Timur (60213)**.\n` +
      `• **Titik Pusat Peta:** Latitude \`-7.300070\`, Longitude \`112.671069\`\n` +
      `• **Pohon Mahoni Afrika #TK-14:** Lat \`-7.29991\`, Lng \`112.67075\`\n` +
      `• **Pohon Trembesi #TK-08:** Lat \`-7.29962\`, Lng \`112.67107\`\n` +
      `• **Kebun TOGA:** Lat \`-7.30052\`, Lng \`112.67089\`\n` +
      `• **Danau Kampus:** Lat \`-7.29917\`, Lng \`112.67197\`\n\n` +
      `*Tips: Anda dapat mengklik tombol "Pengaturan Koordinat" di pojok kiri bawah peta untuk menyalin koordinat atau menambahkan titik pin baru!*`
  }
];

/**
 * Mesin Pencarian Jawaban Cerdas (NLP Heuristik)
 * Mencocokkan pertanyaan pengunjung dengan knowledge base dan konteks pin aktif
 */
export function findBestAnswer(query, activePin = null) {
  const cleanQuery = query.toLowerCase().trim();

  // Salam dan sapaan
  if (/^(halo|hai|hi|hello|selamat pagi|selamat siang|selamat sore|pagi|siang|sore|assalamualaikum)/i.test(cleanQuery)) {
    let greeting = "Halo! Senang bisa mendampingi Anda di Hutan Kota UNESA Lidah Wetan. 🍃 ";
    if (activePin) {
      greeting += `Saat ini Anda sedang mengamati **${activePin.name}**. `;
    }
    greeting += "Ada yang ingin Anda ketahui tentang flora, fauna, Jalur Cinta, atau fasilitas hutan kampus ini?";
    return greeting;
  }

  // Jika ada pertanyaan langsung tentang pin yang sedang aktif
  if (activePin && (cleanQuery.includes("pohon ini") || cleanQuery.includes("titik ini") || cleanQuery.includes("spesies ini") || cleanQuery.includes("tentang ini") || cleanQuery.includes("detail"))) {
    return `📌 **Informasi Spesimen Terpilih: ${activePin.name}**\n` +
      `• **Nama Ilmiah:** *${activePin.latinName}* (${activePin.family || 'Spesies Hutan'})\n` +
      `• **Koordinat GPS:** ${activePin.lat.toFixed(5)}, ${activePin.lng.toFixed(5)}\n` +
      `• **Kategori:** ${activePin.category.toUpperCase()}\n` +
      `• **Tinggi / Ukuran:** ${activePin.height}\n` +
      `• **Estimasi Usia:** ${activePin.age}\n` +
      `• **Daya Serap CO₂ / Status:** ${activePin.co2}\n\n` +
      `📖 **Deskripsi:** ${activePin.description}\n\n` +
      `🌱 **Catatan Ekologis:** ${activePin.ecologyNotes || 'Berperan menjaga keseimbangan ekosistem mikro kawasan.'}`;
  }

  // Pencocokan skor kata kunci tertinggi
  let bestMatch = null;
  let highestScore = 0;

  for (const item of forestKnowledgeBase) {
    let score = 0;
    for (const kw of item.keywords) {
      if (cleanQuery.includes(kw)) {
        score += kw.length; // Bobot lebih tinggi untuk kata kunci yang lebih spesifik/panjang
      }
    }
    if (score > highestScore) {
      highestScore = score;
      bestMatch = item;
    }
  }

  if (bestMatch && highestScore > 0) {
    return bestMatch.answer;
  }

  // Fallback responsif dan edukatif jika tidak cocok persis
  return `Pertanyaan yang sangat menarik mengenai "${query}"! 🌿\n\n` +
    `Sebagai Mas Aceng (asisten AI A.C.E.N.G-NESA), saya memiliki informasi lengkap seputar:\n` +
    `1. **Pohon & Vegetasi:** Mahoni Afrika, Trembesi raksasa, Bambu Petung, Kebun TOGA, Teratai.\n` +
    `2. **Satwa:** Burung Madu Kelapa, Burung Pleci, Kupu-kupu Troides helena, biota kolam.\n` +
    `3. **Jelajah:** Rute 'Jalur Cinta' (1.45 km), titik koordinat, Danau Kampus, Lab Konservasi, dan kualitas udara (AQI).\n\n` +
    `Coba tanyakan misalnya: *"Apa itu Jalur Cinta?"* atau klik salah satu pin di peta untuk melihat fakta uniknya!`;
}

if (typeof window !== 'undefined') {
  window.quickSuggestions = quickSuggestions;
  window.forestKnowledgeBase = forestKnowledgeBase;
  window.findBestAnswer = findBestAnswer;
}
