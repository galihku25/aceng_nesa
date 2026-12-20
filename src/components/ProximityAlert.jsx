/**
 * ProximityAlert.jsx
 * Notifikasi Banner Ambien Top-Center untuk Deteksi Objek/Pohon Terdekat
 * Menggunakan penghitungan jarak spasial dinamis dari sensor GPS device.
 */

import { calculateDistance, formatDistance } from '../data/forestLocations.js';

export function ProximityAlert({
  spot,
  onViewDetail,
  onDismiss,
  userLocation = null
}) {
  const onDismissRef = React.useRef(onDismiss);
  onDismissRef.current = onDismiss;

  // Tutup otomatis setelah 7 detik agar tidak menutupi peta terus-menerus
  React.useEffect(() => {
    if (!spot) return;
    const timer = setTimeout(() => {
      onDismissRef.current?.();
    }, 7000);
    return () => clearTimeout(timer);
  }, [spot?.id]);

  const distText = React.useMemo(() => {
    if (!spot) return '-';
    if (spot.dynamicDistanceText) return spot.dynamicDistanceText;
    if (userLocation && spot.lat && spot.lng) {
      const calcFn = typeof calculateDistance === 'function' ? calculateDistance : window.calculateDistance;
      const fmtFn = typeof formatDistance === 'function' ? formatDistance : window.formatDistance;
      if (typeof calcFn === 'function' && typeof fmtFn === 'function') {
        const d = calcFn(userLocation.lat, userLocation.lng, spot.lat, spot.lng);
        return fmtFn(d);
      }
    }
    return spot.distance || 'Dekat';
  }, [spot, userLocation]);

  if (!spot) return null;

  return (
    <div className="absolute top-14 sm:top-3.5 inset-x-0 mx-auto max-w-lg px-3 sm:px-4 z-30 pointer-events-none transition-all duration-300 animate-slideDown">
      <div className="pointer-events-auto flex items-center justify-between gap-3 px-4 py-2.5 rounded-full bg-surface-container-high/90 backdrop-blur-xl shadow-[0_12px_32px_-8px_rgba(0,0,0,0.6)] border border-primary/30">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="relative flex h-3 w-3 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
          </span>
          <p className="font-body-sm text-xs md:text-[13px] text-on-surface truncate text-left">
            <span className="font-bold text-primary">Dekat Anda ({distText}):</span> {spot.name}
          </p>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => onViewDetail(spot)}
            className="px-3 py-1 rounded-full bg-primary hover:bg-primary-fixed text-on-primary font-label-md text-xs font-semibold transition-colors shadow-sm cursor-pointer"
          >
            Lihat Detail
          </button>
          <button
            type="button"
            onClick={onDismiss}
            className="w-7 h-7 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest flex items-center justify-center transition-colors cursor-pointer"
            title="Tutup Notifikasi"
          >
            <span className="material-symbols-outlined text-[16px]">close</span>
          </button>
        </div>
      </div>
    </div>
  );
}

if (typeof window !== 'undefined') {
  window.ProximityAlert = ProximityAlert;
}