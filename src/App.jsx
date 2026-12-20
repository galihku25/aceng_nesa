/**
 * App.jsx
 * Root Application Hutan Kota UNESA Explorer & Ranger AI
 * Terintegrasi Sensor GPS Device Real-Time, Dynamic Distance & Walk-Time, Auto-Save LocalStorage
 */

import {
  forestLocations as defaultLocations,
  campusCenter as defaultCampusCenter,
  jalurCintaCoordinates as defaultTrail,
  calculateDistance,
  formatDistance,
  formatWalkTime,
  normalizeImageUrl
} from './data/forestLocations.js';

import { Navbar } from './components/Navbar.jsx';
import { CampusMap } from './components/CampusMap.jsx';
import { PinDetailCard } from './components/PinDetailCard.jsx';
import { RangerChatbot } from './components/RangerChatbot.jsx';
import { FilterLegend } from './components/FilterLegend.jsx';
import { ProximityAlert } from './components/ProximityAlert.jsx';
import { CoordinateManagerModal } from './components/CoordinateManagerModal.jsx';

const STORAGE_KEY = 'unesa_forest_locations_v5';

function getInitialLocations() {
  const fallback = (typeof defaultLocations !== 'undefined' && defaultLocations.length)
    ? defaultLocations
    : (window.forestLocations || []);
  const defaultById = new Map(fallback.map(item => [item.id, item]));
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map(loc => {
          const def = defaultById.get(loc.id);
          const nextImg = def ? def.imageUrl : loc.imageUrl;
          return {
            ...loc,
            imageUrl: typeof normalizeImageUrl === 'function' ? normalizeImageUrl(nextImg) : nextImg
          };
        });
      }
    }
  } catch (err) {
    console.warn("Gagal membaca dari localStorage:", err);
  }
  return fallback;
}

export function App() {
  const initialLocs = React.useMemo(getInitialLocations, []);
  const initialCenter = defaultCampusCenter || window.campusCenter || { lat: -7.300070, lng: 112.671069, zoom: 18 };
  const initialTrail = defaultTrail || window.jalurCintaCoordinates || [];
  const knowledgeFunc = window.findBestAnswer;
  const suggestions = window.quickSuggestions || [];

  // State Utama Aplikasi (default bersih agar tidak menutupi peta saat dibuka di desktop/mobile)
  const [locations, setLocations] = React.useState(initialLocs);
  const [selectedPin, setSelectedPin] = React.useState(null);
  const [activeFilter, setActiveFilter] = React.useState('all');
  const [searchTerm, setSearchTerm] = React.useState('');
  
  // Real-time GPS Location State
  const [userLocation, setUserLocation] = React.useState(null); // { lat, lng, accuracy }
  const [gpsStatus, setGpsStatus] = React.useState('searching'); // 'searching' | 'connected' | 'denied' | 'unavailable'
  const [isFollowingUser, setIsFollowingUser] = React.useState(false);
  const [proximitySpot, setProximitySpot] = React.useState(null);
  const dismissedSpotIdRef = React.useRef(null);

  const [isChatOpen, setIsChatOpen] = React.useState(false);
  const [isCoordModalOpen, setIsCoordModalOpen] = React.useState(false);
  const [clickedCoordForNewPin, setClickedCoordForNewPin] = React.useState(null);
  const [soundscapeActive, setSoundscapeActive] = React.useState(false);

  // Web Audio API Synthesizer untuk Soundscape Biophilic (Kicau Burung & Semilir Angin Hutan)
  const audioContextRef = React.useRef(null);
  const soundNodesRef = React.useRef([]);

  // Integrasi Geolocation API (watchPosition) untuk live GPS device
  React.useEffect(() => {
    if (!navigator.geolocation) {
      setGpsStatus('unavailable');
      return;
    }

    setGpsStatus('searching');

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        setUserLocation({
          lat: latitude,
          lng: longitude,
          accuracy: accuracy || 10
        });
        setGpsStatus('connected');
      },
      (error) => {
        console.warn("Geolocation watchPosition error:", error.code, error.message);
        if (error.code === error.PERMISSION_DENIED) {
          setGpsStatus('denied');
        } else {
          setGpsStatus('unavailable');
        }
      },
      {
        enableHighAccuracy: true,
        maximumAge: 3000,
        timeout: 15000
      }
    );

    return () => {
      navigator.geolocation.clearWatch(watchId);
    };
  }, []);

  // Update Proximity Spot secara dinamis berdasarkan posisi GPS user terdekat
  React.useEffect(() => {
    if (!locations || locations.length === 0) return;

    const calcFn = typeof calculateDistance === 'function' ? calculateDistance : window.calculateDistance;
    const fmtFn = typeof formatDistance === 'function' ? formatDistance : window.formatDistance;
    const walkFn = typeof formatWalkTime === 'function' ? formatWalkTime : window.formatWalkTime;

    if (userLocation && typeof calcFn === 'function') {
      let closest = null;
      let minDistance = Infinity;

      for (const loc of locations) {
        const dist = calcFn(userLocation.lat, userLocation.lng, loc.lat, loc.lng);
        if (dist < minDistance) {
          minDistance = dist;
          closest = {
            ...loc,
            dynamicDistanceMeters: dist,
            dynamicDistanceText: typeof fmtFn === 'function' ? fmtFn(dist) : `${Math.round(dist)}m`,
            dynamicWalkTimeText: typeof walkFn === 'function' ? walkFn(dist) : `${Math.round(dist / 75)} mnt jalan`
          };
        }
      }

      // Reset tracker dismiss jika pengguna menjauh (> 180m) dari spot yang sebelumnya ditutup
      if (dismissedSpotIdRef.current) {
        const dismissedSpot = locations.find(l => l.id === dismissedSpotIdRef.current);
        if (dismissedSpot) {
          const dToDismissed = calcFn(userLocation.lat, userLocation.lng, dismissedSpot.lat, dismissedSpot.lng);
          if (dToDismissed > 180) {
            dismissedSpotIdRef.current = null;
          }
        } else {
          dismissedSpotIdRef.current = null;
        }
      }

      // Jika user berada dalam jangkauan 150 meter dari spot terdekat dan belum di-dismiss, picu banner proximity
      if (closest && minDistance <= 150 && dismissedSpotIdRef.current !== closest.id) {
        setProximitySpot(closest);
      }
    } else {
      // Jika GPS belum tersambung, gunakan spot pertama sebagai sampel awal jika belum di-dismiss
      if (!proximitySpot && locations[0] && dismissedSpotIdRef.current !== locations[0].id) {
        setProximitySpot(locations[0]);
      }
    }
  }, [userLocation, locations]);

  // Handler update titik & simpan ke LocalStorage otomatis
  const handleUpdateLocations = (newLocs) => {
    setLocations(newLocs);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newLocs));
    } catch (err) {
      console.warn("Gagal menyimpan ke localStorage:", err);
    }
  };

  const handleResetToDefault = () => {
    if (confirm(`Reset seluruh titik koordinat ke data bawaan kampus (${defaultLocations.length || 62} titik)?`)) {
      const fallback = defaultLocations || window.forestLocations || [];
      setLocations(fallback);
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch (err) {}
      window.showAppToast?.("Data berhasil direset ke daftar resmi bawaan.", "success");
    }
  };

  const handleImportJSON = (jsonString) => {
    try {
      const parsed = JSON.parse(jsonString);
      if (Array.isArray(parsed) && parsed.length > 0) {
        handleUpdateLocations(parsed);
        window.showAppToast?.(`Berhasil mengimpor ${parsed.length} titik koordinat!`, "success");
        return true;
      } else {
        window.showAppToast?.("Format JSON tidak valid: Harus berupa Array data [...]", "error");
        return false;
      }
    } catch (err) {
      window.showAppToast?.("Gagal memproses JSON: " + err.message, "error");
      return false;
    }
  };

  const toggleSoundscape = () => {
    if (soundscapeActive) {
      if (audioContextRef.current) {
        audioContextRef.current.close();
        audioContextRef.current = null;
      }
      soundNodesRef.current = [];
      setSoundscapeActive(false);
    } else {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        const ctx = new AudioCtx();
        audioContextRef.current = ctx;

        const bufferSize = ctx.sampleRate * 2;
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          output[i] = Math.random() * 2 - 1;
        }

        const whiteNoise = ctx.createBufferSource();
        whiteNoise.buffer = noiseBuffer;
        whiteNoise.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 450;
        filter.Q.value = 1.2;

        const gainNode = ctx.createGain();
        gainNode.gain.value = 0.04;

        whiteNoise.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(ctx.destination);
        whiteNoise.start();

        soundNodesRef.current.push(whiteNoise);
        setSoundscapeActive(true);
      } catch (err) {
        console.warn("Audio Context tidak dapat diinisialisasi otomatis:", err);
      }
    }
  };

  // Helper window functions untuk interaksi antar Leaflet dan UI React
  React.useEffect(() => {
    window.selectLocationById = (id) => {
      const found = locations.find(l => l.id === id);
      if (found) {
        setSelectedPin(found);
      }
    };

    window.copyToClipboard = (text, customMsg) => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text);
        window.showAppToast?.(customMsg || `Koordinat ${text} berhasil disalin!`, "success");
      }
    };

    window.triggerAddPinWithCoord = (lat, lng) => {
      setClickedCoordForNewPin({ lat, lng });
      setIsCoordModalOpen(true);
    };
  }, [locations]);

  const handleAskRangerAboutPin = (customPrompt) => {
    setIsChatOpen(true);
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      setSelectedPin(null);
    }
  };

  // Pintasan keyboard: Tekan Escape untuk menutup kartu / modal / chatbot
  React.useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (isCoordModalOpen) {
          setIsCoordModalOpen(false);
        } else if (selectedPin) {
          setSelectedPin(null);
        } else if (isChatOpen) {
          setIsChatOpen(false);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCoordModalOpen, selectedPin, isChatOpen]);

  return (
    <div className="relative w-full h-full overflow-hidden bg-surface text-on-surface font-body-md select-none flex flex-col">
      
      {/* 1. Header Navigasi Atas */}
      <Navbar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        activeFilter={activeFilter}
        setActiveFilter={setActiveFilter}
        soundscapeActive={soundscapeActive}
        toggleSoundscape={toggleSoundscape}
        onOpenCoordinateModal={() => setIsCoordModalOpen(true)}
        onOpenChat={() => setIsChatOpen(!isChatOpen)}
        isChatOpen={isChatOpen}
        locations={locations}
        userLocation={userLocation}
        gpsStatus={gpsStatus}
        onRecenterToUser={() => {
          if (userLocation) {
            window.mapInstance?.flyTo([userLocation.lat, userLocation.lng], 19);
          } else {
            window.showAppToast?.("Sinyal GPS belum tersambung atau izin lokasi belum diberikan di browser.", "warning");
          }
        }}
      />

      {/* 2. Main Map Canvas (Terintegrasi Leaflet & Koordinat Nyata & GPS Tracker) */}
      <main className="relative z-10 flex-1 w-full min-h-0 overflow-hidden">
        <CampusMap
          locations={locations}
          selectedPin={selectedPin}
          onSelectPin={(pin) => {
            setSelectedPin(pin);
            setProximitySpot(pin);
          }}
          activeFilter={activeFilter}
          searchTerm={searchTerm}
          campusCenter={initialCenter}
          jalurCintaCoordinates={initialTrail}
          userLocation={userLocation}
          isFollowingUser={isFollowingUser}
          onToggleFollowUser={() => setIsFollowingUser(prev => !prev)}
          gpsStatus={gpsStatus}
          onMapClickCoordinate={(lat, lng) => {}}
          isChatOpen={isChatOpen}
        />

        {/* Filter Ekosistem di Sudut Kiri Bawah Map Canvas */}
        <FilterLegend
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
          locations={locations}
          onOpenCoordinateModal={() => setIsCoordModalOpen(true)}
        />

        {/* 3. Proximity Toast Alert (Deteksi Lokasi Terdekat dengan Jarak Dinamis) */}
        <ProximityAlert
          spot={proximitySpot}
          onViewDetail={(spot) => setSelectedPin(spot)}
          onDismiss={() => {
            if (proximitySpot) dismissedSpotIdRef.current = proximitySpot.id;
            setProximitySpot(null);
          }}
          userLocation={userLocation}
        />

        {/* 4. Slide-over Detail Spesimen yang Diklik di Peta */}
        <PinDetailCard
          pin={selectedPin}
          onClose={() => setSelectedPin(null)}
          onAskRanger={handleAskRangerAboutPin}
          userLocation={userLocation}
        />

        {/* 5. Ranger AI Chatbot Edukasi Hutan Kampus */}
        <RangerChatbot
          isOpen={isChatOpen}
          onClose={() => setIsChatOpen(false)}
          activePin={selectedPin}
          onClearActivePin={() => setSelectedPin(null)}
          findBestAnswer={findBestAnswer}
          quickSuggestions={quickSuggestions}
          locations={locations}
        />
      </main>

      {/* 7. Modal Pengelola & Penyesuai Titik Koordinat (Auto-Save & Impor JSON) */}
      <CoordinateManagerModal
        isOpen={isCoordModalOpen}
        onClose={() => {
          setIsCoordModalOpen(false);
          setClickedCoordForNewPin(null);
        }}
        locations={locations}
        onUpdateLocations={handleUpdateLocations}
        onResetToDefault={handleResetToDefault}
        onImportJSON={handleImportJSON}
        initialNewCoord={clickedCoordForNewPin}
        userLocation={userLocation}
      />

      {/* 8. Footer Status Bar Minimalis */}
      <footer className="hidden sm:flex fixed bottom-1.5 sm:bottom-2 inset-x-0 z-20 pointer-events-none px-6">
        <div className="max-w-[1720px] mx-auto w-full flex items-center justify-between text-[11px] text-on-surface-variant font-label-sm">
          <div className="flex items-center gap-2 bg-surface-container-high/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/5 pointer-events-auto">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
            <span>Hutan Kota Universitas Negeri Surabaya • Grid Sensor Spasial Dinamis</span>
          </div>
          <div className="hidden sm:flex items-center gap-3 bg-surface-container-high/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/5 pointer-events-auto">
            <span>Koordinat Pusat: -7.300070, 112.671069</span>
            <span>•</span>
            <span>Pusat Studi Lingkungan UNESA</span>
          </div>
        </div>
      </footer>

    </div>
  );
}

if (typeof window !== 'undefined') {
  window.App = App;
}