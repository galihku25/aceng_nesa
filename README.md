# 🌳 Hutan Kota UNESA Explorer & Ranger AI (A.C.E.N.G-NESA)

Aplikasi web interaktif berbasis **React dan JavaScript** yang dirancang untuk mendukung eksplorasi, edukasi, dan konservasi lingkungan di kawasan Hutan Kota / Arboretum Universitas Negeri Surabaya (UNESA), Kampus Lidah Wetan.

Aplikasi ini mengintegrasikan **Interactive Spatial Map** menggunakan Leaflet dengan koordinat geografis nyata, visualisasi lintasan ikonik *Jalur Cinta*, informasi spesimen flora dan fauna, serta **Ranger AI Chatbot (Mas Aceng)** yang terhubung ke **OpenRouter API** melalui **Vercel Serverless Function** secara aman.

---

## 📑 Daftar Isi

1. [Project Overview](#-project-overview)
2. [Fitur Utama](#-fitur-utama)
3. [Technology Stack](#-technology-stack)
4. [System Architecture](#-system-architecture)
5. [Struktur Direktori](#-struktur-direktori)
6. [Persyaratan Sistem](#-persyaratan-sistem)
7. [Instalasi & Konfigurasi OpenRouter](#-instalasi--konfigurasi-openrouter)
8. [Cara Menjalankan Aplikasi](#-cara-menjalankan-aplikasi)
9. [Deployment ke Vercel](#-deployment-ke-vercel)
10. [Pengujian & Evaluasi Chatbot](#-pengujian--evaluasi-chatbot)
11. [Panduan Penggunaan](#-panduan-penggunaan)
12. [Struktur dan Pengelolaan Data](#-struktur-dan-pengelolaan-data)
13. [Alur Kerja Sistem](#-alur-kerja-sistem)
14. [Troubleshooting](#-troubleshooting)
15. [Etika Kawasan Hutan Kampus](#-etika-kawasan-hutan-kampus)
16. [Referensi](#-referensi)
17. [Pengembangan Selanjutnya](#-pengembangan-selanjutnya)
18. [Lisensi](#-lisensi)

---

## 🌿 Project Overview

### Latar Belakang

Hutan Kota UNESA merupakan salah satu kawasan hijau di lingkungan Universitas Negeri Surabaya yang memiliki potensi sebagai ruang edukasi, rekreasi, dan konservasi lingkungan. Namun, informasi mengenai spesimen pohon, keanekaragaman hayati, lokasi fasilitas, serta karakteristik kawasan memerlukan media penyampaian yang interaktif dan mudah diakses.

Oleh karena itu, dikembangkan **Hutan Kota UNESA Explorer & Ranger AI (A.C.E.N.G-NESA)**, sebuah aplikasi web yang menggabungkan pemetaan digital dan kecerdasan buatan untuk membantu sivitas akademika maupun pengunjung mengenal lingkungan hutan kampus.

### Lokasi Pengembangan

- **Nama Kawasan:** Hutan Kota / Arboretum UNESA
- **Institusi:** Universitas Negeri Surabaya
- **Lokasi:** Kampus Lidah Wetan, Surabaya, Jawa Timur
- **Koordinat Pusat:** `-7.300070, 112.671069`
- **Production URL:** `https://acengnesa.vercel.app`

---

## ⭐ Fitur Utama

1. **Interactive Campus Map (Leaflet):** Visualisasi titik koordinat flora, fauna, dan fasilitas dengan multi-layer (**OpenStreetMap**, **CartoDB Dark Matter**, dan **Esri World Imagery**).
2. **Jalur Cinta Visualization:** Lintasan *polyline* ikonik sepanjang ~1,45 km berbentuk simbol hati berwarna hijau zamrud.
3. **Specimen Detail Card:** Menampilkan nama spesimen, nama ilmiah, kategori, koordinat, tinggi, perkiraan usia, serapan CO₂, foto, dan audio panduan.
4. **Ranger AI Chatbot (Mas Aceng):**
   - Integrasi **OpenRouter API** melalui proxy backend **`api/chat.js`** (API key tidak pernah diekspos ke browser).
   - **Multi-key & multi-model fallback** otomatis untuk model gratis (`:free`).
   - **Knowledge base lokal (`forestKnowledge.js`)** sebagai fallback saat offline atau API bermasalah.
   - **Context-aware** berdasarkan pin spesimen yang sedang dipilih.
   - **Text-to-Speech** bahasa Indonesia dan **Quick Action Chips**.
5. **Coordinate Manager:** Menambahkan, menyalin, dan mengekspor koordinat geografis ke format JSON langsung dari antarmuka peta.
6. **Proximity Alert & Fitur Pendukung:** Deteksi spesimen terdekat berbasis GPS, pencarian lokasi, filter kategori, indikator cuaca/AQI, dan audio *soundscape*.

---

## 🛠 Technology Stack

| Teknologi | Fungsi |
|---|---|
| React 18 & JavaScript (ESM) | Antarmuka pengguna & logika aplikasi (`"type": "module"`). |
| Leaflet | Library pemetaan interaktif. |
| OpenStreetMap / CartoDB / Esri | Penyedia layer peta jalan, vektor gelap, dan citra satelit. |
| Tailwind CSS | Styling antarmuka pengguna. |
| Vercel Serverless Functions | Backend proxy aman (`api/chat.js`) untuk akses OpenRouter. |
| OpenRouter AI | Gateway akses model LLM gratis (`:free`). |
| Node.js | Runtime untuk server lokal, fungsi serverless, dan skrip evaluasi. |
| Browser Geolocation & Web Speech API | Deteksi lokasi GPS dan fitur Text-to-Speech. |

---

## 🏗 System Architecture

```mermaid
flowchart TB
    User(["👤 Pengguna (Web Browser)"])

    subgraph Client ["Frontend (React 18)"]
        App["App.jsx"]
        MapUI["CampusMap.jsx & PinDetailCard.jsx"]
        ChatUI["RangerChatbot.jsx"]
        ToolUI["Navbar, FilterLegend, ProximityAlert, CoordModal"]
    end

    subgraph Data ["Data Layer Lokal (src/data/)"]
        LocDB[("forestLocations.js")]
        KnowDB[("forestKnowledge.js")]
    end

    subgraph Backend ["Vercel Serverless Function"]
        API["api/chat.js<br/>(POST /api/chat + CHAT_EVAL_LOG)"]
    end

    subgraph External ["Layanan Eksternal & Browser API"]
        Tiles["Tile Providers<br/>(OSM, CartoDB, Esri)"]
        OpenRouter["OpenRouter API<br/>(intellect-4:free & openrouter/free)"]
        BrowserAPI["Geolocation & Web Speech API"]
    end

    User <--> App
    App --> MapUI
    App --> ChatUI
    App --> ToolUI

    MapUI <--> LocDB
    MapUI <--> Tiles
    ToolUI <--> LocDB
    ToolUI <--> BrowserAPI

    ChatUI -->|"Context Pin Aktif"| LocDB
    ChatUI <-->|"POST /api/chat"| API
    API <-->|"Bearer API Key (ENV)"| OpenRouter
    ChatUI <-->|"Fallback Lokal"| KnowDB
    ChatUI -->|"Text-to-Speech"| BrowserAPI
```

---

## 📁 Struktur Direktori

```text
BotChat/
│
├── api/
│   └── chat.js                 # Vercel Serverless Function (proxy OpenRouter & eval logger)
├── tests/
│   ├── eval.mjs                # Skrip pengujian otomatis chatbot (ekspor ke CSV)
│   └── hasil-pengujian.csv     # Output hasil pengujian
├── img/                        # Aset gambar proyek
├── picture/                    # Aset foto tambahan
├── src/
│   ├── main.jsx                # Entry point React DOM
│   ├── App.jsx                 # Root application & state management
│   ├── data/
│   │   ├── forestLocations.js  # Koordinat GPS & metadata spesimen
│   │   └── forestKnowledge.js  # Basis pengetahuan lokal (fallback)
│   └── components/
│       ├── Navbar.jsx
│       ├── CampusMap.jsx
│       ├── PinDetailCard.jsx
│       ├── RangerChatbot.jsx
│       ├── FilterLegend.jsx
│       ├── ProximityAlert.jsx
│       └── CoordinateManagerModal.jsx
├── .env                        # Environment variables lokal (WAJIB di .gitignore)
├── .gitignore                  # Daftar file yang diabaikan Git
├── index.html                  # Dokumen HTML utama
├── index_original_backup.html  # Cadangan HTML sebelum refaktor
├── package.json                # Metadata proyek ("type": "module")
└── README.md                   # Dokumentasi proyek
```

---

## 💻 Persyaratan Sistem

| Kebutuhan | Keterangan |
|---|---|
| Operating System | Windows, Linux, atau macOS |
| Browser | Google Chrome, Mozilla Firefox, atau Microsoft Edge |
| Node.js & NPM | Dibutuhkan untuk `vercel dev` dan `tests/eval.mjs` |
| Akun OpenRouter | Untuk membuat API Key (`sk-or-v1-...`) |
| Akun Vercel | Untuk deployment hosting dan Serverless Function |

---

## 🔐 Instalasi & Konfigurasi OpenRouter

Aplikasi **tidak lagi menyimpan API key di sisi frontend**. Seluruh permintaan ke OpenRouter dikirim melalui endpoint backend **`/api/chat`** (`api/chat.js`).

### 1. Clone & Masuk ke Direktori

```bash
git clone https://github.com/galihku25/aceng_nesa.git
cd BotChat
```

### 2. Dapatkan API Key OpenRouter

1. Masuk ke dashboard [OpenRouter](https://openrouter.ai/).
2. Buka menu **Keys** → **Create Key**.
3. Salin API key Anda (`sk-or-v1-...`). Anda juga dapat membuat key ke-2 sebagai cadangan (*failover*).

### 3. Buat File `.env` di Root Proyek

Buat file bernama `.env` sejajar dengan `package.json`:

```env
OPENROUTER_API_KEY=sk-or-v1-API_KEY_UTAMA_ANDA
OPENROUTER_API_KEY_2=sk-or-v1-API_KEY_CADANGAN_OPSIONAL
OPENROUTER_MODEL=prime-intellect/intellect-4:free
```

| Variabel | Wajib | Keterangan |
|---|---|---|
| `OPENROUTER_API_KEY` | Ya | API key utama OpenRouter. |
| `OPENROUTER_API_KEY_2` | Opsional | API key cadangan jika key utama gagal atau terkena *rate limit*. |
| `OPENROUTER_MODEL` | Opsional | Model default. Jika dikosongkan, otomatis memakai `prime-intellect/intellect-4:free`. |

> **Penting (Keamanan):** Pastikan file `.env` sudah terdaftar di dalam `.gitignore` agar API key tidak pernah ter-push ke repository GitHub publik.

### 4. Mekanisme Fallback di `api/chat.js`

Endpoint `POST /api/chat` menerima body `{ model, messages }` dan menjalankan percobaan berurutan:
1. Mencoba model yang diminta (atau `OPENROUTER_MODEL`).
2. Jika gagal, beralih ke daftar `FALLBACK_MODELS`:
   - `prime-intellect/intellect-4:free`
   - `openrouter/free`
3. Untuk setiap model, sistem mencoba `OPENROUTER_API_KEY` terlebih dahulu lalu `OPENROUTER_API_KEY_2` jika tersedia.
4. Setiap respons sukses akan menyertakan objek **`meta`** (`model_used`, `key_slot`, `attempts`, `latency_llm_ms`, `latency_total_ms`, `prompt_tokens`, `completion_tokens`, `total_tokens`, `fallback_triggered`) dan mencatat log JSON **`CHAT_EVAL_LOG`** ke console/Vercel Logs.

---

## ▶️ Cara Menjalankan Aplikasi

### Metode 1: Mode Lengkap Lokal (Frontend + `/api/chat`) — Direkomendasikan

Gunakan **Vercel CLI** agar endpoint Serverless Function `api/chat.js` ikut berjalan di komputer lokal:

```bash
npx vercel dev
```

Setelah siap, buka `http://localhost:3000` di browser.

### Metode 2: Mode Statis Saja (`npx serve .`)

```bash
npm start
# atau
npm run dev
```

> **Catatan:** Perintah `npx serve .` (atau ekstensi *Live Server*) hanya melayani file statis (`index.html`, `img/`) dan **tidak menjalankan** `api/chat.js`. Pada mode ini, chatbot akan menggunakan fallback lokal.

---

## ☁️ Deployment ke Vercel

1. Push proyek ke repository GitHub (pastikan `.env` tidak ikut ter-push).
2. Hubungkan repository ke dashboard **Vercel**.
3. Buka proyek Anda di Vercel → sidebar **Environment Variables**.
4. Tambahkan variabel satu per satu **atau** klik **Import .env** di pojok kiri bawah modal untuk mengunggah isi file `.env` Anda.
5. Pastikan **Type** diatur ke **Secret** untuk API key, dan centang environment (**Production**, **Preview**, **Development**).
6. Klik **Save**.
7. Buka menu **Deployments** → klik ikon titik tiga (**...**) pada deployment terbaru → pilih **Redeploy** agar Environment Variables baru aktif.
8. Pantau aktivitas dan log evaluasi API di menu **Logs** dengan kata kunci filter `CHAT_EVAL_LOG`.

---

## 🧪 Pengujian & Evaluasi Chatbot

Proyek dilengkapi skrip `tests/eval.mjs` untuk menguji respon chatbot pada skenario `in_context`, `out_of_context`, dan `adversarial`, serta mencatat metrik latensi dan penggunaan token ke file **`tests/hasil-pengujian.csv`**.

### Menjalankan Uji ke Server Hosting (Vercel)

```bash
node tests/eval.mjs
```

### Menjalankan Uji ke Server Lokal (`npx vercel dev`)

**PowerShell (Windows):**
```powershell
$env:TARGET_URL="http://localhost:3000/api/chat"; node tests/eval.mjs
```

Untuk mengembalikan target ke hosting pada terminal PowerShell yang sama:
```powershell
Remove-Item Env:TARGET_URL
```

**Bash / macOS / Linux:**
```bash
TARGET_URL=http://localhost:3000/api/chat node tests/eval.mjs
```

### Metrik yang Dicatat (`tests/hasil-pengujian.csv`)

- `http_status`, `model_used`, `key_slot`, `attempts`, `fallback_triggered`
- `client_latency_ms` (total waktu tunggu di sisi klien) & `llm_latency_ms` (waktu generasi murni OpenRouter)
- `prompt_tokens`, `completion_tokens`, `total_tokens`
- Kolom penilaian manual: `skor_konteks_manual` dan `skor_akurasi_manual`

---

## 🧭 Panduan Penggunaan

1. **Menjelajahi Peta:** Geser dan zoom peta, lalu klik marker untuk membuka kartu detail spesimen.
2. **Mengganti Layer Peta:** Gunakan kontrol layer untuk beralih antara OpenStreetMap, CartoDB Dark Matter, atau Citra Satelit Esri.
3. **Bertanya ke Ranger AI (Mas Aceng):** Buka panel chatbot, ketik pertanyaan atau klik *Quick Action Chips*, dan tekan ikon speaker untuk mendengarkan jawaban.
4. **Mengelola Koordinat:** Klik **Atur Koordinat** di bilah navigasi atau klik sembarang titik di peta untuk menyalin koordinat, menambah pin baru, atau mengekspor JSON.

---

## 📊 Struktur dan Pengelolaan Data

### `src/data/forestLocations.js`

```javascript
{
  id: "TK-14",
  name: "Pohon Mahoni Afrika #TK-14",
  latinName: "Swietenia macrophylla King",
  category: "flora",
  lat: -7.30145,
  lng: 112.67350,
  height: "28 m",
  age: "~38 Thn",
  co2: "2.8 Ton/Thn"
}
```

### `src/data/forestKnowledge.js`

Berisi basis pengetahuan lokal (flora, fauna, Jalur Cinta, fasilitas, dan konservasi) yang digunakan sebagai fallback ketika endpoint `/api/chat` tidak dapat dijangkau.

---

## 🔄 Alur Kerja Chatbot

```mermaid
flowchart TD
    Start(["Pertanyaan Pengguna / Quick Action"]) --> Ctx{"Ada Pin Spesimen Aktif?"}
    Ctx -- "Ya" --> Inject["Sematkan Metadata Pin ke Prompt"]
    Ctx -- "Tidak" --> General["Gunakan Konteks Umum Hutan Kota UNESA"]

    Inject --> Proxy["Kirim POST ke /api/chat (api/chat.js)"]
    General --> Proxy

    Proxy --> TryKey["Coba OPENROUTER_API_KEY & Model Default<br/>(prime-intellect/intellect-4:free)"]
    TryKey --> Ok{"HTTP 200 & Ada Reply?"}
    Ok -- "Tidak" --> Retry["Fallback Key Cadangan / Model openrouter/free"]
    Retry --> Ok2{"Berhasil?"}

    Ok -- "Ya" --> Log["Catat CHAT_EVAL_LOG & Kembalikan JSON + meta"]
    Ok2 -- "Ya" --> Log
    Ok2 -- "Tidak" --> Local["Fallback ke forestKnowledge.js"]

    Log --> Show(["Tampilkan Jawaban di RangerChatbot.jsx"])
    Local --> Show
```

---

## 🛠 Troubleshooting

| Permasalahan | Kemungkinan Penyebab | Solusi |
|---|---|---|
| `OPENROUTER_API_KEY belum diatur` (HTTP 500) | File `.env` belum dibuat atau Environment Variables Vercel belum disimpan/di-redeploy. | Isi `.env` (lokal) atau **Environment Variables** di Vercel, lalu lakukan **Redeploy**. |
| Chatbot selalu jatuh ke fallback lokal saat uji lokal | Menjalankan `npm start` (`npx serve .`) atau Live Server. | Gunakan `npx vercel dev` agar `api/chat.js` ikut berjalan. |
| Latensi klien jauh lebih tinggi dari `llm_latency_ms` | Terjadi *retry* atau *timeout* pada model gratis OpenRouter (`attempts > 1`). | Cek log `CHAT_EVAL_LOG`, pastikan key valid, atau perbarui urutan `FALLBACK_MODELS`. |
| `TARGET_URL=...` error di PowerShell | Sintaks Bash tidak didukung di Windows PowerShell. | Gunakan `$env:TARGET_URL="http://localhost:3000/api/chat"; node tests/eval.mjs`. |
| Error Rate 100% di Vercel Observability | API key salah, `package.json` tidak memiliki `"type": "module"`, atau belum *redeploy*. | Cek menu **Logs** di dashboard Vercel untuk melihat kode status pasti (`401`, `404`, `429`). |
| Peta / GPS tidak muncul | Koneksi internet terputus atau izin lokasi diblokir browser. | Periksa jaringan dan aktifkan izin lokasi di pengaturan browser. |

---

## 🌱 Etika Kawasan Hutan Kampus

1. **Zero Waste:** Bawa kembali sampah yang dihasilkan selama kunjungan.
2. **Bebas Asap:** Tidak merokok dan tidak menyalakan api di kawasan hutan.
3. **Melindungi Flora dan Fauna:** Jangan memetik tanaman atau mengganggu habitat satwa.
4. **Menjaga Kebersihan:** Tidak membuang sampah ke area hutan maupun perairan.
5. **Jam Kunjungan:** 06.00–18.00 WIB setiap hari (pastikan ketentuan terbaru kepada pengelola kawasan).

---

## 📚 Referensi

| Teknologi | Dokumentasi |
|---|---|
| React | https://react.dev/ |
| Leaflet | https://leafletjs.com/ |
| OpenStreetMap | https://www.openstreetmap.org/ |
| OpenRouter API | https://openrouter.ai/docs |
| Vercel Serverless Functions | https://vercel.com/docs/functions |
| Tailwind CSS | https://tailwindcss.com/docs |

---

## 🚧 Pengembangan Selanjutnya

1. Menambahkan `AbortSignal.timeout()` pada `fetch()` di `api/chat.js` agar *retry* tidak menunggu terlalu lama.
2. Memperluas skenario uji di `tests/eval.mjs` (30–50 kasus) untuk evaluasi *Confusion Matrix* (*Accuracy*, *Precision*, *Recall*, *Specificity*, *F1-Score*) pada *guardrail* konteks.
3. Integrasi database terpusat & dashboard admin untuk pengelolaan spesimen.
4. Penyimpanan log evaluasi otomatis ke Google Sheets atau Supabase.

---

## 📄 Lisensi

Proyek ini menggunakan lisensi **MIT** (`package.json`).

---

<sub>Developed for educational exploration and environmental conservation at Universitas Negeri Surabaya (UNESA), Kampus Lidah Wetan.</sub>