/**
 * Navbar.jsx
 * Header Navigasi Atas Hutan Kota UNESA Explorer
 * Dilengkapi Search Bar Cerdas, Filter Rute Ekosistem, Status GPS Sensor Spasial Dinamis, & Kontrol Ambien
 */

export function Navbar({
  searchTerm,
  setSearchTerm,
  activeFilter,
  setActiveFilter,
  soundscapeActive,
  toggleSoundscape,
  onOpenCoordinateModal,
  onOpenChat,
  isChatOpen,
  locations = [],
  userLocation = null,
  gpsStatus = 'searching',
  onRecenterToUser
}) {
  const [showSearchDropdown, setShowSearchDropdown] = React.useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = React.useState(false);

  // Filter pencarian instan
  const searchResults = React.useMemo(() => {
    if (!searchTerm || searchTerm.trim().length === 0) return [];
    const term = searchTerm.toLowerCase();
    return locations.filter(loc => 
      loc.name.toLowerCase().includes(term) ||
      (loc.latinName && loc.latinName.toLowerCase().includes(term)) ||
      (loc.tags && loc.tags.some(tag => tag.toLowerCase().includes(term)))
    ).slice(0, 5);
  }, [searchTerm, locations]);

  return (
    <header className="relative z-40 w-full shrink-0 bg-surface-container-high/95 backdrop-blur-2xl border-b border-white/10 shadow-md">
      <div className="w-full max-w-[1720px] mx-auto px-2.5 sm:px-4 md:px-5 h-13 sm:h-15 md:h-16 flex items-center justify-between gap-2.5 sm:gap-4 overflow-x-auto no-scrollbar touch-pan-x scroll-smooth">
        
        {/* Left: Brand Identity & Subtitle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0 min-w-0">
          <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 md:w-11 md:h-11 rounded-xl bg-surface-container-highest/90 shadow-[0_0_16px_rgba(16,185,129,0.3)] text-primary border border-primary/20 shrink-0">
            <span className="material-symbols-outlined text-[20px] sm:text-[24px] md:text-[26px]">forest</span>
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-headline-sm text-[13px] sm:text-[16px] md:text-[19px] text-on-surface font-bold tracking-tight flex items-center gap-1.5 sm:gap-2 leading-tight">
              <span className="truncate">A.C.E.N.G-NESA</span>
              <span className="text-primary text-[8px] sm:text-[10px] uppercase px-1.5 sm:px-2 py-0.5 rounded bg-surface-container-lowest font-semibold tracking-wider border border-primary/20 shrink-0">
                Ecology Guide
              </span>
            </span>
            <span className="font-scientific-md text-on-surface-variant text-[10px] sm:text-xs leading-none hidden sm:block mt-0.5">
              AI Chat Ecology Navigation Guide of UNESA
            </span>
          </div>
        </div>

        {/* Center: Search Bar & Filter Navigation */}
        <div className="hidden lg:flex items-center gap-4 flex-1 max-w-2xl mx-2">
          {/* Search Box */}
          <div className="relative flex-1">
            <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
              search
            </span>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setShowSearchDropdown(true);
              }}
              onFocus={() => setShowSearchDropdown(true)}
              placeholder="Cari flora, fauna, atau titik spot..."
              className="w-full h-10 pl-10 pr-9 bg-surface-container-lowest/80 rounded-full font-body-sm text-[13px] text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:ring-1 focus:ring-primary shadow-inner border border-white/5"
            />
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface"
              >
                <span className="material-symbols-outlined text-[16px]">close</span>
              </button>
            )}

            {/* Live Search Suggestion Dropdown */}
            {showSearchDropdown && searchResults.length > 0 && (
              <div className="absolute top-12 inset-x-0 bg-surface-container-high/95 backdrop-blur-2xl rounded-2xl shadow-2xl border border-primary/20 overflow-hidden py-2 z-50 animate-fadeIn">
                <div className="px-3 py-1 text-[11px] font-label-sm text-primary font-bold uppercase tracking-wider">
                  Hasil Pencarian ({searchResults.length})
                </div>
                {searchResults.map(item => (
                  <div
                    key={item.id}
                    onClick={() => {
                      if (window.selectLocationById) {
                        window.selectLocationById(item.id);
                      }
                      setShowSearchDropdown(false);
                    }}
                    className="px-3.5 py-2 hover:bg-surface-container-highest cursor-pointer flex items-center justify-between gap-2 transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className={`w-2 h-2 rounded-full ${
                        item.category === 'flora' ? 'bg-primary' :
                        item.category === 'fauna' ? 'bg-tertiary' : 'bg-secondary'
                      }`}></span>
                      <div className="flex flex-col">
                        <span className="text-[13px] font-medium text-on-surface">{item.name}</span>
                        <span className="text-[11px] text-on-surface-variant italic">{item.latinName}</span>
                      </div>
                    </div>
                    <span className="text-[10.5px] px-2 py-0.5 rounded-full bg-surface-container text-on-surface-variant">
                      {item.category.toUpperCase()}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick Filter Pill Buttons */}
          <nav className="flex items-center gap-1 bg-surface-container-lowest/70 p-1 rounded-full shrink-0 border border-white/5">
            {[
              { id: 'all', label: 'Semua' },
              { id: 'flora', label: 'Flora' },
              { id: 'fauna', label: 'Fauna' },
              { id: 'facility', label: 'Fasilitas' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  activeFilter === tab.id
                    ? 'bg-primary text-on-primary shadow-[0_0_14px_rgba(16,185,129,0.4)]'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Right Controls: Sensor Info, Soundscape, Coordinate Settings, Ranger Toggle */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          {/* Tombol Pencarian Mobile/Tablet */}
          <button
            onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
            className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex lg:hidden items-center justify-center transition-colors border border-white/10 ${
              mobileSearchOpen
                ? 'bg-primary text-on-primary shadow-md'
                : 'bg-surface-container-lowest/80 text-on-surface-variant hover:text-primary hover:bg-surface-container'
            }`}
            title="Cari Flora / Fauna"
            type="button"
          >
            <span className="material-symbols-outlined text-[18px] sm:text-[20px]">
              {mobileSearchOpen ? 'close' : 'search'}
            </span>
          </button>

          {/* Status GPS Ringkas di Ponsel (< sm) */}
          <button
            onClick={onRecenterToUser}
            className="flex sm:hidden items-center gap-1.5 px-2 py-1 rounded-full bg-surface-container-lowest/80 border border-white/5 cursor-pointer active:scale-95"
            title="Pusatkan ke Posisi GPS"
            type="button"
          >
            <span className="relative flex h-2 w-2">
              {gpsStatus === 'connected' && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              )}
              <span className={"relative inline-flex rounded-full h-2 w-2 " + (gpsStatus === 'connected' ? 'bg-primary' : gpsStatus === 'searching' ? 'bg-amber-400' : 'bg-red-500')}></span>
            </span>
            <span className="text-[10px] font-semibold text-on-surface uppercase">
              {gpsStatus === 'connected' ? `${Math.round(userLocation?.accuracy || 5)}m` : 'GPS'}
            </span>
          </button>

          {/* GPS Status Badge */}
          <button
            onClick={onRecenterToUser}
            type="button"
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container-lowest/80 border border-white/5 hover:border-primary/40 transition-colors cursor-pointer"
            title={
              gpsStatus === 'connected'
                ? `GPS Terhubung (Akurasi: ±${Math.round(userLocation?.accuracy || 5)}m). Klik untuk pusatkan peta ke posisi Anda.`
                : gpsStatus === 'searching'
                ? 'Mencari sinyal GPS perangkat...'
                : gpsStatus === 'denied'
                ? 'Izin GPS ditolak oleh browser. Buka pengaturan browser untuk mengizinkan lokasi.'
                : 'Sensor GPS tidak tersedia.'
            }
          >
            <span className="relative flex h-2 w-2">
              {gpsStatus === 'connected' && (
                <>
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </>
              )}
              {gpsStatus === 'searching' && (
                <>
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-tertiary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-tertiary"></span>
                </>
              )}
              {(gpsStatus === 'denied' || gpsStatus === 'unavailable') && (
                <span className="relative inline-flex rounded-full h-2 w-2 bg-error"></span>
              )}
            </span>
            <span className="font-label-sm text-[11px] text-on-surface tracking-wider uppercase font-semibold">
              {gpsStatus === 'connected' ? `GPS ±${Math.round(userLocation?.accuracy || 5)}m` :
               gpsStatus === 'searching' ? 'Cari GPS...' :
               gpsStatus === 'denied' ? 'GPS Ditolak' : 'GPS Offline'}
            </span>
          </button>

          {/* Weather & AQI */}
          <div className="hidden xl:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container-lowest/80 border border-white/5">
            <span className="material-symbols-outlined text-secondary text-[18px]">partly_cloudy_day</span>
            <span className="font-label-sm text-xs text-on-surface font-medium">30°C Cerah</span>
            <span className="text-outline-variant">•</span>
            <span className="font-label-sm text-xs text-primary font-medium flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">air</span>
              AQI 18 Baik
            </span>
          </div>

          {/* Soundscape Ambience Toggle */}
          <button
            onClick={toggleSoundscape}
            className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center transition-all ${
              soundscapeActive 
                ? 'bg-primary text-on-primary shadow-[0_0_12px_rgba(16,185,129,0.5)]' 
                : 'bg-surface-container-lowest/80 text-on-surface-variant hover:text-primary hover:bg-surface-container border border-white/10'
            }`}
            title={soundscapeActive ? "Matikan Suara Alam (Soundscape)" : "Putar Suara Alam (Soundscape Biophilic)"}
            type="button"
          >
            <span className="material-symbols-outlined text-[18px] sm:text-[20px]">
              {soundscapeActive ? "volume_up" : "volume_off"}
            </span>
          </button>

          {/* Koordinat Manager Trigger */}
          <button
            onClick={onOpenCoordinateModal}
            className="h-8 sm:h-9 w-8 sm:w-auto px-0 sm:px-3 rounded-xl bg-surface-container-lowest/80 hover:bg-surface-container text-on-surface hover:text-primary border border-white/10 flex items-center justify-center gap-1.5 text-xs font-semibold transition-all"
            title="Kelola & Sesuaikan Titik Koordinat"
          >
            <span className="material-symbols-outlined text-[17px] sm:text-[18px] text-primary">edit_location_alt</span>
            <span className="hidden md:inline">Atur Koordinat</span>
          </button>

          {/* Chatbot Toggle Button */}
          <button
            onClick={onOpenChat}
            className={`h-8 sm:h-9 px-2.5 sm:px-3.5 rounded-xl font-semibold text-xs flex items-center justify-center gap-1 sm:gap-1.5 transition-all shadow-md ${
              isChatOpen 
                ? 'bg-primary-container text-on-primary-container ring-1 ring-primary' 
                : 'bg-primary text-on-primary hover:bg-primary-fixed shadow-[0_0_14px_rgba(16,185,129,0.35)]'
            }`}
            title="Buka Asisten Mas Aceng"
          >
            <span className="material-symbols-outlined text-[17px] sm:text-[18px]">psychology_alt</span>
            <span className="hidden sm:inline">Mas Aceng</span>
          </button>
        </div>

        {/* Mobile / Tablet Expandable Search Overlay */}
        {mobileSearchOpen && (
          <div className="lg:hidden absolute top-[calc(100%+8px)] inset-x-2 sm:inset-x-4 bg-surface-container-high/95 backdrop-blur-2xl rounded-2xl shadow-2xl border border-primary/30 p-2.5 z-50 animate-slideDown text-left">
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]">search</span>
              <input
                type="text"
                autoFocus
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setShowSearchDropdown(true);
                }}
                placeholder="Cari flora, fauna, atau fasilitas..."
                className="w-full h-9 pl-9 pr-8 bg-surface-container-lowest rounded-xl text-xs text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:ring-1 focus:ring-primary border border-white/5"
              />
              {searchTerm && (
                <button 
                  onClick={() => setSearchTerm('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface"
                >
                  <span className="material-symbols-outlined text-[15px]">close</span>
                </button>
              )}
            </div>
            {searchResults.length > 0 && (
              <div className="mt-2 divide-y divide-white/5 max-h-48 overflow-y-auto">
                {searchResults.map(item => (
                  <div
                    key={item.id}
                    onClick={() => {
                      if (window.selectLocationById) {
                        window.selectLocationById(item.id);
                      }
                      setMobileSearchOpen(false);
                    }}
                    className="py-2 px-2 hover:bg-surface-container-highest flex items-center justify-between cursor-pointer rounded-lg transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${
                        item.category === 'flora' ? 'bg-primary' :
                        item.category === 'fauna' ? 'bg-tertiary' : 'bg-secondary'
                      }`}></span>
                      <div className="flex flex-col text-left">
                        <span className="text-xs font-semibold text-on-surface">{item.name}</span>
                        <span className="text-[10px] text-on-surface-variant italic">{item.latinName}</span>
                      </div>
                    </div>
                    <span className="text-[9.5px] px-2 py-0.5 rounded-full bg-surface-container text-on-surface-variant font-medium">
                      {item.category.toUpperCase()}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>
    </header>
  );
}

if (typeof window !== 'undefined') {
  window.Navbar = Navbar;
}