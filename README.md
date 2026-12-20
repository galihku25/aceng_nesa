# Hutan Kota UNESA Explorer & Ranger AI

Aplikasi web interaktif modern berbasis arsitektur **React / JavaScript** yang dirancang untuk eksplorasi **Hutan Kota / Arboretum Universitas Negeri Surabaya (UNESA) Kampus Lidah Wetan**.

Aplikasi ini mengintegrasikan **Peta Interaktif Spasial (Leaflet Maps)** dengan pin koordinat geografis nyata, lintasan ikonik *Jalur Cinta*, dan **Ranger AI Chatbot** cerdas untuk menjawab segala pertanyaan seputar ekosistem, flora, fauna, dan konservasi hutan kampus.

---

## 🌟 Fitur Utama

### 1. Struktur Website Modular Berbasis React / JS
Website telah dimodifikasi dari file HTML statis monolitik menjadi struktur komponen **React** yang bersih, rapi, dan mudah dikembangkan:
- **`src/data/forestLocations.js`**: Pusat konfigurasi titik koordinat GPS (Latitude, Longitude), nama spesimen, klasifikasi ilmiah, metrik pohon, dan informasi detail.
- **`src/data/forestKnowledge.js`**: Basis data pengetahuan komprehensif untuk melayani tanya-jawab Chatbot.
- **`src/components/Navbar.jsx`**: Bilah navigasi atas dengan pencarian cerdas instan, filter rute, status GPS, pemantau cuaca & AQI, dan pemutar audio *soundscape*.
- **`src/components/CampusMap.jsx`**: Peta interaktif Leaflet dengan multi-layer (*Vektor Biophilic*, *Citra Satelit Esri*, *OpenStreetMap*), rute *Jalur Cinta*, dan deteksi klik koordinat.
- **`src/components/PinDetailCard.jsx`**: Kartu slide-over beranimasi yang menampilkan foto spesimen, metrik serapan $CO_2$, usia, tinggi tajuk, dan tombol audio panduan suara.
- **`src/components/RangerChatbot.jsx`**: Chatbot asisten jelajah dengan avatar biophilic, prompt saran instan, sintesis suara (text-to-speech), dan pemahaman konteks pin aktif.
- **`src/components/FilterLegend.jsx`**: Panel filter layer ekosistem (*Flora*, *Fauna*, *Fasilitas*) dengan penghitung jumlah titik.
- **`src/components/CoordinateManagerModal.jsx`**: Modal pengelola koordinat untuk mengedit, menambah, atau menyalin titik koordinat langsung dari antarmuka pengguna.
- **`src/components/ProximityAlert.jsx`**: Notifikasi banner pendeteksi pohon/spesimen terdekat dari pengguna.

---

### 2. Integrasi Peta Koordinat Nyata & Kustomisasi Titik
Peta berpusat pada koordinat riil Hutan Kota UNESA Lidah Wetan Surabaya:
- **Titik Pusat Peta:** `Latitude: -7.300070, Longitude: 112.671069`
- **Multi-layer Peta:**
  - 🌐 **OpenStreetMap:** Peta jalan standar navigasi (Default).
  - 🗺️ **Vektor Biophilic (CartoDB Dark Matter):** Tampilan gelap estetis bertema hutan biophilic.
  - 🛰️ **Citra Satelit (Esri World Imagery):** Menampilkan pemandangan kanopi pohon nyata dari orbit satelit.
- **Lintasan 'Jalur Cinta':** Polyline bercahaya hijau zamrud berbentuk siluet hati (*heart-shaped loop*) presisi mengelilingi arboretum kampus.
- **Penyesuaian Titik Koordinat:**
  - **Lewat Antarmuka (UI):** Klik tombol **"Atur Koordinat"** di bilah atas atau klik langsung di sembarang titik pada peta. Anda dapat menyalin koordinat atau menambahkan pin baru seketika.
  - **Lewat File Konfigurasi:** Buka file `src/data/forestLocations.js` dan sesuaikan nilai `lat` serta `lng` sesuai kebutuhan.

---

### 3. AI Ranger Chatbot (Pemandu Ekosistem Hutan Kampus)
Chatbot cerdas yang memahami konteks dan materi pembahasan seputar Hutan Kampus UNESA:
- **Asal-usul & Sejarah Jalur Cinta:** Mengapa berbentuk hati, panjang lintasan (1.45 km), dan sejarahnya sebagai tempat diskusi mahasiswa sejak era 1990-an.
- **Spesies Flora:**
  - *Pohon Mahoni Afrika (#TK-14):* Usia ~38 tahun, serapan $CO_2$ 2.8 ton/tahun, manfaat medis biji mahoni untuk antidiabetes yang diteliti mahasiswa FMIPA UNESA.
  - *Pohon Trembesi Rindang (#TK-08):* Penyerap $CO_2$ terbesar (28.5 ton/tahun), sifat *rain tree* yang menutup daun di malam hari.
  - *Bambu Petung Raksasa (#BP-02):* Penahan erosi tanggul dan penyimpan cadangan air tanah.
  - *Kebun TOGA:* Koleksi 45+ tanaman obat tradisional (jahe merah, temulawak, sirih merah, sambiloto, daun kelor).
- **Spesies Fauna:**
  - *Burung Madu Kelapa:* Polinator alami bunga tajuk pohon.
  - *Burung Pleci / Kacamata:* Pengendali hama serangga.
  - *Kupu-kupu Troides helena:* Satwa langka bersayap kuning keemasan.
  - *Biota Kolam Teratai:* Ikan nila dan capung jarum penanda air bersih.
- **Danau Retensi Kampus:** Menampung limpasan air hujan 20.000 $m^3$ pengendali banjir wilayah Lidah Wetan.
- **Fitur Cerdas:**
  - *Integrasi OpenRouter AI:* Terpasang default dengan model **Baidu ERNIE 5.5 Flash Preview** (serta opsi model gratis lain seperti Gemini 2.0 Flash Lite, Llama 3.3 70B, DeepSeek R1, GPT-4o Mini) dengan tombol pengaturan kunci API di jendela chat.
  - *Sistem Fallback Otomatis:* Jika API key kosong atau offline, chatbot secara mulus menggunakan basis pengetahuan (*knowledge base*) heuristik lokal.
  - *Context-Aware:* Menyesuaikan jawaban saat pengguna sedang memilih salah satu pohon di peta.
  - *Text-to-Speech:* Tombol speaker untuk mendengarkan jawaban dibacakan dalam bahasa Indonesia.
  - *Quick Action Chips:* Tombol pertanyaan cepat tanpa perlu mengetik panjang.

---

## 📁 Struktur Direktori Proyek

```
1_BotChat/
├── index.html                   # File utama web (React 18 + Leaflet + Tailwind CSS)
├── index_original_backup.html   # Cadangan file HTML asli sebelum refaktor
├── package.json                 # Metadata proyek & script
├── README.md                    # Dokumentasi lengkap proyek
└── src/
    ├── main.jsx                 # Entry point inisialisasi React DOM
    ├── App.jsx                  # Root Application React (pengelola state utama)
    ├── data/
    │   ├── forestLocations.js   # Konfigurasi titik koordinat GPS & detail spesimen
    │   └── forestKnowledge.js   # Basis pengetahuan lengkap Chatbot AI Ranger
    └── components/
        ├── Navbar.jsx           # Bilah navigasi, search bar, & indikator cuaca/GPS
        ├── CampusMap.jsx        # Peta interaktif terintegrasi Leaflet & Jalur Cinta
        ├── PinDetailCard.jsx    # Kartu slide-over detail spesimen terpilih
        ├── RangerChatbot.jsx    # Chatbot asisten AI interaktif
        ├── FilterLegend.jsx     # Filter layer ekosistem (Flora, Fauna, Fasilitas)
        ├── ProximityAlert.jsx   # Banner notifikasi objek terdekat
        └── CoordinateManagerModal.jsx # Modal penyesuai & penambah koordinat
```

---

## 🚀 Cara Menjalankan Aplikasi

Aplikasi ini dirancang fleksibel dan dapat dijalankan dengan berbagai cara:

### Cara 1: Langsung Buka di Browser (Paling Praktis)
1. Buka folder proyek di File Explorer Windows.
2. Klik ganda (**double-click**) pada file `index.html`.
3. Aplikasi akan langsung berjalan di Google Chrome, Microsoft Edge, atau Mozilla Firefox tanpa memerlukan instalasi apa pun!

### Cara 2: Menggunakan Live Server (VS Code)
1. Buka folder proyek di Visual Studio Code.
2. Klik kanan pada `index.html` lalu pilih **"Open with Live Server"**.

### Cara 3: Menggunakan Node.js / NPM
Jika Anda ingin menjalankan server lokal menggunakan terminal:
```bash
npm start
# atau
npx serve .
```
Lalu buka alamat `http://localhost:3000` di browser Anda.

---

## 📍 Cara Menyesuaikan Titik Koordinat

Ada dua cara mudah untuk mengatur koordinat:

### Metode A: Lewat Web (Langsung di Peta)
1. Klik tombol **"Atur Koordinat"** di bagian kanan atas navbar, atau **klik di mana saja pada peta**.
2. Akan muncul popup koordinat Latitude & Longitude titik tersebut.
3. Klik **"+ Jadikan Pin"** untuk mengisi formulir penambahan titik baru.
4. Titik pin baru akan langsung muncul di peta secara *real-time*.
5. Anda juga bisa mengklik **"Salin JSON"** untuk mengekspor data koordinat terbaru.

### Metode B: Mengubah File `src/data/forestLocations.js`
Buka file `src/data/forestLocations.js`, cari array `forestLocations`, lalu edit objek titik:
```javascript
{
  id: "TK-14",
  name: "Pohon Mahoni Afrika #TK-14",
  latinName: "Swietenia macrophylla King",
  category: "flora",
  lat: -7.30145,  // <-- Ubah garis lintang di sini
  lng: 112.67350, // <-- Ubah garis bujur di sini
  height: "28 m",
  age: "~38 Thn",
  co2: "2.8 Ton/Thn",
  // ...
}
```

---

## 🌿 Etika Kawasan Hutan Kampus
1. **Zero Waste:** Selalu bawa kembali sampah bekal Anda.
2. **Bebas Asap:** Dilarang merokok dan menyalakan api di kawasan hutan.
3. **Sayangi Satwa & Tumbuhan:** Jangan memetik tanaman koleksi atau mengganggu sarang burung.
4. **Jam Kunjungan:** Kawasan terbuka setiap hari pukul 06.00 – 18.00 WIB.

*Dikembangkan untuk eksplorasi edukasi & konservasi Hutan Kota Universitas Negeri Surabaya (UNESA).*
