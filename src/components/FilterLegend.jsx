/**
 * FilterLegend.jsx
 * Panel Filter Ekosistem Interaktif di Sudut Kiri Bawah Peta
 */

export function FilterLegend({
  activeFilter,
  setActiveFilter,
  locations = [],
  onOpenCoordinateModal
}) {
  const [collapsed, setCollapsed] = React.useState(true);

  const counts = React.useMemo(() => {
    return {
      all: locations.length,
      flora: locations.filter(l => l.category === 'flora').length,
      fauna: locations.filter(l => l.category === 'fauna').length,
      facility: locations.filter(l => l.category === 'facility').length
    };
  }, [locations]);

  return (
    <div className="absolute bottom-3 sm:bottom-5 left-2 sm:left-5 z-30 pointer-events-auto">
      {collapsed ? (
        /* Mode Tombol Mini (Pill) di Mobile - Tidak menghalangi peta */
        <button
          onClick={() => setCollapsed(false)}
          className="flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 rounded-full bg-surface-container-high/90 backdrop-blur-xl border border-primary/30 shadow-lg text-on-surface hover:border-primary transition-all active:scale-95 group"
          title="Buka Filter Kategori Ekosistem"
        >
          <span className="material-symbols-outlined text-primary text-[17px] group-hover:rotate-12 transition-transform">layers</span>
          <span className="font-label-md text-xs font-bold text-on-surface">Filter</span>
          <span className="px-1.5 py-0.2 rounded-full bg-primary/20 text-primary font-bold text-[10px]">
            {activeFilter === 'all' ? counts.all : counts[activeFilter]}
          </span>
          <span className="material-symbols-outlined text-[16px] text-on-surface-variant">expand_less</span>
        </button>
      ) : (
        /* Mode Panel Terbuka */
        <div className="bg-surface-container-high/95 backdrop-blur-2xl p-3 sm:p-3.5 rounded-2xl shadow-2xl border border-primary/25 w-[220px] sm:w-64 transition-all text-left animate-fadeIn">
          {/* Header Legend */}
          <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-white/5">
            <span className="font-label-md text-xs text-on-surface font-bold uppercase tracking-wider flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[16px] text-primary">layers</span>
              Filter Ekosistem
            </span>
            <div className="flex items-center gap-1">
              <span className="font-label-sm text-[10px] text-on-surface-variant font-semibold">
                {counts.all} Titik
              </span>
              <button
                onClick={() => setCollapsed(true)}
                className="w-6 h-6 rounded-lg hover:bg-surface-container text-on-surface-variant hover:text-on-surface flex items-center justify-center transition-colors ml-1"
                title="Tutup Panel Filter"
              >
                <span className="material-symbols-outlined text-[18px]">expand_more</span>
              </button>
            </div>
          </div>

          <div className="space-y-1.5 font-label-md text-xs">
            {/* Filter Flora */}
            <div
              onClick={() => setActiveFilter(activeFilter === 'flora' ? 'all' : 'flora')}
              className={`flex items-center justify-between p-1.5 sm:p-2 rounded-xl cursor-pointer transition-all ${
                activeFilter === 'flora' || activeFilter === 'all'
                  ? 'bg-surface-container-lowest/80 border border-primary/30'
                  : 'opacity-50 hover:opacity-80'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_6px_#10b981]"></span>
                <span className="text-on-surface font-medium text-[11px] sm:text-xs">Flora &amp; Pohon</span>
              </div>
              <span className="px-1.5 sm:px-2 py-0.5 rounded bg-surface-container text-primary font-bold text-[10px]">
                {counts.flora}
              </span>
            </div>

            {/* Filter Fauna */}
            <div
              onClick={() => setActiveFilter(activeFilter === 'fauna' ? 'all' : 'fauna')}
              className={`flex items-center justify-between p-1.5 sm:p-2 rounded-xl cursor-pointer transition-all ${
                activeFilter === 'fauna' || activeFilter === 'all'
                  ? 'bg-surface-container-lowest/80 border border-tertiary/30'
                  : 'opacity-50 hover:opacity-80'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-tertiary shadow-[0_0_6px_#ffb95f]"></span>
                <span className="text-on-surface font-medium text-[11px] sm:text-xs">Fauna &amp; Satwa</span>
              </div>
              <span className="px-1.5 sm:px-2 py-0.5 rounded bg-surface-container text-tertiary font-bold text-[10px]">
                {counts.fauna}
              </span>
            </div>

            {/* Filter Fasilitas */}
            <div
              onClick={() => setActiveFilter(activeFilter === 'facility' ? 'all' : 'facility')}
              className={`flex items-center justify-between p-1.5 sm:p-2 rounded-xl cursor-pointer transition-all ${
                activeFilter === 'facility' || activeFilter === 'all'
                  ? 'bg-surface-container-lowest/80 border border-secondary/30'
                  : 'opacity-50 hover:opacity-80'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-secondary shadow-[0_0_6px_#4cd7f6]"></span>
                <span className="text-on-surface font-medium text-[11px] sm:text-xs">Fasilitas / Lab</span>
              </div>
              <span className="px-1.5 sm:px-2 py-0.5 rounded bg-surface-container text-secondary font-bold text-[10px]">
                {counts.facility}
              </span>
            </div>

            {/* Tombol Buka Pengaturan Koordinat Cepat */}
            <div className="pt-2 border-t border-white/5 flex items-center justify-between text-on-surface-variant font-label-sm text-[10px]">
              <span className="flex items-center gap-1 text-primary font-semibold">
                <span className="material-symbols-outlined text-[13px]">my_location</span>
                GPS Siap
              </span>
              <button
                onClick={onOpenCoordinateModal}
                className="text-[10px] text-primary hover:underline font-semibold flex items-center gap-0.5"
              >
                <span className="material-symbols-outlined text-[12px]">tune</span>
                Edit Titik
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

if (typeof window !== 'undefined') {
  window.FilterLegend = FilterLegend;
}
