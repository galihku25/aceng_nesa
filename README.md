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
6. [Instalasi Prasyarat (Wajib Jika Belum Terpasang)](#-instalasi-prasyarat---wajib-jika-belum-terpasang)
7. [Persyaratan Sistem](#-persyaratan-sistem)
8. [Cara Mendapatkan API Key OpenRouter](#-cara-mendapatkan-api-key-openrouter)
9. [Instalasi & Konfigurasi OpenRouter (Lokal)](#-instalasi--konfigurasi-openrouter-lokal)
10. [Cara Menjalankan Aplikasi](#-cara-menjalankan-aplikasi)
11. [Deployment & Upload `.env` ke Vercel](#-deployment--upload-env-ke-vercel)
12. [Pengujian & Evaluasi Chatbot](#-pengujian--evaluasi-chatbot)
13. [Panduan Penggunaan](#-panduan-penggunaan)
14. [Struktur dan Pengelolaan Data](#-struktur-dan-pengelolaan-data)
15. [Alur Kerja Chatbot](#-alur-kerja-chatbot)
16. [Troubleshooting](#-troubleshooting)
17. [Etika Kawasan Hutan Kampus](#-etika-kawasan-hutan-kampus)
18. [Referensi](#-referensi)
19. [Pengembangan Selanjutnya](#-pengembangan-selanjutnya)
20. [Lisensi](#-lisensi)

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
- **Repository:** `https://github.com/galihku25/aceng_nesa.git`

---

## ⭐ Fitur Utama

1. **Interactive Campus Map (Leaflet):** Visualisasi titik koordinat flora, fauna, dan fasilitas dengan multi-layer (**OpenStreetMap**, **CartoDB Dark Matter**, dan **Esri World Imagery**).
2. **Jalur Cinta Visualization:** Lintasan *polyline* ikonik sepanjang ~1,45 km berbentuk simbol hati berwarna hijau zamrud.
3. **Specimen Detail Card:** Menampilkan nama spesimen, nama ilmiah, kategori, koordinat, tinggi, perkiraan usia, serapan CO₂, foto, dan audio panduan.
4. **Ranger AI Chatbot (Mas Aceng):**
   - Integrasi **OpenRouter API** melalui proxy backend **`api/chat.js`** saat di-hosting di Vercel (API key tidak pernah diekspos ke browser).
   - Opsi input **API key manual melalui logo kunci** di jendela chatbot untuk kebutuhan percobaan lokal.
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
│   └── hasil-pengujian.csv     # Output hasil pengujian (diabaikan oleh .gitignore)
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

## 🛠️ Instalasi Prasyarat - Wajib Jika Belum Terpasang

Sebelum meng-clone dan menjalankan proyek, pastikan **Git**, **Node.js (beserta `npm`)**, dan **Vercel CLI** sudah terpasang di perangkat Anda. `npm` otomatis ikut terinstal saat Anda memasang Node.js.

### Cek Apakah Sudah Terpasang

Buka terminal (**PowerShell / Command Prompt** di Windows, atau **Terminal** di Linux/macOS), lalu jalankan:

```bash
git --version
node -v
npm -v
```

Jika muncul nomor versi (contoh: `git version 2.x.x`, `v20.x.x`, `10.x.x`), Anda bisa langsung lanjut ke bagian **Instalasi Vercel CLI** di bawah. Jika muncul pesan *not recognized* / *command not found*, ikuti panduan sesuai OS Anda:

---

### 1. Windows

**Opsi A — Menggunakan Installer Resmi (Paling Mudah):**
1. **Git:** Unduh installer dari [git-scm.com/download/win](https://git-scm.com/download/win), jalankan, lalu klik **Next** sampai selesai.
2. **Node.js & npm:** Unduh versi **LTS** dari [nodejs.org](https://nodejs.org/), jalankan installer `.msi`, pastikan opsi *Add to PATH* tercentang, lalu klik **Next** sampai selesai.
3. Tutup dan buka kembali PowerShell/CMD, lalu verifikasi dengan `node -v` dan `npm -v`.

**Opsi B — Menggunakan Winget (Lewat PowerShell):**
```powershell
winget install --id Git.Git -e --source winget
winget install --id OpenJS.NodeJS.LTS -e --source winget
```
Setelah selesai, restart terminal Anda.

---

### 2. Linux (Ubuntu / Debian / WSL)

Buka Terminal, lalu jalankan:

```bash
# 1. Install Git & curl
sudo apt update
sudo apt install -y git curl

# 2. Install Node.js LTS (contoh v20.x via NodeSource) & npm
curl -fsSL [https://deb.nodesource.com/setup_20.x](https://deb.nodesource.com/setup_20.x) | sudo -E bash -
sudo apt install -y nodejs

# 3. Verifikasi
git --version && node -v && npm -v
```

> **Catatan (Alternatif pakai `nvm`):** Jika Anda menggunakan beberapa versi Node.js di Linux/WSL, gunakan **nvm**:
> ```bash
> curl -o- [https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh](https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh) | bash
> source ~/.bashrc
> nvm install --lts
> ```

---

### 3. macOS

**Opsi A — Menggunakan Installer Resmi:**
1. Unduh **Node.js LTS (`.pkg`)** dari [nodejs.org](https://nodejs.org/) lalu pasang seperti aplikasi macOS biasa.
2. Untuk Git, jalankan perintah ini di Terminal agar Command Line Tools (termasuk Git) terpasang:
   ```bash
   xcode-select --install
   ```

**Opsi B — Menggunakan Homebrew (Jika Sudah Punya `brew`):**
```bash
brew install git node
git --version && node -v && npm -v
```

---

### 4. Instalasi Vercel CLI (Untuk Menjalankan `/api/chat` di Lokal)

Aplikasi ini membutuhkan **Vercel CLI** agar fungsi serverless `api/chat.js` berjalan secara lokal saat Anda menjalankan `npx vercel dev`.

- **Cara Cepat (Tanpa Install Global):** Langsung jalankan `npx vercel dev` di dalam folder proyek. Saat pertama kali dijalankan, terminal akan meminta konfirmasi untuk mengunduh paket `vercel` sementara.
- **Cara Permanen (Install Global):**
  ```bash
  npm install -g vercel
  ```
  *(Di Linux/macOS jika muncul error permission `EACCES`, gunakan `sudo npm install -g vercel`.)*
- **Login & Hubungkan Proyek Pertama Kali:**
  ```bash
  vercel login
  vercel link
  ```
  Ikuti instruksi di browser/terminal untuk masuk ke akun Vercel dan menautkan folder `BotChat` ke proyek Vercel Anda.

### 5. Verifikasi Dependensi Proyek

Setelah Anda masuk ke folder proyek (`cd BotChat`), jalankan perintah berikut jika terdapat dependensi di `package.json`:

```bash
npm install
```

*(Saat ini proyek menggunakan React & Leaflet via CDN di `index.html`, serta Node.js bawaan di `api/chat.js` dan `tests/eval.mjs`, jadi `npm install` akan berjalan cepat.)*

---

## 💻 Persyaratan Sistem

| Kebutuhan | Keterangan |
|---|---|
| Operating System | Windows, Linux, atau macOS |
| Browser | Google Chrome, Mozilla Firefox, atau Microsoft Edge |
| Node.js & NPM | Dibutuhkan untuk `vercel dev` dan `tests/eval.mjs` |
| Akun OpenRouter | Gratis (tanpa kartu kredit untuk model `:free`) untuk membuat API Key (`sk-or-v1-...`) |
| Akun Vercel | Gratis (tier Hobby) untuk deployment hosting dan Serverless Function |

---

## 🔑 Cara Mendapatkan API Key OpenRouter

Model berlabel **`:free`** di OpenRouter dapat digunakan **tanpa kartu kredit** (saldo `$0`). Ikuti langkah berikut:

1. **Buat / Login Akun:** Buka [openrouter.ai](https://openrouter.ai/), klik **Sign In**, lalu masuk menggunakan akun Google, GitHub, atau email Anda.
2. **Buka Halaman API Keys:** Buka langsung [openrouter.ai/keys](https://openrouter.ai/keys) (atau klik ikon profil Anda di pojok kanan atas → pilih **Keys** / **API Keys** di sidebar workspace).
3. **Buat Kunci Baru:** Klik tombol **Create Key** (atau **Create**).
   - **Name:** Beri nama deskriptif, misalnya `aceng-nesa-lokal` atau `aceng-nesa-vercel`.
   - **Credit Limit (opsional):** Biarkan kosong jika hanya memakai model `:free`, atau isi batas tertentu untuk keamanan.
   - **Expiration (opsional):** Pilih masa berlaku jika key hanya dipakai sementara.
4. **Salin API Key Segera:** Klik **Create**, lalu langsung salin kunci yang diawali **`sk-or-v1-...`**. OpenRouter **hanya menampilkan kunci lengkap satu kali**—jika tertutup sebelum disalin, buat kunci baru.
5. *(Opsional)* Buat **1 kunci cadangan** (`OPENROUTER_API_KEY_2`) jika ingin memakai fitur *failover* otomatis saat kunci utama terkena *rate limit* (`HTTP 429`).

### Menyesuaikan Model OpenRouter

Daftar model gratis yang aktif dapat berubah sewaktu-waktu. Untuk mengecek model yang tersedia:
1. Buka [openrouter.ai/models](https://openrouter.ai/models) dan filter harga **Free** (`:free`), atau lihat router otomatis [openrouter.ai/openrouter/free](https://openrouter.ai/openrouter/free).
2. Pastikan selalu menyertakan akhiran **`:free`** pada ID model (contoh: `prime-intellect/intellect-4:free`) agar permintaan tidak dikenakan biaya kredit.
3. Ganti nilai `OPENROUTER_MODEL` di `.env` (lokal) atau di **Environment Variables** Vercel sesuai ID model pilihan Anda.

> **Peringatan Keamanan:** Jangan pernah menempelkan API key langsung ke file `.js`/`.html` lalu melakukan `git push` ke GitHub publik. OpenRouter memindai kunci yang bocor di GitHub dan bisa menonaktifkannya secara otomatis.

---

## 🔐 Instalasi & Konfigurasi OpenRouter (Lokal)

### 1. Clone & Masuk ke Direktori

```bash
git clone https://github.com/galihku25/aceng_nesa.git
cd aceng_nesa
```
*(Jika folder hasil clone Anda bernama `BotChat`, sesuaikan dengan `cd BotChat`.)*

### 2. Pilih Metode Memasukkan API Key untuk Percobaan Lokal

Tersedia **dua cara** memasukkan API key saat mencoba proyek secara lokal:

#### Cara A — Input Manual lewat Logo Kunci (Ikon 🔑) di Antarmuka Chatbot
Cocok untuk **percobaan cepat di browser** tanpa harus menyiapkan file `.env` terlebih dahulu:
1. Jalankan aplikasi di browser (buka `index.html`, Live Server, atau `npx serve .`).
2. Buka panel **Ranger AI Chatbot (Mas Aceng)** di pojok layar.
3. Klik **logo kunci (🔑)** pada bagian header/pengaturan jendela chat.
4. Tempelkan API key OpenRouter Anda (`sk-or-v1-...`) ke kolom input yang tersedia, lalu simpan.
5. *(Opsional)* Jika ada pilihan model di menu pengaturan tersebut, pilih model gratis berlabel `:free` (misalnya `prime-intellect/intellect-4:free` atau `openrouter/free`).
6. Kirim pertanyaan uji (contoh: *"Apa itu Jalur Cinta di Hutan Kota UNESA?"*) untuk memastikan chatbot sudah merespons dari OpenRouter.

> **Catatan:** API key yang dimasukkan lewat logo kunci hanya disimpan secara lokal di sisi browser pengguna Anda (untuk pengujian pribadi). Untuk deployment publik ke pengguna umum, **wajib gunakan Cara B + Vercel Environment Variables** agar API key Anda tidak terlihat oleh pengunjung website.

#### Cara B — Menggunakan File `.env` (Direkomendasikan untuk `npx vercel dev` & `tests/eval.mjs`)
Cocok jika Anda ingin meniru lingkungan server produksi (`api/chat.js`) secara penuh:

1. Buat file bernama `.env` sejajar dengan `package.json` (di root folder proyek).
2. Isi dengan format berikut (ganti dengan API key asli Anda):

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

3. Pastikan file `.env` terdaftar di dalam `.gitignore` agar **tidak ikut ter-push** ke GitHub:

```text
.env
.env*
!.env.example
.vercel/
tests/hasil-pengujian.csv
```

### 3. Mekanisme Fallback di `api/chat.js`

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

Gunakan **Vercel CLI** agar endpoint Serverless Function `api/chat.js` ikut berjalan di komputer lokal menggunakan file `.env` Anda:

```bash
npx vercel dev
```

Setelah siap, buka `http://localhost:3000` di browser.

### Metode 2: Mode Statis Saja (`npx serve .` / Live Server)

```bash
npm start
# atau
npm run dev
```

> **Catatan:** Perintah `npx serve .` atau ekstensi *Live Server* hanya melayani file statis (`index.html`, `img/`) dan **tidak menjalankan** `api/chat.js`. Jika ingin menguji chatbot AI pada mode ini, masukkan API key secara manual melalui **logo kunci (🔑)** di jendela chatbot; jika kosong, chatbot otomatis memakai fallback pengetahuan lokal (`forestKnowledge.js`).

---

## ☁️ Deployment & Upload `.env` ke Vercel

Saat mempublikasikan proyek ke Vercel, file `.env` **tidak di-push ke GitHub**, melainkan diunggah/diimpor langsung ke menu **Environment Variables** di dashboard Vercel.

1. **Push Proyek ke GitHub:** Pastikan `.env`, `.vercel/`, dan `node_modules/` tidak muncul di `git status` sebelum melakukan `git push`.
2. **Import Repository ke Vercel:**
   - Login ke [vercel.com](https://vercel.com/), klik **Add New…** → **Project**.
   - Pilih repository GitHub `aceng_nesa` → klik **Import**.
3. **Masukkan API Key via Upload / Import `.env`:**
   - Di halaman konfigurasi proyek (atau untuk proyek yang sudah ada: buka proyek → **Settings** → **Environment Variables**).
   - Klik tombol **Import .env** (di pojok kiri bawah modal Environment Variables) lalu pilih file `.env` dari komputer Anda.
   - *(Alternatif manual:)* Tambahkan satu per satu variabel `OPENROUTER_API_KEY`, `OPENROUTER_API_KEY_2` (opsional), dan `OPENROUTER_MODEL`.
   - Pastikan tipe/visibilitas untuk API key diatur sebagai **Secret / Sensitive**, dan centang environment **Production**, **Preview**, serta **Development**.
   - Klik **Save**.
4. **Redeploy agar Variabel Aktif:**
   - Buka menu **Deployments**.
   - Klik ikon titik tiga (**...**) pada deployment terbaru → pilih **Redeploy** (pastikan perubahan Environment Variables ikut dimuat).
5. **Verifikasi & Monitoring:**
   - Buka URL produksi (`https://acengnesa.vercel.app`) dan uji kirim pesan ke Ranger AI Chatbot tanpa perlu mengisi logo kunci.
   - Pantau aktivitas dan log evaluasi API di dashboard Vercel → menu **Logs** dengan filter kata kunci `CHAT_EVAL_LOG`.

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

Berisi basis pengetahuan lokal (flora, fauna, Jalur Cinta, fasilitas, dan konservasi) yang digunakan sebagai fallback ketika endpoint `/api/chat` tidak dapat dijangkau atau API key belum diatur.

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
| `OPENROUTER_API_KEY belum diatur` (HTTP 500) | File `.env` belum dibuat atau Environment Variables Vercel belum disimpan/di-redeploy. | Isi `.env` (lokal) atau import `.env` di **Environment Variables** Vercel, lalu klik **Redeploy**. |
| Chatbot selalu jatuh ke fallback lokal saat uji lokal | Menjalankan `npm start` (`npx serve .`) atau Live Server tanpa API key di logo kunci. | Jalankan `npx vercel dev`, atau masukkan API key secara manual lewat **logo kunci (🔑)** di jendela chat. |
| Error `401 Unauthorized` dari OpenRouter | API key salah salin, sudah dihapus, atau kedaluwarsa. | Buat key baru di [openrouter.ai/keys](https://openrouter.ai/keys), perbarui `.env` / logo kunci / Vercel, lalu redeploy. |
| Error `402 Payment Required` | Model yang dipilih tidak berlabel `:free` atau saldo akun minus. | Pastikan ID model memakai akhiran `:free` (mis. `openrouter/free` atau `prime-intellect/intellect-4:free`). |
| Error `429 Too Many Requests` | Melebihi batas request per menit/hari model gratis. | Tunggu sebentar, isi `OPENROUTER_API_KEY_2`, atau ganti ke model `:free` lain. |
| Latensi klien jauh lebih tinggi dari `llm_latency_ms` | Terjadi *retry* atau *timeout* pada model gratis OpenRouter (`attempts > 1`). | Cek log `CHAT_EVAL_LOG`, pastikan key valid, atau perbarui urutan `FALLBACK_MODELS`. |
| `TARGET_URL=...` error di PowerShell | Sintaks Bash tidak didukung di Windows PowerShell. | Gunakan `$env:TARGET_URL="http://localhost:3000/api/chat"; node tests/eval.mjs`. |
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
| OpenRouter API Keys | https://openrouter.ai/keys |
| OpenRouter Free Models | https://openrouter.ai/openrouter/free |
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