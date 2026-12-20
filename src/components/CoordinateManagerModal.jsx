/**
 * CoordinateManagerModal.jsx
 * Modal Interaktif untuk Menyesuaikan, Mengedit, Menambah, Mengimpor, dan Menyalin Titik Koordinat Peta
 * Dilengkapi fitur Auto-Save ke localStorage & Impor JSON langsung.
 */

export function CoordinateManagerModal({
  isOpen,
  onClose,
  locations = [],
  onUpdateLocations,
  onResetToDefault,
  onImportJSON,
  initialNewCoord = null,
  userLocation = null
}) {
  const [editingId, setEditingId] = React.useState(null);
  const [editForm, setEditForm] = React.useState({ lat: '', lng: '', name: '', latinName: '' });
  
  const [showAddForm, setShowAddForm] = React.useState(false);
  const [showImportForm, setShowImportForm] = React.useState(false);
  const [jsonInput, setJsonInput] = React.useState('');

  const [newPin, setNewPin] = React.useState({
    name: '',
    latinName: '',
    category: 'flora',
    badge: 'Spesies Baru',
    lat: initialNewCoord ? initialNewCoord.lat : -7.300070,
    lng: initialNewCoord ? initialNewCoord.lng : 112.671069,
    height: '15 m',
    age: '~10 Thn',
    co2: '1.5 Ton/Thn',
    description: 'Deskripsi titik observasi baru di Hutan Kampus UNESA.'
  });

  React.useEffect(() => {
    if (initialNewCoord) {
      setNewPin(prev => ({
        ...prev,
        lat: initialNewCoord.lat,
        lng: initialNewCoord.lng
      }));
      setShowAddForm(true);
    }
  }, [initialNewCoord]);

  if (!isOpen) return null;

  const startEdit = (loc) => {
    setEditingId(loc.id);
    setEditForm({
      lat: loc.lat,
      lng: loc.lng,
      name: loc.name,
      latinName: loc.latinName
    });
  };

  const saveEdit = (id) => {
    const updated = locations.map(loc => {
      if (loc.id === id) {
        return {
          ...loc,
          name: editForm.name,
          latinName: editForm.latinName,
          lat: parseFloat(editForm.lat) || loc.lat,
          lng: parseFloat(editForm.lng) || loc.lng
        };
      }
      return loc;
    });
    onUpdateLocations(updated);
    setEditingId(null);
  };

  const handleAddNewPin = (e) => {
    e.preventDefault();
    if (!newPin.name) return;

    const latVal = parseFloat(newPin.lat);
    const lngVal = parseFloat(newPin.lng);

    const created = {
      ...newPin,
      id: `CUSTOM-${Date.now()}`,
      lat: latVal,
      lng: lngVal,
      imageUrl: './img/IMG_20261206_150639_526.webp',
      tags: [newPin.name, newPin.category]
    };

    onUpdateLocations([...locations, created]);
    setShowAddForm(false);
    setNewPin({
      name: '',
      latinName: '',
      category: 'flora',
      badge: 'Spesies Baru',
      lat: -7.300070,
      lng: 112.671069,
      height: '15 m',
      age: '~10 Thn',
      co2: '1.5 Ton/Thn',
      description: 'Deskripsi titik observasi baru di Hutan Kampus UNESA.'
    });
  };

  const handleDeletePin = (id) => {
    if (confirm("Hapus titik koordinat ini dari peta?")) {
      onUpdateLocations(locations.filter(l => l.id !== id));
    }
  };

  const handleExportJSON = () => {
    const exportData = JSON.stringify(locations, null, 2);
    if (window.copyToClipboard) {
      window.copyToClipboard(exportData, "Seluruh data koordinat berhasil disalin ke clipboard dalam format JSON!");
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(exportData);
      window.showAppToast?.("Seluruh data koordinat berhasil disalin ke clipboard!", "success");
    }
  };

  const handleApplyImport = () => {
    if (!jsonInput.trim()) return;
    if (typeof onImportJSON === 'function') {
      const ok = onImportJSON(jsonInput);
      if (ok) {
        setShowImportForm(false);
        setJsonInput('');
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn">
      <div className="w-full max-w-3xl max-h-[85vh] bg-surface-container-high/95 backdrop-blur-2xl rounded-2xl border border-primary/25 shadow-2xl flex flex-col overflow-hidden text-left">
        
        {/* Header Modal */}
        <div className="p-4 bg-surface-container-highest/80 flex items-center justify-between border-b border-white/5">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-primary/20 text-primary flex items-center justify-center border border-primary/30">
              <span className="material-symbols-outlined text-[20px]">edit_location_alt</span>
            </div>
            <div>
              <h2 className="font-headline-sm text-base text-on-surface font-bold">
                Pengaturan Titik Koordinat Peta
              </h2>
              <p className="text-xs text-on-surface-variant">
                Sesuaikan nilai Latitude &amp; Longitude atau tambahkan pin baru di Hutan Kampus UNESA
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-surface-container text-on-surface-variant hover:text-on-surface flex items-center justify-center transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Status Auto-Save Banner */}
        <div className="px-4 py-1.5 bg-primary/10 border-b border-primary/20 flex items-center justify-between text-[11px] text-primary">
          <span className="flex items-center gap-1.5 font-medium">
            <span className="material-symbols-outlined text-[15px]">save</span>
            <span><b>Auto-Save Aktif:</b> Perubahan otomatis tersimpan di memori browser (localStorage).</span>
          </span>
          {onResetToDefault && (
            <button
              onClick={onResetToDefault}
              className="text-error hover:underline font-semibold text-[10.5px]"
              title="Reset ke 19 data bawaan resmi"
            >
              Reset ke Default
            </button>
          )}
        </div>

        {/* Action Toolbar */}
        <div className="px-4 py-2.5 bg-surface-container-lowest/60 border-b border-white/5 flex items-center justify-between gap-2 flex-wrap">
          <div className="text-xs text-on-surface-variant">
            Total Titik Terpasang: <strong className="text-primary">{locations.length} Titik</strong>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => {
                setShowAddForm(!showAddForm);
                setShowImportForm(false);
              }}
              className="px-3 py-1.5 rounded-xl bg-primary hover:bg-primary-fixed text-on-primary text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm"
            >
              <span className="material-symbols-outlined text-[16px]">
                {showAddForm ? 'close' : 'add_location'}
              </span>
              <span>{showAddForm ? 'Batal Tambah' : '+ Tambah Titik'}</span>
            </button>
            <button
              onClick={() => {
                setShowImportForm(!showImportForm);
                setShowAddForm(false);
              }}
              className="px-3 py-1.5 rounded-xl bg-surface-container hover:bg-surface-container-highest text-on-surface text-xs font-semibold flex items-center gap-1.5 transition-all border border-white/5"
              title="Impor data JSON koordinat"
            >
              <span className="material-symbols-outlined text-[16px]">file_upload</span>
              <span>Impor JSON</span>
            </button>
            <button
              onClick={handleExportJSON}
              className="px-3 py-1.5 rounded-xl bg-surface-container hover:bg-surface-container-highest text-on-surface text-xs font-semibold flex items-center gap-1.5 transition-all border border-white/5"
              title="Salin semua data titik koordinat ke format JSON"
            >
              <span className="material-symbols-outlined text-[16px]">data_object</span>
              <span>Salin JSON</span>
            </button>
          </div>
        </div>

        {/* Form Impor JSON */}
        {showImportForm && (
          <div className="p-4 bg-surface-container-lowest/90 border-b border-primary/20 space-y-2 animate-slideDown">
            <div className="text-xs font-bold text-primary uppercase tracking-wider">
              Impor Data Titik dari Salinan JSON
            </div>
            <p className="text-[11px] text-on-surface-variant">
              Tempel (paste) data JSON array titik koordinat Anda di bawah ini, lalu klik "Terapkan JSON":
            </p>
            <textarea
              rows="4"
              value={jsonInput}
              onChange={(e) => setJsonInput(e.target.value)}
              placeholder="[\n  {\n    &quot;name&quot;: &quot;Spot Baru&quot;,\n    &quot;lat&quot;: -7.3005,\n    &quot;lng&quot;: 112.6705\n  }\n]"
              className="w-full p-2 bg-surface-container rounded-lg text-xs font-mono text-on-surface border border-white/10 focus:outline-none focus:ring-1 focus:ring-primary"
            ></textarea>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowImportForm(false)}
                className="px-3 py-1 rounded-lg text-xs text-on-surface-variant hover:text-on-surface"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleApplyImport}
                className="px-4 py-1.5 rounded-lg bg-primary text-on-primary font-bold text-xs shadow-md"
              >
                Terapkan JSON
              </button>
            </div>
          </div>
        )}

        {/* Form Tambah Titik Baru (Collapsible) */}
        {showAddForm && (
          <form onSubmit={handleAddNewPin} className="p-4 bg-surface-container-lowest/80 border-b border-primary/20 space-y-3 animate-slideDown">
            <div className="text-xs font-bold text-primary uppercase tracking-wider">
              Formulir Tambah Titik Baru
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] text-on-surface-variant font-medium mb-1">Nama Tempat / Spesimen</label>
                <input
                  type="text"
                  required
                  placeholder="Misal: Spot Angsa &amp; Unggas"
                  value={newPin.name}
                  onChange={(e) => setNewPin({ ...newPin, name: e.target.value })}
                  className="w-full h-8 px-2.5 bg-surface-container rounded-lg text-xs text-on-surface border border-white/10 focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-[11px] text-on-surface-variant font-medium mb-1">Nama Ilmiah / Takson</label>
                <input
                  type="text"
                  placeholder="Misal: Anser anser"
                  value={newPin.latinName}
                  onChange={(e) => setNewPin({ ...newPin, latinName: e.target.value })}
                  className="w-full h-8 px-2.5 bg-surface-container rounded-lg text-xs text-on-surface border border-white/10 focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] text-on-surface-variant font-medium mb-1">Kategori</label>
                <select
                  value={newPin.category}
                  onChange={(e) => setNewPin({ ...newPin, category: e.target.value })}
                  className="w-full h-8 px-2 bg-surface-container rounded-lg text-xs text-on-surface border border-white/10 focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  <option value="flora">Flora (Pohon/Tanaman)</option>
                  <option value="fauna">Fauna (Satwa/Burung/Reptil)</option>
                  <option value="facility">Fasilitas / Spot Air</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] text-on-surface-variant font-medium mb-1">Latitude (Garis Lintang)</label>
                <input
                  type="number"
                  step="0.000001"
                  required
                  value={newPin.lat}
                  onChange={(e) => setNewPin({ ...newPin, lat: e.target.value })}
                  className="w-full h-8 px-2.5 bg-surface-container rounded-lg text-xs text-on-surface border border-white/10 focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-[11px] text-on-surface-variant font-medium mb-1">Longitude (Garis Bujur)</label>
                <input
                  type="number"
                  step="0.000001"
                  required
                  value={newPin.lng}
                  onChange={(e) => setNewPin({ ...newPin, lng: e.target.value })}
                  className="w-full h-8 px-2.5 bg-surface-container rounded-lg text-xs text-on-surface border border-white/10 focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-3 py-1 rounded-lg text-xs text-on-surface-variant hover:text-on-surface"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 rounded-lg bg-primary text-on-primary font-bold text-xs shadow-md"
              >
                Simpan Titik ke Peta
              </button>
            </div>
          </form>
        )}

        {/* Tabel Daftar Koordinat yang Sedang Aktif */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
          {locations.map(loc => {
            const isEditing = editingId === loc.id;

            return (
              <div
                key={loc.id}
                className="p-3 rounded-xl bg-surface-container-lowest/70 border border-white/5 hover:border-primary/30 transition-all flex flex-col md:flex-row md:items-center justify-between gap-3"
              >
                {/* Info Utama */}
                <div className="flex-1">
                  {isEditing ? (
                    <div className="space-y-2">
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={editForm.name}
                          onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                          className="h-8 px-2 bg-surface-container rounded text-xs text-on-surface border border-white/10"
                        />
                        <input
                          type="text"
                          value={editForm.latinName}
                          onChange={(e) => setEditForm({ ...editForm, latinName: e.target.value })}
                          className="h-8 px-2 bg-surface-container rounded text-xs text-on-surface border border-white/10"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <span className="text-[10px] text-on-surface-variant">Lat:</span>
                          <input
                            type="number"
                            step="0.000001"
                            value={editForm.lat}
                            onChange={(e) => setEditForm({ ...editForm, lat: e.target.value })}
                            className="w-full h-8 px-2 bg-surface-container rounded text-xs text-on-surface border border-white/10"
                          />
                        </div>
                        <div>
                          <span className="text-[10px] text-on-surface-variant">Lng:</span>
                          <input
                            type="number"
                            step="0.000001"
                            value={editForm.lng}
                            onChange={(e) => setEditForm({ ...editForm, lng: e.target.value })}
                            className="w-full h-8 px-2 bg-surface-container rounded text-xs text-on-surface border border-white/10"
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`w-2.5 h-2.5 rounded-full ${
                          loc.category === 'flora' ? 'bg-primary' :
                          loc.category === 'fauna' ? 'bg-tertiary' : 'bg-secondary'
                        }`}></span>
                        <h3 className="text-xs font-bold text-on-surface">{loc.name}</h3>
                        {loc.latinName && (
                          <span className="text-[10px] text-on-surface-variant italic">({loc.latinName})</span>
                        )}
                        <span className="text-[9.5px] px-1.5 py-0.2 rounded bg-surface-container text-on-surface-variant uppercase font-mono">
                          {loc.id}
                        </span>
                      </div>
                      <div className="mt-1 flex items-center gap-3 text-[11px] text-on-surface-variant">
                        <span>Koordinat: <strong className="text-primary font-mono">{loc.lat.toFixed(6)}, {loc.lng.toFixed(6)}</strong></span>
                        <span>•</span>
                        <span className="capitalize">{loc.category}</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Tombol Aksi per baris */}
                <div className="flex items-center gap-1.5 self-end md:self-center shrink-0">
                  {isEditing ? (
                    <>
                      <button
                        onClick={() => saveEdit(loc.id)}
                        className="px-3 py-1 rounded-lg bg-primary text-on-primary text-xs font-bold shadow-sm"
                      >
                        Simpan
                      </button>
                      <button
                        onClick={() => setEditingId(null)}
                        className="px-2 py-1 rounded-lg text-xs text-on-surface-variant hover:text-on-surface"
                      >
                        Batal
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => startEdit(loc)}
                        className="w-8 h-8 rounded-lg bg-surface-container hover:bg-surface-container-highest text-on-surface-variant hover:text-primary flex items-center justify-center transition-colors"
                        title="Edit Koordinat & Nama"
                      >
                        <span className="material-symbols-outlined text-[16px]">edit</span>
                      </button>
                      <button
                        onClick={() => {
                          const coordText = `${loc.lat.toFixed(6)}, ${loc.lng.toFixed(6)}`;
                          if (window.copyToClipboard) {
                            window.copyToClipboard(coordText, `Koordinat ${loc.name} (${coordText}) berhasil disalin!`);
                          } else if (navigator.clipboard) {
                            navigator.clipboard.writeText(coordText);
                            window.showAppToast?.(`Koordinat ${loc.name} disalin: ${coordText}`, "success");
                          }
                        }}
                        className="w-8 h-8 rounded-lg bg-surface-container hover:bg-surface-container-highest text-on-surface-variant hover:text-primary flex items-center justify-center transition-colors"
                        title="Salin Koordinat GPS"
                      >
                        <span className="material-symbols-outlined text-[16px]">content_copy</span>
                      </button>
                      <button
                        onClick={() => handleDeletePin(loc.id)}
                        className="w-8 h-8 rounded-lg bg-surface-container hover:bg-surface-container-highest text-on-surface-variant hover:text-error flex items-center justify-center transition-colors"
                        title="Hapus Titik"
                      >
                        <span className="material-symbols-outlined text-[16px]">delete</span>
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Modal */}
        <div className="p-3 bg-surface-container-highest/60 border-t border-white/5 flex items-center justify-between text-xs text-on-surface-variant">
          <span>*Perubahan koordinat langsung diterapkan di peta secara real-time.</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-surface-container hover:bg-surface-container-highest text-on-surface font-semibold"
          >
            Selesai
          </button>
        </div>

      </div>
    </div>
  );
}

if (typeof window !== 'undefined') {
  window.CoordinateManagerModal = CoordinateManagerModal;
}