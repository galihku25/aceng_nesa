/**
- CampusMap.jsx
- Komponen Peta Interaktif Terintegrasi Leaflet dengan Dukungan Koordinat Nyata,
- Multi-layer Satelit Citra & OpenStreetMap, Lintasan 'Jalur Cinta', dan Kustomisasi Pin Point.
- Dilengkapi Live GPS Tracking (watchPosition) & Mode 'Ikuti Saya'.
 */

function renderSvgIcon(paths, size = 14) {
  return `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${size}" height="${size}" fill="currentColor" style="display:block; flex-shrink:0;">
      ${paths}
    </svg>
  `;
}

// Kumpulan ikon SVG satwa custom agar tidak bergantung pada font Material Symbols
const ANIMAL_SVG_PATHS = {
  // Ayam / unggas / merak
  poultry: `
    <path d="M12.5 3c-.6 0-1.1.3-1.4.8-.4-.2-.9-.2-1.3.1-.5.3-.7.8-.7 1.3-.5.2-.9.7-.9 1.3 0 .5.3 1 .7 1.2l.4 2.1c-1.8.4-3.3 1.8-3.8 3.6-.1.3-.1.6-.1.9H4c-.6 0-1 .4-1 1v.5c0 .3.2.5.5.5h2c.3 1.4 1.1 2.7 2.3 3.5L7 21h2l.6-1.6c.5.1.9.1 1.4.1h1l.6 1.5h2l-.7-1.9c1.9-.9 3.2-2.7 3.5-4.9l2.1-1.3c.3-.2.5-.6.4-1-.1-.4-.5-.6-.9-.6h-1.8c-.2-.9-.7-1.7-1.4-2.3l.3-1.6c.5-.2.9-.7.9-1.3 0-.8-.7-1.5-1.5-1.5h-.2c-.3-.9-1.1-1.6-2.1-1.6zm1.5 5a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z"/>
  `,
  // Burung / merpati (untuk Pagupon Burung Dara)
  bird: `
    <path d="M21 6.5c-.9.4-1.8.6-2.7.7-1-1-2.5-1.3-3.8-.7-1.4.6-2.3 2-2.3 3.5 0 .3 0 .5.1.8-2.9-.2-5.6-1.6-7.5-3.8-.3-.4-.9-.3-1.1.1-.6 1.1-.7 2.4-.3 3.6-.4-.1-.7-.1-1 .2-.2.3-.2.7 0 1 .7 1.2 1.8 2.1 3.1 2.6-.3.1-.7.2-1 .3-.4.1-.6.6-.4 1 .8 1.5 2.2 2.5 3.9 2.8-1.4 1-3.1 1.5-4.9 1.5-.4 0-.7.3-.7.7s.3.7.7.7c6.8 0 12.2-5.1 12.7-11.8.8-.6 1.5-1.4 2-2.3.2-.4-.1-.9-.5-.9h-.3z"/>
  `,
  // Rusa (dengan tanduk)
  deer: `
    <path d="M7.2 2L6 4.5 4.2 3.8 3.6 5.2l2.1.8L5.3 7.5 3 8.2l.4 1.4 2.7-.8c.4.8 1.1 1.4 1.9 1.7V13c-1.1.5-2 1.5-2.3 2.7L4.8 19l1.4.4.8-2.8c.2-.8.9-1.4 1.7-1.6v5h1.5v-4.5h3.6V20h1.5v-5c.8.2 1.5.8 1.7 1.6l.8 2.8 1.4-.4-.9-3.3c-.3-1.2-1.2-2.2-2.3-2.7v-2.5c.8-.3 1.5-.9 1.9-1.7l2.7.8.4-1.4-2.3-.7-.4-1.5 2.1-.8-.6-1.4-1.8.7L16.8 2h-1.5l1 2.4L14.5 6h-5L7.7 4.4 8.7 2H7.2zm4.8 6c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2z"/>
  `,
  // Iguana / kadal
  iguana: `
    <path d="M19.8 5.2c-.5-.5-1.3-.6-1.9-.2l-1.3.9c-.8-.3-1.7-.2-2.4.3l-3.1 2.2-2.1-.8-.6 1.4 1.5.6-1.1 1.4-2.2-.3-.2 1.5 1.4.2-.8 1.3c-.9 1.5-1.3 3.2-1.1 4.9.1.5.5.8 1 .8s.9-.4.9-.9c-.1-1.3.2-2.6.9-3.7l.9-1.4 1.6 1.2.9-1.2-1.6-1.2.9-1.2 2.4 1.2.7-1.3-1.8-.9 2-1.4c.4-.3 1-.3 1.4 0l1.8-1.3c.6-.4.7-1.2.3-1.8l-.2-.3zM17 7.5a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5z"/>
  `,
  // Ular / python
  snake: `
    <path d="M17.5 3.5c-1.4 0-2.5 1-2.7 2.3L14.5 7c-.2 1.1-1.1 1.9-2.2 1.9H9.5C7 8.9 5 10.9 5 13.4c0 2.3 1.8 4.2 4.1 4.4l3.9.3c1 .1 1.8.9 1.8 1.9 0 .6.4 1 1 1s1-.4 1-1c0-2-1.5-3.7-3.5-3.9l-3.9-.3c-1.2-.1-2.1-1.1-2.1-2.3 0-1.3 1.1-2.4 2.4-2.4h2.8c2.1 0 3.9-1.5 4.2-3.6l.2-1.1c.1-.5.5-.8 1-.8h1.3l.8-1.2-.8-1.2h-1.7zm.8.9a.5.5 0 1 1 0 1 .5.5 0 0 1 0-1z"/>
  `,
  // Ikan
  fish: `
    <path d="M12 6c-3.5 0-6.5 2.2-8.2 5.4-.2.4-.2.8 0 1.2C5.5 15.8 8.5 18 12 18c2.5 0 4.8-1.1 6.4-2.9l2.6 1.9c.4.3 1 0 1-.5v-9c0-.5-.6-.8-1-.5l-2.6 1.9C16.8 7.1 14.5 6 12 6zm-4 5.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>
  `,
  // Default paw
  paw: `
    <path d="M8.5 9.5a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.6zm7 0a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.6zM5.8 13a1.6 1.6 0 1 1 0-3.2 1.6 1.6 0 0 1 0 3.2zm12.4 0a1.6 1.6 0 1 1 0-3.2 1.6 1.6 0 0 1 0 3.2zM12 12.2c2.1 0 4.5 2.2 4.5 4.4 0 1.6-1.2 2.4-2.5 2.4-.8 0-1.4-.3-2-.3s-1.2.3-2 .3c-1.3 0-2.5-.8-2.5-2.4 0-2.2 2.4-4.4 4.5-4.4z"/>
  `
};

function getFaunaIconHtml(loc, size) {
  const key = `${loc.id || ''} ${loc.name || ''} ${loc.latinName || ''}`.toLowerCase();

  if (/(unggas|ayam|kalkun|angsa|merak|pavo|gallus|anser|meleagris)/.test(key)) {
    return renderSvgIcon(ANIMAL_SVG_PATHS.poultry, size);
  }
  if (/(pagupon|burung|dara|merpati|pigeon|columba|aves|bird)/.test(key)) {
    return renderSvgIcon(ANIMAL_SVG_PATHS.bird, size);
  }
  if (/(rusa|deer|cervus|cervidae|axis|kijang)/.test(key)) {
    return renderSvgIcon(ANIMAL_SVG_PATHS.deer, size);
  }
  if (/(iguana|kadal|lizard|gecko|tokek)/.test(key)) {
    return renderSvgIcon(ANIMAL_SVG_PATHS.iguana, size);
  }
  if (/(ular|snake|serpent|python|phyton|cobra)/.test(key)) {
    return renderSvgIcon(ANIMAL_SVG_PATHS.snake, size);
  }
  if (/(ikan|fish|nila|koi|lele|gabus|oreochromis)/.test(key)) {
    return renderSvgIcon(ANIMAL_SVG_PATHS.fish, size);
  }
  if (/(kupu|butterfly|troides|lepidoptera)/.test(key)) {
    return `<span class="material-symbols-outlined" style="font-size:${size}px; font-weight:700;">flutter_dash</span>`;
  }

  return renderSvgIcon(ANIMAL_SVG_PATHS.paw, size);
}

function getFacilityIconHtml(loc, size) {
  const key = `${loc.id || ''} ${loc.name || ''} ${loc.latinName || ''}`.toLowerCase();

  if (/(pagupon|burung dara|merpati|pigeon|dara|kandang)/.test(key)) {
    return renderSvgIcon(ANIMAL_SVG_PATHS.bird, size);
  }
  if (/(kolam|danau|air|water)/.test(key)) {
    return `<span class="material-symbols-outlined" style="font-size:${size}px; font-weight:700;">water_drop</span>`;
  }
  if (loc.id === 'FS-01') {
    return `<span class="material-symbols-outlined" style="font-size:${size}px; font-weight:700;">science</span>`;
  }
  if (loc.id === 'FS-02') {
    return `<span class="material-symbols-outlined" style="font-size:${size}px; font-weight:700;">deck</span>`;
  }
  return `<span class="material-symbols-outlined" style="font-size:${size}px; font-weight:700;">location_on</span>`;
}

export function CampusMap({
  locations = [],
  selectedPin = null,
  onSelectPin,
  activeFilter = 'all',
  searchTerm = '',
  onMapClickCoordinate,
  campusCenter,
  jalurCintaCoordinates = [],
  userLocation = null,
  isFollowingUser = false,
  onToggleFollowUser,
  onRecenterToUser,
  gpsStatus = 'searching',
  isChatOpen = false
}) {
  const mapRef = React.useRef(null);
  const mapInstanceRef = React.useRef(null);
  const tileLayerRef = React.useRef(null);
  const markersGroupRef = React.useRef(null);
  const trailGroupRef = React.useRef(null);
  const userMarkerRef = React.useRef(null);
  const accuracyCircleRef = React.useRef(null);

  const [activeLayer, setActiveLayer] = React.useState('osm'); // 'osm' | 'sat'
  const [clickedCoord, setClickedCoord] = React.useState(null);

  // Inisialisasi Peta Leaflet
  React.useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const map = L.map(mapRef.current, {
      center: [campusCenter.lat, campusCenter.lng],
      zoom: campusCenter.zoom || 18,
      minZoom: 14,
      maxZoom: 21,
      zoomControl: false
    });

    const osmTiles = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxNativeZoom: 19,
      maxZoom: 21
    }).addTo(map);

    tileLayerRef.current = osmTiles;
    markersGroupRef.current = L.layerGroup().addTo(map);
    trailGroupRef.current = L.layerGroup().addTo(map);

    map.on('click', (e) => {
      const { lat, lng } = e.latlng;
      setClickedCoord({ lat, lng });

      L.popup({
        className: 'custom-leaflet-popup',
        offset: [0, -10]
      })
        .setLatLng([lat, lng])
        .setContent(`
          <div style="font-family:'Plus Jakarta Sans',sans-serif; padding:4px;">
            <div style="font-weight:700; color:#4edea3; font-size:12px; margin-bottom:2px;">📍 Titik Koordinat Terpilih</div>
            <div style="font-size:11px; color:#d5e7da; margin-bottom:6px;">
              Lat: <b>${lat.toFixed(6)}</b><br/>
              Lng: <b>${lng.toFixed(6)}</b>
            </div>
            <div style="display:flex; gap:6px;">
              <button onclick="window.copyToClipboard('${lat.toFixed(6)}, ${lng.toFixed(6)}')" style="background:#10b981; color:#003824; border:none; padding:4px 8px; border-radius:6px; font-size:10.5px; font-weight:600; cursor:pointer;">
                Salin Koordinat
              </button>
              <button onclick="window.triggerAddPinWithCoord(${lat.toFixed(6)}, ${lng.toFixed(6)})" style="background:#1e2d25; color:#d5e7da; border:1px solid #3c4a42; padding:4px 8px; border-radius:6px; font-size:10.5px; font-weight:600; cursor:pointer;">
                + Jadikan Pin
              </button>
            </div>
          </div>
        `)
        .openOn(map);

      if (onMapClickCoordinate) {
        onMapClickCoordinate(lat, lng);
      }
    });

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, [campusCenter]);

  const switchLayer = (layerType) => {
    if (!mapInstanceRef.current) return;
    const map = mapInstanceRef.current;

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }

    if (layerType === 'sat') {
      tileLayerRef.current = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community',
        maxZoom: 19
      }).addTo(map);
      setActiveLayer('sat');
    } else {
      tileLayerRef.current = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
        maxNativeZoom: 19,
        maxZoom: 21
      }).addTo(map);
      setActiveLayer('osm');
    }
  };

  // Render Marker Pin Point yang dapat disesuaikan koordinatnya
  React.useEffect(() => {
    if (!mapInstanceRef.current || !markersGroupRef.current) return;
    const markersGroup = markersGroupRef.current;
    markersGroup.clearLayers();

    const filtered = locations.filter(loc => {
      const matchCat = activeFilter === 'all' || loc.category === activeFilter;
      const matchSearch = !searchTerm ||
        loc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (loc.latinName && loc.latinName.toLowerCase().includes(searchTerm.toLowerCase()));
      return matchCat && matchSearch;
    });

    filtered.forEach(loc => {
      const isSelected = selectedPin && selectedPin.id === loc.id;
      const iconSize = isSelected ? 14 : 12;

      // Desain biophilic DivIcon + ikon sesuai kategori/spesies
      let colorClass = '#4edea3';
      let iconHtml = `<span class="material-symbols-outlined" style="font-size:${iconSize}px; font-weight:700;">park</span>`;
      let bgTheme = 'rgba(16, 185, 129, 0.9)';

      if (loc.category === 'fauna') {
        colorClass = '#ffb95f';
        iconHtml = getFaunaIconHtml(loc, iconSize);
        bgTheme = 'rgba(255, 185, 95, 0.9)';
      } else if (loc.category === 'facility') {
        colorClass = '#4cd7f6';
        iconHtml = getFacilityIconHtml(loc, iconSize);
        bgTheme = 'rgba(76, 215, 246, 0.9)';
      }

      const shortLatin = loc.latinName ? loc.latinName.split(' ').slice(0, 2).join(' ') : loc.category;

      const markerHtml = `
        <div class="pin-marker-wrapper ${isSelected ? 'pin-selected' : ''}" style="cursor:pointer; position:relative; display:flex; flex-direction:column; align-items:center; transform:translate(-50%, -100%);">
          ${isSelected ? `
            <div style="position:absolute; width:48px; height:48px; border-radius:9999px; background:${bgTheme}; opacity:0.4; filter:blur(4px); animation:ping 2s cubic-bezier(0,0,0.2,1) infinite;"></div>
          ` : ''}
          <div style="display:flex; align-items:center; gap:5px; padding:${isSelected ? '4px 10px 4px 6px' : '3px 7px 3px 4px'}; border-radius:9999px; background:rgba(20, 35, 26, 0.95); backdrop-filter:blur(8px); border:1.5px solid ${isSelected ? colorClass : 'rgba(255,255,255,0.12)'}; box-shadow:0 4px 16px rgba(0,0,0,0.6); transition:all 0.2s ease;">
            <div style="width:${isSelected ? '22px' : '19px'}; height:${isSelected ? '22px' : '19px'}; border-radius:9999px; background:${colorClass}; display:flex; align-items:center; justify-content:center; color:#07160f; box-shadow:0 0 8px ${colorClass}; flex-shrink:0;">
              ${iconHtml}
            </div>
            <div style="display:flex; flex-direction:column; text-align:left; max-width:${isSelected ? '220px' : '105px'}; overflow:hidden;">
              <span style="font-family:'Plus Jakarta Sans',sans-serif; font-size:${isSelected ? '11px' : '10px'}; font-weight:700; color:#d5e7da; line-height:1.15; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
                ${loc.name}
              </span>
              ${isSelected ? `
                <span style="font-family:'Noto Serif',serif; font-style:italic; font-size:9px; color:${colorClass}; line-height:1; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
                  ${shortLatin}
                </span>
              ` : ''}
            </div>
          </div>
          <div style="width:2px; height:${isSelected ? '8px' : '5px'}; background:${colorClass}; box-shadow:0 0 6px ${colorClass};"></div>
          <div style="width:${isSelected ? '5px' : '4px'}; height:${isSelected ? '5px' : '4px'}; border-radius:9999px; background:${colorClass};"></div>
        </div>
      `;

      const customIcon = L.divIcon({
        className: 'custom-biophilic-pin',
        html: markerHtml,
        iconSize: [0, 0]
      });

      const marker = L.marker([loc.lat, loc.lng], {
        icon: customIcon,
        zIndexOffset: isSelected ? 1000 : 0
      });

      marker.on('click', () => {
        onSelectPin(loc);
        if (mapInstanceRef.current) {
          mapInstanceRef.current.flyTo([loc.lat, loc.lng], 18, { duration: 0.8 });
        }
      });

      marker.addTo(markersGroup);
    });

  }, [locations, selectedPin, activeFilter, searchTerm]);

  // Render User Beacon (Pulsing User GPS Location Real-Time)
  React.useEffect(() => {
    if (!mapInstanceRef.current) return;
    const map = mapInstanceRef.current;

    if (!userLocation || userLocation.lat == null || userLocation.lng == null) {
      if (userMarkerRef.current) {
        map.removeLayer(userMarkerRef.current);
        userMarkerRef.current = null;
      }
      if (accuracyCircleRef.current) {
        map.removeLayer(accuracyCircleRef.current);
        accuracyCircleRef.current = null;
      }
      return;
    }

    const { lat, lng, accuracy } = userLocation;

    if (userMarkerRef.current) {
      userMarkerRef.current.setLatLng([lat, lng]);
    } else {
      const userBeaconHtml = `
        <div style="position:relative; width:36px; height:36px; transform:translate(-50%, -50%);">
          <div style="position:absolute; inset:0; border-radius:9999px; background:#4cd7f6; opacity:0.35; animation:ping 2s cubic-bezier(0,0,0.2,1) infinite;"></div>
          <div style="position:absolute; inset:6px; border-radius:9999px; background:#07160f; border:2px solid #4cd7f6; display:flex; align-items:center; justify-content:center;">
            <div style="width:8px; height:8px; border-radius:9999px; background:#4cd7f6; box-shadow:0 0 8px #4cd7f6;"></div>
          </div>
        </div>
      `;

      const userIcon = L.divIcon({
        className: 'user-gps-beacon',
        html: userBeaconHtml,
        iconSize: [0, 0]
      });

      const uMarker = L.marker([lat, lng], {
        icon: userIcon,
        zIndexOffset: 1000
      }).addTo(map);

      userMarkerRef.current = uMarker;
    }

    if (accuracy && accuracy > 0 && accuracy < 300) {
      if (accuracyCircleRef.current) {
        accuracyCircleRef.current.setLatLng([lat, lng]);
        accuracyCircleRef.current.setRadius(accuracy);
      } else {
        accuracyCircleRef.current = L.circle([lat, lng], {
          radius: accuracy,
          color: '#4cd7f6',
          fillColor: '#4cd7f6',
          fillOpacity: 0.12,
          weight: 1.5,
          dashArray: '3, 4'
        }).addTo(map);
      }
    }

    if (isFollowingUser) {
      map.panTo([lat, lng], { animate: true, duration: 0.8 });
    }
  }, [userLocation, isFollowingUser]);

  const handleZoom = (factor) => {
    if (!mapInstanceRef.current) return;
    const map = mapInstanceRef.current;
    if (factor > 1) {
      map.zoomIn();
    } else {
      map.zoomOut();
    }
  };

  const handleRecenterToUser = () => {
    if (!mapInstanceRef.current) return;
    if (userLocation && userLocation.lat && userLocation.lng) {
      mapInstanceRef.current.flyTo([userLocation.lat, userLocation.lng], 19, { duration: 1.0 });
    } else {
      if (typeof onRecenterToUser === 'function') {
        onRecenterToUser();
      } else {
        window.showAppToast?.("Sinyal GPS belum terhubung atau izin lokasi belum diberikan di browser.", "warning");
      }
    }
  };

  const handleResetCompass = () => {
    if (!mapInstanceRef.current) return;
    mapInstanceRef.current.flyTo([campusCenter.lat, campusCenter.lng], campusCenter.zoom || 18, { duration: 1.0 });
  };

  React.useEffect(() => {
    const handleResize = () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.invalidateSize();
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.invalidateSize();
      }
    }, 320);
    return () => clearTimeout(timer);
  }, [isChatOpen, selectedPin]);

  return (
    <div className="relative w-full h-full overflow-hidden bg-surface-container-lowest">

      <div
        id="leafletMap"
        ref={mapRef}
        className="w-full h-full absolute inset-0 z-0 outline-none"
      ></div>

      <div className={`absolute top-2.5 sm:top-3.5 z-20 flex items-center bg-surface-container-high/90 backdrop-blur-xl p-1 rounded-full shadow-lg border border-white/10 transition-all duration-300 ${
        selectedPin ? 'left-2.5 sm:left-[415px]' : 'left-2.5 sm:left-4 md:left-6'
      }`}>
        <button
          onClick={() => switchLayer('sat')}
          className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full font-label-md text-[10.5px] sm:text-xs flex items-center gap-1 sm:gap-1.5 transition-all ${
            activeLayer === 'sat'
              ? 'bg-secondary text-on-secondary font-bold shadow-[0_0_10px_rgba(76,215,246,0.4)]'
              : 'text-on-surface-variant hover:text-on-surface'
          }`}
          title="Tampilan Citra Satelit ArcGIS"
        >
          <span className="material-symbols-outlined text-[14px] sm:text-[16px]">satellite_alt</span>
          <span>Satelit</span>
        </button>

        <button
          onClick={() => switchLayer('osm')}
          className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full font-label-md text-[10.5px] sm:text-xs flex items-center gap-1 sm:gap-1.5 transition-all ${
            activeLayer === 'osm'
              ? 'bg-tertiary text-on-tertiary font-bold shadow-[0_0_10px_rgba(255,185,95,0.4)]'
              : 'text-on-surface-variant hover:text-on-surface'
          }`}
          title="Tampilan OpenStreetMap Terbuka"
        >
          <span className="material-symbols-outlined text-[14px] sm:text-[16px]">public</span>
          <span>OSM</span>
        </button>
      </div>

      <div className={`absolute bottom-3 sm:bottom-5 z-20 flex flex-col items-center gap-1 pointer-events-auto transition-all duration-300 ${
        isChatOpen ? 'right-2 sm:right-[420px]' : 'right-2 sm:right-5'
      }`}>
        <div className="flex flex-col items-center bg-surface-container-high/90 backdrop-blur-xl p-1 rounded-2xl shadow-xl border border-white/10">
          <button
            onClick={() => handleZoom(1.2)}
            className="w-7.5 h-7.5 sm:w-9 sm:h-9 rounded-xl hover:bg-surface-container-highest text-on-surface flex items-center justify-center transition-colors active:scale-95"
            title="Perbesar Peta"
          >
            <span className="material-symbols-outlined text-[18px] sm:text-[19px]">add</span>
          </button>
          <button
            onClick={() => handleZoom(0.8)}
            className="w-7.5 h-7.5 sm:w-9 sm:h-9 rounded-xl hover:bg-surface-container-highest text-on-surface flex items-center justify-center transition-colors active:scale-95"
            title="Perkecil Peta"
          >
            <span className="material-symbols-outlined text-[18px] sm:text-[19px]">remove</span>
          </button>
          <div className="w-4 h-px bg-white/10 my-0.5"></div>
          <button
            onClick={handleRecenterToUser}
            className={`w-7.5 h-7.5 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center transition-colors active:scale-95 ${
              userLocation ? 'hover:bg-primary/20 text-primary' : 'text-on-surface-variant/40'
            }`}
            title="Pusatkan ke Posisi GPS Saya"
          >
            <span className="material-symbols-outlined text-[18px] sm:text-[19px]">near_me</span>
          </button>
          {onToggleFollowUser && (
            <button
              onClick={onToggleFollowUser}
              className={'w-7.5 h-7.5 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center transition-all active:scale-95 ' + (isFollowingUser ? 'bg-primary text-on-primary font-bold shadow-md' : 'hover:bg-surface-container-highest text-on-surface-variant')}
              title={isFollowingUser ? "Matikan Mode Ikuti Saya" : "Nyalakan Mode Ikuti Saya"}
            >
              <span className="material-symbols-outlined text-[18px] sm:text-[19px]">navigation</span>
            </button>
          )}
          <button
            onClick={handleResetCompass}
            className="w-7.5 h-7.5 sm:w-9 sm:h-9 rounded-xl hover:bg-surface-container-highest text-on-surface-variant flex items-center justify-center transition-colors active:scale-95"
            title="Reset Posisi Pusat Hutan Kampus"
          >
            <span className="material-symbols-outlined text-[18px] sm:text-[19px]">explore</span>
          </button>
        </div>
      </div>

    </div>
  );
}

if (typeof window !== 'undefined') {
  window.CampusMap = CampusMap;
}