/**
- forestLocations.js
- Konfigurasi Titik Koordinat & Data Spesimen Hutan Kampus UNESA Lidah Wetan
- 
- - lat: Latitude (Garis Lintang, misal -7.3006)
- - lng: Longitude (Garis Bujur, misal 112.6702)
- - category: 'flora' | 'fauna' | 'facility'
 */

export const campusCenter = {
  lat: -7.300070,
  lng: 112.671069,
  zoom: 18
};

// Hitung jarak Geodesic (Haversine formula) dalam meter antara 2 koordinat
export function calculateDistance(lat1, lon1, lat2, lon2) {
  if (lat1 == null || lon1 == null || lat2 == null || lon2 == null) return null;
  const R = 6371e3; // Radius bumi dalam meter
  const toRad = (deg) => (deg * Math.PI) / 180;
  const phi1 = toRad(lat1);
  const phi2 = toRad(lat2);
  const deltaPhi = toRad(lat2 - lat1);
  const deltaLambda = toRad(lon2 - lon1);

  const a =
    Math.sin(deltaPhi / 2) * Math.sin(deltaPhi / 2) +
    Math.cos(phi1) * Math.cos(phi2) * Math.sin(deltaLambda / 2) * Math.sin(deltaLambda / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c; // Hasil dalam meter
}

// Format representasi jarak ramah pengguna (meter atau kilometer)
export function formatDistance(distanceInMeters) {
  if (distanceInMeters == null || isNaN(distanceInMeters)) return '-';
  if (distanceInMeters < 1000) {
    return `${Math.round(distanceInMeters)}m`;
  }
  const km = distanceInMeters / 1000;
  return `${km < 10 ? km.toFixed(1) : Math.round(km)} km`;
}

// Estimasi waktu tempuh jalan kaki (kecepatan rata-rata ~4.5 km/jam = ~75 m/menit)
export function formatWalkTime(distanceInMeters) {
  if (distanceInMeters == null || isNaN(distanceInMeters)) return '-';
  const minutes = Math.round(distanceInMeters / 75);
  if (minutes <= 1) {
    if (distanceInMeters < 20) return "Tiba di lokasi";
    return "1 mnt jalan";
  }
  if (minutes < 60) {
    return `${minutes} mnt jalan`;
  }
  const hours = Math.floor(minutes / 60);
  const remMinutes = minutes % 60;
  return remMinutes > 0 ? `${hours} jam ${remMinutes} mnt jalan` : `${hours} jam jalan`;
}

// Path gambar fallback lokal (pastikan file ini ada di folder img/)
const DEFAULT_LOCAL_IMAGE = './img/IMG_20261206_150639_526.webp';

// Normalisasi URL gambar agar selalu mengarah ke folder lokal ./img/ (atau ./picture/)
export function normalizeImageUrl(url) {
  if (!url || typeof url !== 'string') {
    return DEFAULT_LOCAL_IMAGE;
  }

  let trimmed = url.trim().replace(/\\/g, '/');

  // Cegah akses URL eksternal https/http
  if (/^https?:\/\//i.test(trimmed)) {
    return DEFAULT_LOCAL_IMAGE;
  }

  // Perbaiki typo ".img/..." menjadi "./img/..."
  if (/^\.(img|picture)\//i.test(trimmed)) {
    return './' + trimmed.slice(1);
  }

  // Normalisasi path absolut lokal Windows (mis. F:/.../img/foto.webp)
  const localMatch = trimmed.match(/(?:^|\/)((?:img|picture)\/[^/?#]+)$/i);
  if (localMatch) {
    return './' + localMatch[1];
  }

  // Jika hanya nama file (mis. "foto.webp"), arahkan ke folder ./img/
  if (!trimmed.startsWith('./') && !trimmed.startsWith('/')) {
    return './img/' + trimmed;
  }

  return trimmed;
}

export const forestLocations = [
  {
    "id": "TK-14",
    "name": "Pohon Mahoni",
    "latinName": "Swietenia mahagoni",
    "family": "Meliaceae",
    "category": "flora",
    "badge": "Flora Unggulan",
    "lat": -7.300649505208326,
    "lng": 112.67022264048302,
    "height": "28 m",
    "age": "~38 Thn",
    "co2": "2.8 Ton/Thn",
    "description": "Pohon pelindung utama koridor barat Hutan Kota UNESA yang menyaring polusi udara Surabaya Barat, mereduksi suhu mikro hingga 3.2°C, dan menjadi kanopi utama bagi avifauna lokal Jalur Cinta.",
    "ecologyNotes": "Biji mahoni berasa sangat pahit namun kaya antioksidan flavonoid dan saponin, sering diteliti oleh civitas akademika FMIPA UNESA untuk obat herbal.",
    "imageUrl": "./img/IMG_20261206_153622_137.webp",
    "tags": [
      "Mahoni",
      "Peneduh",
      "Jalur Cinta Barat",
      "Konservasi"
    ]
  },
  {
    "id": "BP-02",
    "name": "Bambu Ori",
    "latinName": "Bambusa blumeana",
    "family": "Poaceae",
    "category": "flora",
    "badge": "Penjaga Tata Air",
    "lat": -7.300641903083929,
    "lng": 112.67147501786663,
    "height": "22 m",
    "age": "~25 Thn",
    "co2": "4.5 Ton/Thn",
    "description": "Rumpun bambu petung berdiameter batang hingga 18-20 cm. Akar rimpangnya yang rapat mengikat tanah lereng tanggul dan menjaga porositas air tanah di koridor timur.",
    "ecologyNotes": "Menghasilkan suara semilir alami (soundscape biophilic) saat tertiup angin dan menjadi habitat favorit berbagai serangga penyerbuk.",
    "imageUrl": "./img/IMG_20261206_154751_411.webp",
    "tags": [
      "Bambu Petung",
      "Konservasi Tanah",
      "Soundscape",
      "Porositas Air"
    ]
  },
  {
    "id": "FN-03",
    "name": "Kolam Ikan Nila & Biota Kolam Teratai",
    "latinName": "Oreochromis niloticus & Nymphaea",
    "family": "Cichlidae & Nymphaeaceae",
    "category": "fauna",
    "badge": "Ekosistem Perairan",
    "lat": -7.300811308920347,
    "lng": 112.67012467574372,
    "height": "Kedalaman 1.8 m",
    "age": "Terawat sejak 2005",
    "co2": "Siklus Rantai Air",
    "description": "Ekosistem perairan buatan yang asri, ditumbuhi ratusan rumpun teratai merah muda dan dihuni koloni ikan nila pemakan jentik nyamuk dan capung jarum air tawar.",
    "ecologyNotes": "Menjadi tempat istirahat burung raja udang (Alcedo atthis) saat berburu mangsa di pagi hari.",
    "imageUrl": "./img/IMG_20261206_153345_172.webp",
    "tags": [
      "Kolam Teratai",
      "Ikan Nila",
      "Capung",
      "Ekosistem Air"
    ]
  },
  {
    "id": "FS-01",
    "name": "Lab Merdeka Belajar Lingkungan",
    "latinName": "Eco-Science & Climate Station",
    "family": "Pusat Studi Lingkungan UNESA",
    "category": "facility",
    "badge": "Stasiun Riset",
    "lat": -7.300484248947025,
    "lng": 112.67132501617013,
    "height": "Gedung 2 Lantai",
    "age": "Didirikan 2018",
    "co2": "Monitoring Karbon",
    "description": "Pusat instrumentasi pengujian kualitas air, sensor serapan karbon mikrometeorologi, dan ruang kerja lapangan bagi mahasiswa program MBKM Lingkungan Hidup.",
    "ecologyNotes": "Dilengkapi stasiun cuaca otomatis (AWS) yang menyiarkan data suhu mikro, kelembaban, dan AQI secara real-time.",
    "imageUrl": "./img/IMG_20261206_150639_526.webp",
    "tags": [
      "Lab Lingkungan",
      "Stasiun Cuaca",
      "Riset MBKM",
      "Sensor Karbon"
    ]
  },
  {
    "id": "FS-02",
    "name": "Gazebo Edukasi Lingkungan",
    "latinName": "Amphitheater Eco-Pod",
    "family": "Fasilitas Komunal",
    "category": "facility",
    "badge": "Ruang Diskusi Terbuka",
    "lat": -7.300819485561821,
    "lng": 112.67115764431982,
    "height": "Bangunan Semi-Terbuka",
    "age": "Revitalisasi 2022",
    "co2": "Ramah Lingkungan",
    "description": "Pendopo kayu daur ulang yang dirancang sejuk dengan atap bambu, dikelilingi pepohonan rindang. Tempat favorit diskusi ilmiah mahasiswa dan istirahat para pegiat jalan santai.",
    "ecologyNotes": "Menggunakan penerangan tenaga surya (solar cell) 300W mandiri energi untuk malam hari.",
    "imageUrl": "./img/IMG_20261206_153455_345.webp",
    "tags": [
      "Gazebo",
      "Solar Cell",
      "Diskusi",
      "Jalur Cinta"
    ]
  },
  {
    "id": "FS-03",
    "name": "Portal Masuk Selatan Hutan Kota",
    "latinName": "South Arboretum Gateway",
    "family": "Akses Utama",
    "category": "facility",
    "badge": "Gerbang Selamat Datang",
    "lat": -7.3009213251490666,
    "lng": 112.67098144978362,
    "height": "Gapura Kayu Ulin",
    "age": "Akses Terpadu",
    "co2": "Papan Edukasi",
    "description": "Pintu masuk pejalan kaki dari arah Jalan Raya Kampus Lidah Wetan. Dilengkapi peta petunjuk titik pohon berkode QR serta papan etika konservasi kawasan.",
    "ecologyNotes": "Zona bebas kendaraan bermotor (zero emission walk path) untuk menjaga ketenangan habitat satwa liar.",
    "imageUrl": "./img/IMG_20261206_150639_526.webp",
    "tags": [
      "Gerbang Masuk",
      "QR Code",
      "Zero Emission",
      "Akses Pejalan"
    ]
  },
  {
    "id": "CUSTOM-1794833817971",
    "name": "Danau Goresan UNESA",
    "latinName": "Lacus Calami UNESA",
    "family": "Kawasan Tata Air & Retensi",
    "category": "facility",
    "badge": "Zona Konservasi Air",
    "lat": -7.300656107280875,
    "lng": 112.67004786311473,
    "height": "Kedalaman 2.5 m",
    "age": "Alami",
    "co2": "Pendingin Mikro",
    "description": "Titik perairan danau alami di sisi barat Hutan Kampus UNESA yang menjadi reservoir penampung air serta habitat capung dan unggas air.",
    "ecologyNotes": "Berfungsi penting menjaga tata air tanah kawasan arboretum barat.",
    "imageUrl": "./img/IMG_20261206_153345_172.webp",
    "tags": [
      "Danau Goresan UNESA",
      "facility",
      "Danau",
      "Air"
    ]
  },
  {
    "id": "CUSTOM-1794833903242",
    "name": "Spot Merak Hijau",
    "latinName": "Pavo muticus",
    "family": "Phasianidae",
    "category": "fauna",
    "badge": "Satwa Dilindungi",
    "lat": -7.300547370680943,
    "lng": 112.67047095956207,
    "height": "Panjang 1.8 - 2.5 m",
    "age": "Konservasi Terjaga",
    "co2": "Avifauna Langka",
    "description": "Area penangkaran dan konservasi Merak Hijau (Pavo muticus) dengan ekor bulu kipas zamrud keemasan yang menawan.",
    "ecologyNotes": "Satwa endemik dilindungi yang memerlukan ketenangan habitat vegetasi lebat.",
    "imageUrl": "./img/IMG_20261206_152817_871.webp",
    "tags": [
      "Spot Merak Hijau",
      "fauna",
      "Merak",
      "Satwa Langka"
    ]
  },
  {
    "id": "CUSTOM-1794833968113",
    "name": "Spot Ular Python",
    "latinName": "Pythonidae",
    "family": "Pythonidae",
    "category": "fauna",
    "badge": "Reptil Konservasi",
    "lat": -7.300437626486681,
    "lng": 112.67027716996233,
    "height": "Panjang 3-4 m",
    "age": "Terpantau",
    "co2": "Pengendali Hama Alami",
    "description": "Titik pengamatan dan konservasi reptil ular piton di koridor semak lembap hutan kampus.",
    "ecologyNotes": "Berperan sebagai predator puncak mikrokosmos yang menjaga populasi tikus pengerat tetap seimbang.",
    "imageUrl": "./img/IMG_20261206_153032_628.webp",
    "tags": [
      "Spot Ular Python",
      "fauna",
      "Reptil",
      "Piton"
    ]
  },
  {
    "id": "CUSTOM-1794834048194",
    "name": "Spot Iguana Hijau",
    "latinName": "Iguana iguana",
    "family": "Iguanidae",
    "category": "fauna",
    "badge": "Reptil Arboreal",
    "lat": -7.300510318543807,
    "lng": 112.67089928436272,
    "height": "Panjang 1.2 m",
    "age": "~6 Thn",
    "co2": "Eksplorasi Satwa",
    "description": "Area dahan pepohonan yang hangat terpapar sinar matahari pagi, sering menjadi tempat berjemur Iguana Hijau arboreal pemakan dedaunan muda dan buah liar.",
    "ecologyNotes": "Hewan berdarah dingin yang memanfaatkan suhu tajuk pohon untuk mengatur metabolisme tubuhnya.",
    "imageUrl": "./img/IMG_20261206_150829_291.webp",
    "tags": [
      "Spot Iguana Hijau",
      "fauna",
      "Iguana",
      "Reptil"
    ]
  },
  {
    "id": "CUSTOM-1794834199743",
    "name": "Spot Rusa Totol",
    "latinName": "Axis axis",
    "family": "Cervidae",
    "category": "fauna",
    "badge": "Satwa Herbivora Kampus",
    "lat": -7.300355163554219,
    "lng": 112.67087930177709,
    "height": "Tinggi Pundak 90 cm",
    "age": "Kelompok Binaan",
    "co2": "Herbivora Konservasi",
    "description": "Padang rumput dan naungan pohon tempat Rusa Totol (Axis axis) merumput. Memiliki totol putih khas di mantel cokelat keemasan yang sangat digemari civitas kampus.",
    "ecologyNotes": "Membantu mengendalikan vegetasi rumput bawah dan menjadi sarana edukasi konservasi satwa bagi mahasiswa dan pengunjung.",
    "imageUrl": "./img/IMG_20261206_150939_276.webp",
    "tags": [
      "Spot Rusa Totol",
      "fauna",
      "Rusa",
      "Herbivora"
    ]
  },
  {
    "id": "CUSTOM-1794834276528",
    "name": "Spot Rusa",
    "latinName": "Cervidae",
    "family": "Cervidae",
    "category": "fauna",
    "badge": "Penangkaran Edukasi",
    "lat": -7.30066260576716,
    "lng": 112.67082932431401,
    "height": "Tinggi 1-1.2 m",
    "age": "Binaan UNESA",
    "co2": "Edukasi Hayati",
    "description": "Zona enclosure edukasi rusa di Hutan Kampus UNESA, tempat interaksi pengamatan perilaku satwa cervidae dan pemeliharaan habitat ramah satwa.",
    "ecologyNotes": "Kawasan terbuka hijau yang tenang dan rindang untuk perlindungan satwa.",
    "imageUrl": "./img/IMG_20261206_150736_984.webp",
    "tags": [
      "Spot Rusa",
      "fauna",
      "Rusa Edukasi",
      "Cervidae"
    ]
  },
  {
    "id": "CUSTOM-1794834426368",
    "name": "Spot Ayam, Angsa, dan Kalkun",
    "latinName": "Gallus gallus, Anser anser, Meleagris gallopavo",
    "family": "Phasianidae & Anatidae",
    "category": "fauna",
    "badge": "Unggas Domestik Alami",
    "lat": -7.300766270815533,
    "lng": 112.67059751152752,
    "height": "Unggas 40-80 cm",
    "age": "Koloni Aktif",
    "co2": "Simbiosis Serangga",
    "description": "Area tanah gembur berumput tempat berkumpulnya kelompok unggas terpadu (angsa putih, kalkun, dan ayam hutan). Kerap terlihat mencari cacing dan biji-bijian jatuh.",
    "ecologyNotes": "Membantu aerasi tanah melalui aktivitas mengais dan mengontrol populasi serangga tanah secara alami.",
    "imageUrl": "./img/IMG_20261206_152642_557.webp",
    "tags": [
      "Spot Ayam, Angsa, dan Kalkun",
      "fauna",
      "Unggas",
      "Angsa",
      "Kalkun"
    ]
  },
  {
    "id": "CUSTOM-1794834611075",
    "name": "Pagupon Burung Dara",
    "latinName": "Columba livia",
    "family": "Columbidae",
    "category": "facility",
    "badge": "Habitat Avifauna",
    "lat": -7.300573528392451,
    "lng": 112.67023704918984,
    "height": "Tinggi Pagupon 4 m",
    "age": "Aktif Bersarang",
    "co2": "Bioindikator Komunal",
    "description": "Rumah kayu tradisional burung merpati (pagupon) bertingkat tinggi di bawah rindangnya pohon. Menjadi sarang puluhan burung dara jinak yang terbang bebas di udara kampus.",
    "ecologyNotes": "Merpati membantu penyebaran biji buah-buahan kecil di sekitar kawasan Hutan Kota UNESA.",
    "imageUrl": "./img/IMG_20261206_152903_811.webp",
    "tags": [
      "Pagupon Burung Dara",
      "fauna",
      "Merpati",
      "Pagupon"
    ]
  },
  {
    "id": "CUSTOM-1794834941282",
    "name": "Pohon Bintaro",
    "latinName": "Cerbera manghas",
    "family": "Apocynaceae",
    "category": "flora",
    "badge": "Pohon Peneduh & Bio-Pestisida",
    "lat": -7.300861761790223,
    "lng": 112.66987077687028,
    "height": "12-15 m",
    "age": "~15 Thn",
    "co2": "2.1 Ton/Thn",
    "description": "Pohon Bintaro yang kokoh dengan daun hijau tua mengkilap dan bunga putih harum. Buahnya yang berserat terkenal sebagai pengusir tikus alami dan bahan bakar bioenergi.",
    "ecologyNotes": "Getah dan biji mengandung glikosida cerberin, sangat efektif sebagai bio-pestisida ramah lingkungan jika diolah secara tepat.",
    "imageUrl": "./img/IMG_20261206_151954_408.webp",
    "tags": [
      "Pohon Bintaro",
      "flora",
      "Bintaro",
      "Peneduh",
      "Bio-Pestisida"
    ]
  },
  {
    "name": "Pohon Ki Serut",
    "latinName": "Streblus Asper",
    "category": "flora",
    "badge": "Spesies Baru",
    "lat": -7.301245,
    "lng": 112.671207,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796572093226",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_154047_772.webp",
    "tags": [
      "Pohon Ki Serut",
      "flora"
    ]
  },
  {
    "name": "Pohon Cemara",
    "latinName": "Casuaria Equisetifolia",
    "category": "flora",
    "badge": "Spesies Baru",
    "lat": -7.301137,
    "lng": 112.671322,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796572210254",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_154030_944.webp",
    "tags": [
      "Pohon Cemara",
      "flora"
    ]
  },
  {
    "name": "Tabebuya Kuning",
    "latinName": "Handroanthus Chrysanthus",
    "category": "flora",
    "badge": "Spesies Baru",
    "lat": -7.301069,
    "lng": 112.671519,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796572319517",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_154255_763.webp",
    "tags": [
      "Tabebuya Kuning",
      "flora"
    ]
  },
  {
    "name": "Tabebuya Ungu",
    "latinName": "Handreanthus Impetiginosus",
    "category": "flora",
    "badge": "Spesies Baru",
    "lat": -7.301072,
    "lng": 112.671553,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796572363701",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_154244_129.webp",
    "tags": [
      "Tabebuya Ungu",
      "flora"
    ]
  },
  {
    "name": "Pohon Anting Putri",
    "latinName": "Wrighita religiosa",
    "category": "flora",
    "badge": "Spesies Baru",
    "lat": -7.301064,
    "lng": 112.671609,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796572410219",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_154228_598.webp",
    "tags": [
      "Pohon Anting Putri",
      "flora"
    ]
  },
  {
    "name": "Ayam Kate",
    "latinName": "Gallus gallus domesticus",
    "category": "fauna",
    "badge": "Spesies Baru",
    "lat": -7.30087,
    "lng": 112.67159,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796572488949",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_154352_174.webp",
    "tags": [
      "Ayam Kate",
      "fauna"
    ]
  },
  {
    "name": "Pohon Sawo Hijau",
    "latinName": "Chrysophyllum Cainito",
    "category": "flora",
    "badge": "Spesies Baru",
    "lat": -7.300872,
    "lng": 112.671645,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796572533183",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_154340_439.webp",
    "tags": [
      "Pohon Sawo Hijau",
      "flora"
    ]
  },
  {
    "name": "Pohon Nangka",
    "latinName": "Artocarpus heterophyllus",
    "category": "flora",
    "badge": "Spesies Baru",
    "lat": -7.300745,
    "lng": 112.67159,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796572581409",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_154408_025.webp",
    "tags": [
      "Pohon Nangka",
      "flora"
    ]
  },
  {
    "name": "Pohon Lamtoro",
    "latinName": "Leucacaena Leucocphala",
    "category": "flora",
    "badge": "Spesies Baru",
    "lat": -7.300544,
    "lng": 112.671472,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796572658982",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_154653_227.webp",
    "tags": [
      "Pohon Lamtoro",
      "flora"
    ]
  },
  {
    "name": "Pohon Bakau Kurap",
    "latinName": "Rhizophora mucronata",
    "category": "flora",
    "badge": "Spesies Baru",
    "lat": -7.300602,
    "lng": 112.671736,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796572845823",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_155121_383.webp",
    "tags": [
      "Pohon Bakau Kurap",
      "flora"
    ]
  },
  {
    "name": "Pohon Melinjo",
    "latinName": "Gnetum gnemon",
    "category": "flora",
    "badge": "Spesies Baru",
    "lat": -7.300605,
    "lng": 112.671765,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796572871568",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_155100_305.webp",
    "tags": [
      "Pohon Melinjo",
      "flora"
    ]
  },
  {
    "name": "Pohon Akasia",
    "latinName": "Acacia mangium",
    "category": "flora",
    "badge": "Spesies Baru",
    "lat": -7.300589,
    "lng": 112.671943,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796572963651",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_155140_988.webp",
    "tags": [
      "Pohon Akasia",
      "flora"
    ]
  },
  {
    "name": "Pohon Buah Mojo",
    "latinName": "Aegle marmelos",
    "category": "flora",
    "badge": "Spesies Baru",
    "lat": -7.300596,
    "lng": 112.672016,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796573039097",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_155945_031.webp",
    "tags": [
      "Pohon Buah Mojo",
      "flora"
    ]
  },
  {
    "name": "Kolam Ikan",
    "latinName": "",
    "category": "facility",
    "badge": "Spesies Baru",
    "lat": -7.300407,
    "lng": 112.672046,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796573082568",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_144458_690.webp",
    "tags": [
      "Kolam Ikan",
      "facility"
    ]
  },
  {
    "name": "Bunga Kertas",
    "latinName": "Bougainvillea spectabilis",
    "category": "flora",
    "badge": "Spesies Baru",
    "lat": -7.300289,
    "lng": 112.671894,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796573116082",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_155750_050.webp",
    "tags": [
      "Bunga Kertas",
      "flora"
    ]
  },
  {
    "name": "Pohon Spatugea",
    "latinName": "Spathedea campanulata",
    "category": "flora",
    "badge": "Spesies Baru",
    "lat": -7.300128,
    "lng": 112.672059,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796573165256",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_155555_799.webp",
    "tags": [
      "Pohon Spatugea",
      "flora"
    ]
  },
  {
    "name": "Bambu Kuning",
    "latinName": "Bambusa vulgaris",
    "category": "flora",
    "badge": "Spesies Baru",
    "lat": -7.300483,
    "lng": 112.672116,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796573205055",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_155629_052.webp",
    "tags": [
      "Bambu Kuning",
      "flora"
    ]
  },
  {
    "name": "Pohon Akasia",
    "latinName": "Acacia mangium",
    "category": "flora",
    "badge": "Spesies Baru",
    "lat": -7.300525,
    "lng": 112.672098,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796573258055",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_160008_798.webp",
    "tags": [
      "Pohon Akasia",
      "flora"
    ]
  },
  {
    "name": "Pohon Mimba",
    "latinName": "Azadirachta indica",
    "category": "flora",
    "badge": "Spesies Baru",
    "lat": -7.30056,
    "lng": 112.672091,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796573294889",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_155921_987.webp",
    "tags": [
      "Pohon Mimba",
      "flora"
    ]
  },
  {
    "name": "Pohon Angsana",
    "latinName": "Pterocarpus indicus",
    "category": "flora",
    "badge": "Spesies Baru",
    "lat": -7.301256,
    "lng": 112.671281,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796573380326",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_152036_432.webp",
    "tags": [
      "Pohon Angsana",
      "flora"
    ]
  },
  {
    "name": "Pohon Pulai",
    "latinName": "Diospyros blancoi",
    "category": "flora",
    "badge": "Spesies Baru",
    "lat": -7.301175,
    "lng": 112.670945,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796573426902",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_154529_183.webp",
    "tags": [
      "Pohon Pulai",
      "flora"
    ]
  },
  {
    "name": "Pohon Flamboyan",
    "latinName": "Delonix regia",
    "category": "flora",
    "badge": "Spesies Baru",
    "lat": -7.301183,
    "lng": 112.671356,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796573503166",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_154148_871.webp",
    "tags": [
      "Pohon Flamboyan",
      "flora"
    ]
  },
  {
    "name": "Pohon Baobab",
    "latinName": "Adansonia digitata",
    "category": "flora",
    "badge": "Spesies Baru",
    "lat": -7.301197,
    "lng": 112.671395,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796573536765",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_151801_747.webp",
    "tags": [
      "Pohon Baobab",
      "flora"
    ]
  },
  {
    "name": "Monumen Pancasila",
    "latinName": "",
    "category": "facility",
    "badge": "Spesies Baru",
    "lat": -7.301117,
    "lng": 112.671085,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796573611830",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_154000_392.webp",
    "tags": [
      "Monumen Pancasila",
      "facility"
    ]
  },
  {
    "name": "Pohon Glodok Tiang",
    "latinName": "Polyathia longifolia",
    "category": "flora",
    "badge": "Spesies Baru",
    "lat": -7.300944,
    "lng": 112.670625,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796573656778",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_153844_093.webp",
    "tags": [
      "Pohon Glodok Tiang",
      "flora"
    ]
  },
  {
    "name": "Pohon Randu",
    "latinName": "Ceiba pentandra",
    "category": "flora",
    "badge": "Spesies Baru",
    "lat": -7.30097,
    "lng": 112.670508,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796573685970",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_153817_022.webp",
    "tags": [
      "Pohon Randu",
      "flora"
    ]
  },
  {
    "name": "Tempat Rehat",
    "latinName": "",
    "category": "facility",
    "badge": "Spesies Baru",
    "lat": -7.300959,
    "lng": 112.670324,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796573726131",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_153728_498.webp",
    "tags": [
      "Tempat Rehat",
      "facility"
    ]
  },
  {
    "name": "Pohon Trembesi",
    "latinName": "Samanea saman",
    "category": "flora",
    "badge": "Spesies Baru",
    "lat": -7.300599,
    "lng": 112.670295,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796573841183",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_153556_693.webp",
    "tags": [
      "Pohon Trembesi",
      "flora"
    ]
  },
  {
    "name": "Pohon Flamboyan",
    "latinName": "Delonix regia",
    "category": "flora",
    "badge": "Spesies Baru",
    "lat": -7.3006,
    "lng": 112.669856,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796573909079",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_153322_342.webp",
    "tags": [
      "Pohon Flamboyan",
      "flora"
    ]
  },
  {
    "name": "Pagupon Burung Dara",
    "latinName": "",
    "category": "facility",
    "badge": "Spesies Baru",
    "lat": -7.300602,
    "lng": 112.669744,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796573933003",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_153228_423.webp",
    "tags": [
      "Pagupon Burung Dara",
      "facility"
    ]
  },
  {
    "name": "Outdoor GYM",
    "latinName": "",
    "category": "facility",
    "badge": "Spesies Baru",
    "lat": -7.30058,
    "lng": 112.670103,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796573978381",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_153108_044.webp",
    "tags": [
      "Outdoor GYM",
      "facility"
    ]
  },
  {
    "name": "Tabebuya Kuning",
    "latinName": "Handroanthus chrysotrichus",
    "category": "flora",
    "badge": "Spesies Baru",
    "lat": -7.300526,
    "lng": 112.670387,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796574052243",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_152943_065.webp",
    "tags": [
      "Tabebuya Kuning",
      "flora"
    ]
  },
  {
    "name": "Pohon Kelapa Gading",
    "latinName": "Cocos nucifera var. edurnea",
    "category": "flora",
    "badge": "Spesies Baru",
    "lat": -7.300449,
    "lng": 112.67051,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796574144363",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_152833_344.webp",
    "tags": [
      "Pohon Kelapa Gading",
      "flora"
    ]
  },
  {
    "name": "Pohon Mangga Gadung",
    "latinName": "Mangifera indicia",
    "category": "flora",
    "badge": "Spesies Baru",
    "lat": -7.300452,
    "lng": 112.670604,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796574198992",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_152622_430.webp",
    "tags": [
      "Pohon Mangga Gadung",
      "flora"
    ]
  },
  {
    "name": "Pohon Mangga Manalagi",
    "latinName": "Mangifera indica",
    "category": "flora",
    "badge": "Spesies Baru",
    "lat": -7.300382,
    "lng": 112.670661,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796574246591",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_152601_485.webp",
    "tags": [
      "Pohon Mangga Manalagi",
      "flora"
    ]
  },
  {
    "name": "Pohon Murbei",
    "latinName": "Morus alba",
    "category": "flora",
    "badge": "Spesies Baru",
    "lat": -7.300296,
    "lng": 112.670692,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796574271438",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_152533_301.webp",
    "tags": [
      "Pohon Murbei",
      "flora"
    ]
  },
  {
    "name": "Pohon Kelor",
    "latinName": "Moringa oleifera",
    "category": "flora",
    "badge": "Spesies Baru",
    "lat": -7.299959,
    "lng": 112.670942,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796574329407",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_151536_073.webp",
    "tags": [
      "Pohon Kelor",
      "flora"
    ]
  },
  {
    "name": "Pohon Nangka Merah",
    "latinName": "Artocarpus heterophyllus",
    "category": "flora",
    "badge": "Spesies Baru",
    "lat": -7.299902,
    "lng": 112.670934,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796574364534",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_151142_040.webp",
    "tags": [
      "Pohon Nangka Merah",
      "flora"
    ]
  },
  {
    "name": "Pohon Plum Manilo",
    "latinName": "Flacourtia inermis",
    "category": "flora",
    "badge": "Spesies Baru",
    "lat": -7.299833,
    "lng": 112.670842,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796574400515",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_151229_205.webp",
    "tags": [
      "Pohon Plum Manilo",
      "flora"
    ]
  },
  {
    "name": "Pohon Kenanga",
    "latinName": "Cananga odorata",
    "category": "flora",
    "badge": "Spesies Baru",
    "lat": -7.299859,
    "lng": 112.670825,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796574428324",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_151154_780.webp",
    "tags": [
      "Pohon Kenanga",
      "flora"
    ]
  },
  {
    "name": "Pohon Delima",
    "latinName": "Punica granatum",
    "category": "flora",
    "badge": "Spesies Baru",
    "lat": -7.299778,
    "lng": 112.670861,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796574464963",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_151411_534.webp",
    "tags": [
      "Pohon Delima",
      "flora"
    ]
  },
  {
    "name": "Pohon Jeruk Limau",
    "latinName": "Citrus amblyecarpa",
    "category": "flora",
    "badge": "Spesies Baru",
    "lat": -7.299665,
    "lng": 112.670699,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796574506058",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_151314_929.webp",
    "tags": [
      "Pohon Jeruk Limau",
      "flora"
    ]
  },
  {
    "name": "Pohon Bintaro",
    "latinName": "Cerbera manghas",
    "category": "flora",
    "badge": "Spesies Baru",
    "lat": -7.299722,
    "lng": 112.671084,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796574553016",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_152101_093.webp",
    "tags": [
      "Pohon Bintaro",
      "flora"
    ]
  },
  {
    "name": "Pohon Angsana",
    "latinName": "Pterocarpus indiscus",
    "category": "flora",
    "badge": "Spesies Baru",
    "lat": -7.299549,
    "lng": 112.671058,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796574580969",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_152036_432.webp",
    "tags": [
      "Pohon Angsana",
      "flora"
    ]
  },
  {
    "name": "Pohon Bambu Ori",
    "latinName": "Bambusa arundinacea",
    "category": "flora",
    "badge": "Spesies Baru",
    "lat": -7.29976,
    "lng": 112.671347,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796574615983",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_154751_411.webp",
    "tags": [
      "Pohon Bambu Ori",
      "flora"
    ]
  },
  {
    "name": "Pohon Waru",
    "latinName": "Hibiscus tiliaceus",
    "category": "flora",
    "badge": "Spesies Baru",
    "lat": -7.299781,
    "lng": 112.671377,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796574681176",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_151844_103.webp",
    "tags": [
      "Pohon Waru",
      "flora"
    ]
  },
  {
    "name": "Pohon Sengon",
    "latinName": "Falcataria moluccana",
    "category": "flora",
    "badge": "Spesies Baru",
    "lat": -7.29991,
    "lng": 112.671564,
    "height": "15 m",
    "age": "~10 Thn",
    "co2": "1.5 Ton/Thn",
    "description": "Deskripsi titik observasi baru di Hutan Kampus UNESA.",
    "id": "CUSTOM-1796574712335",
    "distance": "100m",
    "walkTime": "2 mnt jalan",
    "imageUrl": "./img/IMG_20261206_151825_151.webp",
    "tags": [
      "Pohon Sengon",
      "flora"
    ]
  }
];

export const jalurCintaCoordinates = [
  [-7.300880, 112.670979],
  [-7.300520, 112.670619],
  [-7.300070, 112.670439],
  [-7.299665, 112.670619],
  [-7.299440, 112.670934],
  [-7.299620, 112.671114],
  [-7.299440, 112.671339],
  [-7.299665, 112.671699],
  [-7.300070, 112.671834],
  [-7.300520, 112.671519],
  [-7.300880, 112.670979]
];

// Attach ke window object agar langsung terbaca di browser tanpa bundling
if (typeof window !== 'undefined') {
  window.campusCenter = campusCenter;
  window.forestLocations = forestLocations;
  window.jalurCintaCoordinates = jalurCintaCoordinates;
  window.calculateDistance = calculateDistance;
  window.formatDistance = formatDistance;
  window.formatWalkTime = formatWalkTime;
  window.normalizeImageUrl = normalizeImageUrl;
}