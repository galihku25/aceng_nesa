/**
- PinDetailCard.jsx
- Kartu Slide-Over Detail Spesimen / Titik Lokasi Hutan Kampus UNESA
- Terintegrasi penghitungan jarak dan estimasi waktu jalan kaki real-time dari GPS device.
 */

import { calculateDistance, formatDistance, formatWalkTime, normalizeImageUrl } from '../data/forestLocations.js';

const ANIMAL_SVG_PATHS = {
  poultry: 'M12.5 3c-.6 0-1.1.3-1.4.8-.4-.2-.9-.2-1.3.1-.5.3-.7.8-.7 1.3-.5.2-.9.7-.9 1.3 0 .5.3 1 .7 1.2l.4 2.1c-1.8.4-3.3 1.8-3.8 3.6-.1.3-.1.6-.1.9H4c-.6 0-1 .4-1 1v.5c0 .3.2.5.5.5h2c.3 1.4 1.1 2.7 2.3 3.5L7 21h2l.6-1.6c.5.1.9.1 1.4.1h1l.6 1.5h2l-.7-1.9c1.9-.9 3.2-2.7 3.5-4.9l2.1-1.3c.3-.2.5-.6.4-1-.1-.4-.5-.6-.9-.6h-1.8c-.2-.9-.7-1.7-1.4-2.3l.3-1.6c.5-.2.9-.7.9-1.3 0-.8-.7-1.5-1.5-1.5h-.2c-.3-.9-1.1-1.6-2.1-1.6zm1.5 5a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z',
  bird: 'M21 6.5c-.9.4-1.8.6-2.7.7-1-1-2.5-1.3-3.8-.7-1.4.6-2.3 2-2.3 3.5 0 .3 0 .5.1.8-2.9-.2-5.6-1.6-7.5-3.8-.3-.4-.9-.3-1.1.1-.6 1.1-.7 2.4-.3 3.6-.4-.1-.7-.1-1 .2-.2.3-.2.7 0 1 .7 1.2 1.8 2.1 3.1 2.6-.3.1-.7.2-1 .3-.4.1-.6.6-.4 1 .8 1.5 2.2 2.5 3.9 2.8-1.4 1-3.1 1.5-4.9 1.5-.4 0-.7.3-.7.7s.3.7.7.7c6.8 0 12.2-5.1 12.7-11.8.8-.6 1.5-1.4 2-2.3.2-.4-.1-.9-.5-.9h-.3z',
  deer: 'M7.2 2L6 4.5 4.2 3.8 3.6 5.2l2.1.8L5.3 7.5 3 8.2l.4 1.4 2.7-.8c.4.8 1.1 1.4 1.9 1.7V13c-1.1.5-2 1.5-2.3 2.7L4.8 19l1.4.4.8-2.8c.2-.8.9-1.4 1.7-1.6v5h1.5v-4.5h3.6V20h1.5v-5c.8.2 1.5.8 1.7 1.6l.8 2.8 1.4-.4-.9-3.3c-.3-1.2-1.2-2.2-2.3-2.7v-2.5c.8-.3 1.5-.9 1.9-1.7l2.7.8.4-1.4-2.3-.7-.4-1.5 2.1-.8-.6-1.4-1.8.7L16.8 2h-1.5l1 2.4L14.5 6h-5L7.7 4.4 8.7 2H7.2zm4.8 6c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2z',
  iguana: 'M19.8 5.2c-.5-.5-1.3-.6-1.9-.2l-1.3.9c-.8-.3-1.7-.2-2.4.3l-3.1 2.2-2.1-.8-.6 1.4 1.5.6-1.1 1.4-2.2-.3-.2 1.5 1.4.2-.8 1.3c-.9 1.5-1.3 3.2-1.1 4.9.1.5.5.8 1 .8s.9-.4.9-.9c-.1-1.3.2-2.6.9-3.7l.9-1.4 1.6 1.2.9-1.2-1.6-1.2.9-1.2 2.4 1.2.7-1.3-1.8-.9 2-1.4c.4-.3 1-.3 1.4 0l1.8-1.3c.6-.4.7-1.2.3-1.8l-.2-.3zM17 7.5a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5z',
  snake: 'M17.5 3.5c-1.4 0-2.5 1-2.7 2.3L14.5 7c-.2 1.1-1.1 1.9-2.2 1.9H9.5C7 8.9 5 10.9 5 13.4c0 2.3 1.8 4.2 4.1 4.4l3.9.3c1 .1 1.8.9 1.8 1.9 0 .6.4 1 1 1s1-.4 1-1c0-2-1.5-3.7-3.5-3.9l-3.9-.3c-1.2-.1-2.1-1.1-2.1-2.3 0-1.3 1.1-2.4 2.4-2.4h2.8c2.1 0 3.9-1.5 4.2-3.6l.2-1.1c.1-.5.5-.8 1-.8h1.3l.8-1.2-.8-1.2h-1.7zm.8.9a.5.5 0 1 1 0 1 .5.5 0 0 1 0-1z',
  fish: 'M12 6c-3.5 0-6.5 2.2-8.2 5.4-.2.4-.2.8 0 1.2C5.5 15.8 8.5 18 12 18c2.5 0 4.8-1.1 6.4-2.9l2.6 1.9c.4.3 1 0 1-.5v-9c0-.5-.6-.8-1-.5l-2.6 1.9C16.8 7.1 14.5 6 12 6zm-4 5.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2z',
  paw: 'M8.5 9.5a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.6zm7 0a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.6zM5.8 13a1.6 1.6 0 1 1 0-3.2 1.6 1.6 0 0 1 0 3.2zm12.4 0a1.6 1.6 0 1 1 0-3.2 1.6 1.6 0 0 1 0 3.2zM12 12.2c2.1 0 4.5 2.2 4.5 4.4 0 1.6-1.2 2.4-2.5 2.4-.8 0-1.4-.3-2-.3s-1.2.3-2 .3c-1.3 0-2.5-.8-2.5-2.4 0-2.2 2.4-4.4 4.5-4.4z'
};

function SvgIcon({ path, className = 'w-4 h-4 sm:w-[18px] sm:h-[18px] mb-0.5' }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d={path} />
    </svg>
  );
}

function renderMetricIcon(pin) {
  const key = `${pin.id || ''} ${pin.name || ''} ${pin.latinName || ''}`.toLowerCase();

  if (pin.category === 'flora') {
    return <span className="material-symbols-outlined text-primary text-[16px] sm:text-[18px] mb-0.5">height</span>;
  }

  if (pin.category === 'fauna') {
    if (/(unggas|ayam|kalkun|angsa|merak|pavo|gallus|anser|meleagris)/.test(key)) {
      return <span className="text-tertiary"><SvgIcon path={ANIMAL_SVG_PATHS.poultry} /></span>;
    }
    if (/(pagupon|burung|dara|merpati|pigeon|columba|aves|bird)/.test(key)) {
      return <span className="text-tertiary"><SvgIcon path={ANIMAL_SVG_PATHS.bird} /></span>;
    }
    if (/(rusa|deer|cervus|cervidae|axis|kijang)/.test(key)) {
      return <span className="text-tertiary"><SvgIcon path={ANIMAL_SVG_PATHS.deer} /></span>;
    }
    if (/(iguana|kadal|lizard|gecko|tokek)/.test(key)) {
      return <span className="text-tertiary"><SvgIcon path={ANIMAL_SVG_PATHS.iguana} /></span>;
    }
    if (/(ular|snake|serpent|python|phyton|cobra)/.test(key)) {
      return <span className="text-tertiary"><SvgIcon path={ANIMAL_SVG_PATHS.snake} /></span>;
    }
    if (/(ikan|fish|nila|koi|lele|gabus|oreochromis)/.test(key)) {
      return <span className="text-tertiary"><SvgIcon path={ANIMAL_SVG_PATHS.fish} /></span>;
    }
    if (/(kupu|butterfly|troides|lepidoptera)/.test(key)) {
      return <span className="material-symbols-outlined text-tertiary text-[16px] sm:text-[18px] mb-0.5">flutter_dash</span>;
    }
    return <span className="text-tertiary"><SvgIcon path={ANIMAL_SVG_PATHS.paw} /></span>;
  }

  if (pin.category === 'facility') {
    if (/(pagupon|burung dara|merpati|pigeon|dara|kandang)/.test(key)) {
      return <span className="text-secondary"><SvgIcon path={ANIMAL_SVG_PATHS.bird} /></span>;
    }
    if (/(kolam|danau|air|water)/.test(key)) {
      return <span className="material-symbols-outlined text-secondary text-[16px] sm:text-[18px] mb-0.5">water_drop</span>;
    }
    if (pin.id === 'FS-01') {
      return <span className="material-symbols-outlined text-secondary text-[16px] sm:text-[18px] mb-0.5">science</span>;
    }
    if (pin.id === 'FS-02') {
      return <span className="material-symbols-outlined text-secondary text-[16px] sm:text-[18px] mb-0.5">deck</span>;
    }
    return <span className="material-symbols-outlined text-secondary text-[16px] sm:text-[18px] mb-0.5">location_on</span>;
  }

  return <span className="text-primary"><SvgIcon path={ANIMAL_SVG_PATHS.paw} /></span>;
}

export function PinDetailCard({
  pin,
  onClose,
  onAskRanger,
  userLocation = null
}) {
  if (!pin) return null;

  const [bookmarked, setBookmarked] = React.useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = React.useState(false);

  const dynamicDistanceMeters = React.useMemo(() => {
    if (!userLocation || !pin) return null;
    const calcFn = typeof calculateDistance === 'function' ? calculateDistance : window.calculateDistance;
    if (typeof calcFn === 'function') {
      return calcFn(userLocation.lat, userLocation.lng, pin.lat, pin.lng);
    }
    return null;
  }, [userLocation, pin]);

  const displayDistance = React.useMemo(() => {
    if (dynamicDistanceMeters !== null) {
      const fmtFn = typeof formatDistance === 'function' ? formatDistance : window.formatDistance;
      return typeof fmtFn === 'function' ? fmtFn(dynamicDistanceMeters) : `${Math.round(dynamicDistanceMeters)}m`;
    }
    return pin.distance || '10m';
  }, [dynamicDistanceMeters, pin]);

  const displayWalkTime = React.useMemo(() => {
    if (dynamicDistanceMeters !== null) {
      const fmtFn = typeof formatWalkTime === 'function' ? formatWalkTime : window.formatWalkTime;
      return typeof fmtFn === 'function' ? fmtFn(dynamicDistanceMeters) : `${Math.round(dynamicDistanceMeters / 75)} mnt jalan`;
    }
    return pin.walkTime || '1 mnt jalan';
  }, [dynamicDistanceMeters, pin]);

  React.useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, [pin]);

  const handleToggleAudio = () => {
    if (!window.speechSynthesis) {
      window.showAppToast?.("Browser Anda belum mendukung pemutaran suara narasi.", "warning");
      return;
    }

    if (isPlayingAudio) {
      window.speechSynthesis.cancel();
      setIsPlayingAudio(false);
    } else {
      window.speechSynthesis.cancel();
      const rawText = `${pin.name}. Nama ilmiah: ${pin.latinName}. ${pin.description} ${pin.ecologyNotes || ''}`;
      const textToRead = typeof cleanTextForSpeech === 'function'
        ? cleanTextForSpeech(rawText)
        : rawText.replace(/[*_#`~\[\]]/g, ' ').replace(/\s+/g, ' ').trim();
      const utterance = new SpeechSynthesisUtterance(textToRead);
      utterance.lang = 'id-ID';
      utterance.rate = 0.95;
      utterance.onend = () => setIsPlayingAudio(false);
      utterance.onerror = () => setIsPlayingAudio(false);
      window.speechSynthesis.speak(utterance);
      setIsPlayingAudio(true);
    }
  };

  const handleCopyCoord = () => {
    const text = `${pin.lat.toFixed(6)}, ${pin.lng.toFixed(6)}`;
    if (window.copyToClipboard) {
      window.copyToClipboard(text, `Koordinat ${pin.name} (${text}) berhasil disalin!`);
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      window.showAppToast?.(`Koordinat ${pin.name} (${text}) berhasil disalin!`, "success");
    }
  };

  return (
    <div className="absolute inset-x-0 bottom-0 sm:inset-x-auto sm:bottom-auto sm:top-3.5 sm:left-4 md:left-6 z-40 w-full sm:w-[380px] lg:w-[390px] bg-surface-container-high/95 sm:bg-surface-container-high/90 backdrop-blur-2xl rounded-t-3xl sm:rounded-2xl shadow-[0_-8px_30px_rgba(0,0,0,0.5)] sm:shadow-[0_20px_50px_rgba(0,0,0,0.6)] border-t sm:border border-primary/20 overflow-hidden transition-all duration-300 ease-out transform translate-x-0 opacity-100 animate-slideUpSheet sm:animate-slideInLeft text-left max-h-[calc(100%-0.75rem)] sm:max-h-[calc(100%-2.75rem)] flex flex-col">
      <div className="sm:hidden flex justify-center pt-2 pb-1 shrink-0">
        <div className="w-10 h-1 rounded-full bg-on-surface-variant/30"></div>
      </div>

      <div className="relative w-full h-32 sm:h-44 overflow-hidden group shrink-0">
        <img
          src={typeof normalizeImageUrl === 'function' ? normalizeImageUrl(pin.imageUrl) : (typeof window !== 'undefined' && window.normalizeImageUrl ? window.normalizeImageUrl(pin.imageUrl) : pin.imageUrl)}
          alt={pin.name}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = './img/IMG_20261206_150639_526.webp';
          }}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface-container-high via-surface-container-high/40 to-transparent"></div>

        <div className="absolute top-2 sm:top-3 inset-x-2 sm:inset-x-3 flex items-center justify-between">
          <span className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-surface-container-lowest/80 backdrop-blur-md font-label-sm text-[10px] sm:text-xs text-on-surface font-medium flex items-center gap-1 border border-white/5">
            <span className="material-symbols-outlined text-[12px] sm:text-[14px] text-primary">pin_drop</span>
            <span>{pin.lat.toFixed(4)}, {pin.lng.toFixed(4)}</span>
          </span>
          <div className="flex items-center gap-1 sm:gap-1.5">
            <button
              onClick={() => setBookmarked(!bookmarked)}
              className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-surface-container-lowest/80 backdrop-blur-md flex items-center justify-center transition-colors border border-white/5 ${
                bookmarked ? 'text-primary' : 'text-on-surface hover:text-primary'
              }`}
              title="Simpan ke Favorit"
            >
              <span className="material-symbols-outlined text-[16px] sm:text-[18px]">
                {bookmarked ? 'bookmark_added' : 'bookmark'}
              </span>
            </button>
            <button
              onClick={onClose}
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-surface-container-lowest/80 backdrop-blur-md text-on-surface hover:text-error flex items-center justify-center transition-colors border border-white/5"
              title="Tutup Kartu"
            >
              <span className="material-symbols-outlined text-[16px] sm:text-[18px]">close</span>
            </button>
          </div>
        </div>

        <div className="absolute bottom-2 sm:bottom-2.5 left-2 sm:left-3 flex items-center gap-1.5 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-primary/20 backdrop-blur-md border border-primary/30 text-primary">
          <span className="material-symbols-outlined text-[12px] sm:text-[14px]">near_me</span>
          <span className="font-label-sm text-[10px] sm:text-xs font-semibold">
            {displayDistance} dari Anda • {displayWalkTime}
          </span>
        </div>
      </div>

      <div className="p-3 sm:p-4 space-y-2.5 sm:space-y-3.5 overflow-y-auto mobile-sheet-scroll flex-1">
        <div>
          <div className="flex items-start justify-between gap-2 mb-0.5">
            <h2 className="font-headline-sm text-[15px] sm:text-[17px] text-on-surface font-bold tracking-tight leading-tight flex-1 min-w-0">
              {pin.name}
            </h2>
            <span className={`px-1.5 sm:px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] uppercase font-bold tracking-wider shrink-0 whitespace-nowrap ${
              pin.category === 'flora' ? 'bg-primary-container/20 text-primary' :
              pin.category === 'fauna' ? 'bg-tertiary-container/20 text-tertiary' :
              'bg-secondary-container/20 text-secondary'
            }`}>
              {pin.badge || pin.category}
            </span>
          </div>
          {(pin.latinName || pin.family) && (
            <p className="font-scientific-md text-[12px] sm:text-sm text-primary italic leading-none">
              {pin.latinName || ''}{pin.family ? <span className="not-italic text-on-surface-variant text-[10px] sm:text-xs"> ({pin.family})</span> : null}
            </p>
          )}
        </div>

        <div className="grid grid-cols-3 gap-1.5 sm:gap-2 py-1">
          <div className="p-1.5 sm:p-2 rounded-xl bg-surface-container-lowest/60 text-center flex flex-col items-center border border-white/5">
            {renderMetricIcon(pin)}
            <span className="font-label-sm text-[8px] sm:text-[10px] text-on-surface-variant font-medium">Tinggi / Ukuran</span>
            <span className="font-headline-sm text-[10px] sm:text-xs text-on-surface font-bold truncate w-full">{pin.height}</span>
          </div>
          <div className="p-1.5 sm:p-2 rounded-xl bg-surface-container-lowest/60 text-center flex flex-col items-center border border-white/5">
            <span className="material-symbols-outlined text-tertiary text-[16px] sm:text-[18px] mb-0.5">history_edu</span>
            <span className="font-label-sm text-[8px] sm:text-[10px] text-on-surface-variant font-medium">Estimasi Usia</span>
            <span className="font-headline-sm text-[10px] sm:text-xs text-on-surface font-bold truncate w-full">{pin.age}</span>
          </div>
          <div className="p-1.5 sm:p-2 rounded-xl bg-surface-container-lowest/60 text-center flex flex-col items-center border border-white/5">
            <span className="material-symbols-outlined text-secondary text-[16px] sm:text-[18px] mb-0.5">co2</span>
            <span className="font-label-sm text-[8px] sm:text-[10px] text-on-surface-variant font-medium leading-tight">Serapan CO₂ / Peran</span>
            <span className="font-headline-sm text-[10px] sm:text-xs text-on-surface font-bold truncate w-full">{pin.co2}</span>
          </div>
        </div>

        <p className="font-body-sm text-[11.5px] sm:text-[12.5px] leading-relaxed text-on-surface-variant/90">
          {pin.description}
        </p>

        {pin.ecologyNotes && (
          <div className="p-2 sm:p-2.5 rounded-xl bg-surface-container-lowest/40 border border-primary/10 text-[10.5px] sm:text-[11.5px] text-on-surface/85 leading-snug">
            <span className="font-semibold text-primary">Catatan Konservasi: </span>
            {pin.ecologyNotes}
          </div>
        )}

        <div className="flex items-center gap-1.5 sm:gap-2 pt-1">
          <button
            onClick={() => onAskRanger(pin.latinName ? `Ceritakan fakta unik dan manfaat dari ${pin.name} (${pin.latinName})` : `Ceritakan fakta unik dan manfaat dari ${pin.name}`)}
            className="flex-1 h-9 sm:h-10 px-3 rounded-xl bg-primary hover:bg-primary-fixed text-on-primary font-label-md text-[11px] sm:text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-[0_4px_14px_rgba(16,185,129,0.3)]"
          >
            <span className="material-symbols-outlined text-[16px] sm:text-[18px]">auto_awesome</span>
            <span>Tanya Mas Aceng</span>
          </button>

          <button
            onClick={handleToggleAudio}
            className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center transition-colors border border-white/5 ${
              isPlayingAudio
                ? 'bg-secondary text-on-secondary shadow-md animate-pulse'
                : 'bg-surface-container-lowest/80 text-on-surface hover:text-secondary hover:bg-surface-container'
            }`}
            title={isPlayingAudio ? "Hentikan Narasi Audio" : "Dengarkan Narasi Suara Panduan"}
          >
            <span className="material-symbols-outlined text-[18px] sm:text-[20px]">
              {isPlayingAudio ? "volume_up" : "headphones"}
            </span>
          </button>

          <button
            onClick={handleCopyCoord}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-surface-container-lowest/80 text-on-surface hover:text-primary hover:bg-surface-container flex items-center justify-center transition-colors border border-white/5"
            title="Salin Koordinat GPS"
          >
            <span className="material-symbols-outlined text-[18px] sm:text-[20px]">content_copy</span>
          </button>
        </div>

      </div>
    </div>
  );
}

if (typeof window !== 'undefined') {
  window.PinDetailCard = PinDetailCard;
}