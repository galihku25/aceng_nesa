import React, { useState, useEffect, useRef } from 'react';

const DEFAULT_OPENROUTER_API_KEY = '';
const DEFAULT_OPENROUTER_MODEL = 'openrouter/free';

const DEPRECATED_MODELS = new Set([
  'baidu/ernie-5.5-flash-preview:free',
  'google/gemini-2.5-flash'
]);

function getInitialModel() {
  if (typeof window === 'undefined') return DEFAULT_OPENROUTER_MODEL;
  const saved = (localStorage.getItem('openrouter_model') || '').trim();
  if (!saved || DEPRECATED_MODELS.has(saved)) {
    localStorage.setItem('openrouter_model', DEFAULT_OPENROUTER_MODEL);
    return DEFAULT_OPENROUTER_MODEL;
  }
  return saved;
}

function cleanTextForSpeech(rawText) {
  if (!rawText) return '';
  return rawText
    .replace(/[*_#`~]/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[•\-\+]\s+/g, ', ')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export default function RangerChatbot({
  isOpen,
  onClose,
  activePin,
  onClearActivePin,
  findBestAnswer,
  quickSuggestions = [],
  locations = []
}) {
  const [messages, setMessages] = useState([
    {
      id: 'msg-init-1',
      sender: 'ai',
      text: 'Halo! Selamat datang di **A.C.E.N.G-NESA** (*AI Chat Ecology Navigation Guide of UNESA*). Saya **Mas Aceng**, asisten AI yang siap membantu menjawab pertanyaan Anda seputar **flora**, **fauna**, **fasilitas**, sejarah **Jalur Cinta**, dan ekosistem Hutan Kampus UNESA Lidah Wetan. 🌿',
      time: 'Baru saja'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [speakingMessageId, setSpeakingMessageId] = useState(null);

  // OpenRouter API States
  const [apiKey, setApiKey] = useState(() =>
    typeof window !== 'undefined'
      ? (localStorage.getItem('openrouter_api_key') ?? DEFAULT_OPENROUTER_API_KEY)
      : DEFAULT_OPENROUTER_API_KEY
  );
  const [model, setModel] = useState(getInitialModel);
  const [lastUsedModel, setLastUsedModel] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  const [tempKey, setTempKey] = useState(apiKey);
  const [tempModel, setTempModel] = useState(model);
  const [keySavedFeedback, setKeySavedFeedback] = useState(false);

  const streamEndRef = useRef(null);

  // Auto-scroll ke pesan terbaru
  useEffect(() => {
    if (streamEndRef.current) {
      streamEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  // Sapaan kontekstual saat pengguna memilih pin di peta
  useEffect(() => {
    if (activePin) {
      const pinGreeting = {
        id: `msg-pin-${Date.now()}`,
        sender: 'ai',
        text: `Anda sekarang sedang mengamati **${activePin.name}**${activePin.latinName ? ` (*${activePin.latinName}*)` : ''}. ${activePin.description}\n\nAda yang ingin ditanyakan mengenai peran ekologis atau manfaat spesimen ini?`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, pinGreeting]);
    }
  }, [activePin]);

  // Sinkronisasi data flora, fauna, dan fasilitas dari peta
  const buildEcosystemContext = () => {
    if (Array.isArray(locations) && locations.length > 0) {
      const floraList = locations
        .filter(l => l.category === 'flora')
        .map(l => `- ${l.name}${l.latinName ? ` (${l.latinName})` : ''}: ${l.description || '-'}`)
        .join('\n');
      const faunaList = locations
        .filter(l => l.category === 'fauna')
        .map(l => `- ${l.name}${l.latinName ? ` (${l.latinName})` : ''}: ${l.description || '-'}`)
        .join('\n');
      const facilityList = locations
        .filter(l => l.category === 'facility')
        .map(l => `- ${l.name}: ${l.description || '-'}`)
        .join('\n');

      return `FLORA TERDATA:\n${floraList || '- (belum ada data)'}\n\nFAUNA TERDATA:\n${faunaList || '- (belum ada data)'}\n\nFASILITAS TERDATA:\n${facilityList || '- (belum ada data)'}`;
    }

    return `FLORA UTAMA:
- Pohon Mahoni (Swietenia mahagoni), Bambu Ori (Bambusa blumeana), Pohon Bintaro (Cerbera manghas), Pohon Ki Serut, Pohon Cemara, Tabebuya Kuning & Ungu, Pohon Anting Putri, Pohon Sawo Hijau, Pohon Nangka & Nangka Merah, Pohon Lamtoro, Pohon Bakau Kurap, Pohon Melinjo, Pohon Akasia, Pohon Buah Mojo, Bunga Kertas, Pohon Spatugea, Bambu Kuning, Pohon Mimba, Pohon Angsana, Pohon Pulai, Pohon Flamboyan, Pohon Baobab, Pohon Glodok Tiang, Pohon Randu, Pohon Trembesi, Pohon Kelapa Gading, Pohon Mangga Gadung & Manalagi, Pohon Murbei, Pohon Kelor, Pohon Plum Manilo, Pohon Kenanga, Pohon Delima, Pohon Jeruk Limau, Pohon Waru, Pohon Sengon.

FAUNA UTAMA:
- Kolam Ikan Nila & Biota Kolam Teratai, Spot Merak Hijau (Pavo muticus), Spot Ular Python (Pythonidae), Spot Iguana Hijau (Iguana iguana), Spot Rusa Totol (Axis axis), Spot Rusa (Cervidae), Spot Ayam, Angsa, dan Kalkun, serta Ayam Kate.

FASILITAS UTAMA:
- Lab Merdeka Belajar Lingkungan (#FS-01), Gazebo Edukasi Lingkungan (#FS-02), Portal Masuk Selatan Hutan Kota (#FS-03), Danau Goresan UNESA, Pagupon Burung Dara (Columba livia), Kolam Ikan, Monumen Pancasila, Tempat Rehat, dan Outdoor GYM.`;
  };

  // Kirim pesan (Proxy /api/chat atau Key Pribadi + Fallback otomatis ke openrouter/free & lokal)
  const handleSendMessage = async (textToSend) => {
    const query = (textToSend || inputText).trim();
    if (!query) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    const systemPrompt = `Anda adalah Mas Aceng, asisten AI resmi A.C.E.N.G-NESA (AI Chat Ecology Navigation Guide of UNESA) untuk Hutan Kota & Arboretum Universitas Negeri Surabaya (UNESA) Kampus Lidah Wetan (Surabaya Barat).

BATASAN TOPIK (WAJIB DIPATUHI):
1. Anda HANYA boleh menjawab pertanyaan yang berkaitan dengan:
  - Flora (tumbuhan/pohon) yang ada di Hutan Kampus UNESA.
  - Fauna (satwa/burung/reptil/ikan/unggas) yang ada di Hutan Kampus UNESA.
  - Fasilitas, zona, dan area rekreasi/riset yang ada di Hutan Kampus UNESA.
  - Jalur Cinta, koordinat, ekologi, konservasi, dan iklim mikro Hutan Kampus UNESA.
2. Jika pengguna bertanya di luar topik tersebut (misalnya politik, coding, tugas umum, gosip, resep masakan, berita dunia, atau topik non-Hutan UNESA lainnya), TOLAK DENGAN SOPAN dalam 1–2 kalimat dan arahkan kembali pengguna untuk bertanya tentang flora, fauna, atau fasilitas di Hutan Kampus UNESA.
3. Jangan mengarang spesies, fasilitas, atau angka di luar data di bawah ini. Jika suatu data spesifik belum tercatat, sampaikan dengan jujur bahwa data tersebut belum tercantum di peta A.C.E.N.G-NESA.

DATA SPASIAL & EKOSISTEM HUTAN KAMPUS UNESA:
- Koordinat Titik Pusat: -7.300070, 112.671069
- Jalur Cinta: rute jalan santai/lari melingkar berbentuk siluet hati yang mengelilingi kawasan arboretum.

${buildEcosystemContext()}

KONTEKS SPESIMEN YANG SEDANG DIPILIH:
${activePin ? `Pengguna sedang mengamati pin: ${activePin.name}${activePin.latinName ? ` (${activePin.latinName})` : ''} | Kategori: ${activePin.category}. Deskripsi: ${activePin.description}` : 'Pengguna sedang menjelajahi peta umum.'}

FORMAT JAWABAN:
- Gunakan Bahasa Indonesia yang ramah, santun, dan bernuansa pecinta alam.
- Gunakan Markdown rapi (**tebal** untuk nama/istilah penting, *miring* untuk nama ilmiah, dan poin dengan tanda "- ").
- Jaga jawaban ringkas (2–4 paragraf singkat atau daftar poin pendek).`;

    const history = messages.slice(-6).map(m => ({
      role: m.sender === 'user' ? 'user' : 'assistant',
      content: m.text
    }));

    const activeKey = apiKey.trim();
    const useDirectKey = activeKey.length > 0;
    const endpoint = useDirectKey
      ? 'https://openrouter.ai/api/v1/chat/completions'
      : '/api/chat';

    const headers = { 'Content-Type': 'application/json' };
    if (useDirectKey) {
      headers['Authorization'] = `Bearer ${activeKey}`;
      headers['HTTP-Referer'] = typeof window !== 'undefined' ? window.location.href : '';
      headers['X-Title'] = 'A.C.E.N.G-NESA (Mas Aceng AI)';
    }

    const candidateModels = [
      (model || DEFAULT_OPENROUTER_MODEL).trim(),
      'openrouter/free'
    ].filter((m, idx, arr) => m && arr.indexOf(m) === idx);

    let reply = null;
    let servedBy = '';
    let lastError = null;

    for (const candidateModel of candidateModels) {
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers,
          body: JSON.stringify({
            model: candidateModel,
            messages: [
              { role: 'system', content: systemPrompt },
              ...history,
              { role: 'user', content: query }
            ]
          })
        });

        if (!res.ok) {
          const errBody = await res.json().catch(() => ({}));
          throw new Error(errBody.error?.message || `HTTP ${res.status}`);
        }

        const data = await res.json();
        const content = data.choices?.[0]?.message?.content;
        if (!content) {
          throw new Error('Respons AI kosong');
        }
        reply = content;
        servedBy = data.model || candidateModel;
        break;
      } catch (err) {
        console.warn(`AI Proxy / OpenRouter (${candidateModel}) issue:`, err);
        lastError = err;
      }
    }

    if (reply) {
      setLastUsedModel(servedBy);
      setMessages(prev => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          sender: 'ai',
          text: reply,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } else {
      const localFallback = findBestAnswer
        ? findBestAnswer(query, activePin)
        : 'Informasi hutan kampus berhasil ditemukan.';
      setMessages(prev => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          sender: 'ai',
          text: `*(Pemberitahuan: Koneksi AI terkendala: ${lastError?.message || 'Semua model gagal merespons'} — dialihkan ke basis pengetahuan lokal)*\n\n${localFallback}`,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }

    setIsTyping(false);
  };

  // Text-to-speech
  const handleSpeak = (msgId, text) => {
    if (!window.speechSynthesis) return;

    if (speakingMessageId === msgId) {
      window.speechSynthesis.cancel();
      setSpeakingMessageId(null);
    } else {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(cleanTextForSpeech(text));
      utterance.lang = 'id-ID';
      utterance.rate = 1.0;
      utterance.onend = () => setSpeakingMessageId(null);
      utterance.onerror = () => setSpeakingMessageId(null);
      window.speechSynthesis.speak(utterance);
      setSpeakingMessageId(msgId);
    }
  };

  const handleResetChat = () => {
    window.speechSynthesis?.cancel();
    setSpeakingMessageId(null);
    setMessages([
      {
        id: `reset-${Date.now()}`,
        sender: 'ai',
        text: 'Obrolan telah di-reset. Silakan tanyakan apa saja seputar **flora**, **fauna**, **fasilitas**, koordinat, dan **Jalur Cinta** Hutan UNESA! 🍃',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  // Parser inline Markdown
  const renderInlineMarkdown = (text, keyPrefix = 'in') => {
    const tokenRegex = /(\*\*\*[^*]+\*\*\*|\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
    const parts = text.split(tokenRegex);

    return parts.map((part, i) => {
      if (!part) return null;
      if (part.startsWith('***') && part.endsWith('***') && part.length > 6) {
        return (
          <strong key={`${keyPrefix}-${i}`} className="font-bold italic text-primary">
            {part.slice(3, -3)}
          </strong>
        );
      }
      if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
        return (
          <strong key={`${keyPrefix}-${i}`} className="font-semibold text-primary">
            {part.slice(2, -2)}
          </strong>
        );
      }
      if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
        return (
          <em key={`${keyPrefix}-${i}`} className="italic text-on-surface/95">
            {part.slice(1, -1)}
          </em>
        );
      }
      if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
        return (
          <code
            key={`${keyPrefix}-${i}`}
            className="px-1 py-0.5 rounded bg-surface-container-highest text-secondary font-mono text-[11px]"
          >
            {part.slice(1, -1)}
          </code>
        );
      }
      return <React.Fragment key={`${keyPrefix}-${i}`}>{part}</React.Fragment>;
    });
  };

  // Parser blok Markdown
  const renderFormattedText = (text) => {
    if (!text) return null;
    return text.split('\n').map((rawLine, idx) => {
      const line = rawLine.trim();
      if (line === '') return <div key={idx} className="h-1.5" />;

      const headingMatch = line.match(/^(#{1,3})\s+(.+)$/);
      if (headingMatch) {
        return (
          <p key={idx} className="font-bold text-primary text-[12.5px] mt-1.5 mb-0.5 leading-snug">
            {renderInlineMarkdown(headingMatch[2], `h-${idx}`)}
          </p>
        );
      }

      const bulletMatch = line.match(/^[-*•]\s+(.+)$/);
      if (bulletMatch) {
        return (
          <div key={idx} className="flex items-start gap-1.5 pl-1 my-0.5 leading-relaxed">
            <span className="text-primary font-bold mt-[1px] shrink-0">•</span>
            <span className="flex-1">{renderInlineMarkdown(bulletMatch[1], `b-${idx}`)}</span>
          </div>
        );
      }

      const numMatch = line.match(/^(\d+\.)\s+(.+)$/);
      if (numMatch) {
        return (
          <div key={idx} className="flex items-start gap-1.5 pl-1 my-0.5 leading-relaxed">
            <span className="text-primary font-semibold shrink-0">{numMatch[1]}</span>
            <span className="flex-1">{renderInlineMarkdown(numMatch[2], `n-${idx}`)}</span>
          </div>
        );
      }

      return (
        <p key={idx} className="my-0.5 leading-relaxed">
          {renderInlineMarkdown(rawLine, `p-${idx}`)}
        </p>
      );
    });
  };

  if (!isOpen) return null;

  const displayModelName = ((lastUsedModel || model).split('/')[1] || model).replace(':free', '');

  return (
    <div
      className={`absolute top-2.5 sm:top-3.5 right-2 sm:right-4 md:right-6 z-40 w-[calc(100%-1rem)] sm:w-[380px] lg:w-[400px] bg-surface-container-high/95 backdrop-blur-2xl rounded-2xl shadow-[0_16px_40px_rgba(0,0,0,0.6)] border border-primary/20 flex flex-col overflow-hidden transition-all duration-300 animate-slideInRight ${
        isMinimized ? 'h-13 sm:h-14' : 'h-[calc(100%-1.25rem)] sm:h-[calc(100%-2.75rem)] max-h-[660px]'
      }`}
    >
      {/* Header Chatbot */}
      <div className="p-3 bg-surface-container-highest/70 flex items-center justify-between border-b border-white/5 shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="relative w-9 h-9 rounded-xl bg-primary/20 flex items-center justify-center text-primary border border-primary/30 shadow-inner">
            <span className="material-symbols-outlined text-[20px]">psychology_alt</span>
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-primary ring-2 ring-surface"></span>
          </div>
          <div className="flex flex-col text-left">
            <span className="font-headline-sm text-xs text-on-surface font-bold flex items-center gap-1.5 leading-tight">
              Mas Aceng
              <span className="font-label-sm text-[9.5px] text-primary bg-primary/10 px-1.5 py-0.2 rounded font-semibold border border-primary/20">
                A.C.E.N.G
              </span>
            </span>
            <span className="font-label-sm text-[10px] text-on-surface-variant flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
              <span className="truncate max-w-[165px]">
                {apiKey ? `Key Pribadi • ${displayModelName}` : `Server Aman • ${displayModelName}`}
              </span>
            </span>
          </div>
        </div>

        {/* Kontrol Header */}
        <div className="flex items-center gap-1 text-on-surface-variant">
          <button
            onClick={() => setShowSettings(!showSettings)}
            className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${
              showSettings
                ? 'bg-primary text-on-primary'
                : apiKey ? 'text-primary hover:bg-surface-container' : 'hover:bg-surface-container'
            }`}
            title="Pengaturan OpenRouter API Key"
          >
            <span className="material-symbols-outlined text-[17px]">key</span>
          </button>
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="w-7 h-7 rounded-lg hover:bg-surface-container flex items-center justify-center transition-colors"
            title={isMinimized ? 'Perbesar Panel' : 'Perkecil Panel'}
          >
            <span className="material-symbols-outlined text-[18px]">{isMinimized ? 'expand_less' : 'minimize'}</span>
          </button>
          <button
            onClick={handleResetChat}
            className="w-7 h-7 rounded-lg hover:bg-surface-container flex items-center justify-center transition-colors"
            title="Reset Obrolan"
          >
            <span className="material-symbols-outlined text-[18px]">restart_alt</span>
          </button>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-lg hover:bg-surface-container hover:text-error flex items-center justify-center transition-colors"
            title="Tutup Chat"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Panel Konfigurasi OpenRouter */}
          {showSettings && (
            <div className="p-3 bg-surface-container-lowest/95 border-b border-white/5 space-y-2.5 text-left animate-fadeIn">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-primary flex items-center gap-1">
                  <span className="material-symbols-outlined text-[15px]">key</span>
                  Konfigurasi OpenRouter API
                </span>
                <a
                  href="https://openrouter.ai/models?max_price=0"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[10px] text-primary hover:underline flex items-center gap-0.5"
                >
                  <span>Daftar Model Gratis</span>
                  <span className="material-symbols-outlined text-[11px]">open_in_new</span>
                </a>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-on-surface-variant font-medium">API Key Pribadi (opsional):</label>
                <input
                  type="password"
                  value={tempKey}
                  onChange={(e) => setTempKey(e.target.value)}
                  placeholder="sk-or-v1-xxxxxxxx..."
                  className="w-full px-2.5 py-1.5 bg-surface-container rounded-lg text-[11px] text-on-surface focus:outline-none focus:ring-1 focus:ring-primary border border-white/10"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-on-surface-variant font-medium">Model AI (atau ketik slug lain):</label>
                <input
                  type="text"
                  list="openrouter-model-presets"
                  value={tempModel}
                  onChange={(e) => setTempModel(e.target.value)}
                  placeholder="openrouter/free"
                  className="w-full px-2.5 py-1.5 bg-surface-container rounded-lg text-[10.5px] text-on-surface border border-white/10 focus:outline-none focus:ring-1 focus:ring-primary"
                />
                <datalist id="openrouter-model-presets">
                  <option value="openrouter/free">Otomatis: Free Models Router (Gratis)</option>
                  <option value="openai/gpt-4o-mini">OpenAI: GPT-4o Mini (Berbayar)</option>
                </datalist>
              </div>

              <div className="flex items-center justify-between pt-1">
                <div className="text-[9.5px] text-on-surface-variant">
                  {keySavedFeedback
                    ? <span className="text-primary font-bold animate-pulse">✓ Pengaturan tersimpan!</span>
                    : (apiKey ? '✅ Key pribadi aktif di browser' : 'ℹ️ Kosong = Pakai proxy server /api/chat')}
                </div>
                <div className="flex items-center gap-1.5">
                  {apiKey && (
                    <button
                      type="button"
                      onClick={() => {
                        setApiKey('');
                        setTempKey('');
                        localStorage.setItem('openrouter_api_key', '');
                        setKeySavedFeedback(true);
                        setTimeout(() => setKeySavedFeedback(false), 1500);
                      }}
                      className="px-2 py-1 bg-surface-container text-error rounded-lg text-[10.5px] hover:bg-surface-container-highest transition-colors"
                    >
                      Hapus Key
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      const k = tempKey.trim();
                      const m = tempModel.trim() || DEFAULT_OPENROUTER_MODEL;
                      setApiKey(k);
                      setModel(m);
                      setTempModel(m);
                      setLastUsedModel('');
                      localStorage.setItem('openrouter_api_key', k);
                      localStorage.setItem('openrouter_model', m);
                      setKeySavedFeedback(true);
                      window.showAppToast?.('Pengaturan API disimpan!', 'success');
                      setTimeout(() => {
                        setKeySavedFeedback(false);
                        setShowSettings(false);
                      }, 800);
                    }}
                    className="px-3 py-1 bg-primary text-on-primary font-bold rounded-lg text-[10.5px] hover:bg-primary-fixed shadow-sm transition-all"
                  >
                    Simpan
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Banner Konteks Pin Aktif */}
          {activePin && (
            <div className="px-3 py-1.5 bg-surface-container-lowest/80 flex items-center justify-between text-on-surface-variant border-b border-white/5 shrink-0 text-left">
              <div className="flex items-center gap-1.5 text-xs truncate">
                <span className="material-symbols-outlined text-[15px] text-primary">pin_drop</span>
                <span className="truncate">
                  Konteks: <strong className="text-on-surface">{activePin.name}</strong>
                </span>
              </div>
              <button
                onClick={onClearActivePin}
                className="text-[10.5px] text-primary hover:underline ml-2 whitespace-nowrap"
              >
                Lepas Konteks
              </button>
            </div>
          )}

          {/* Aliran Pesan */}
          <div className="flex-1 overflow-y-auto p-3.5 space-y-3 font-body-sm text-[12.5px] text-left">
            {messages.map(msg => (
              <div
                key={msg.id}
                className={`flex items-start gap-2 ${msg.sender === 'user' ? 'justify-end' : ''}`}
              >
                {msg.sender === 'ai' && (
                  <div className="w-6 h-6 rounded-lg bg-primary/20 text-primary flex items-center justify-center shrink-0 mt-0.5 border border-primary/20">
                    <span className="material-symbols-outlined text-[14px]">eco</span>
                  </div>
                )}

                <div
                  className={`p-3 rounded-2xl relative group ${
                    msg.sender === 'user'
                      ? 'rounded-tr-sm bg-primary text-on-primary font-medium shadow-md shadow-primary/20 max-w-[85%]'
                      : 'rounded-tl-sm bg-surface-container-low/95 text-on-surface shadow-sm border border-white/5 max-w-[90%]'
                  }`}
                >
                  <div>{msg.sender === 'ai' ? renderFormattedText(msg.text) : msg.text}</div>

                  <div className={`flex items-center justify-between gap-2 mt-1.5 pt-1 text-[10px] ${
                    msg.sender === 'user' ? 'text-on-primary/70' : 'text-on-surface-variant/70 border-t border-white/5'
                  }`}>
                    <span>{msg.time}</span>
                    {msg.sender === 'ai' && (
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleSpeak(msg.id, msg.text)}
                          className={`hover:text-primary transition-colors ${
                            speakingMessageId === msg.id ? 'text-secondary animate-pulse' : ''
                          }`}
                          title="Dengarkan Suara"
                        >
                          <span className="material-symbols-outlined text-[14px]">
                            {speakingMessageId === msg.id ? 'volume_up' : 'volume_mute'}
                          </span>
                        </button>
                        <button
                          onClick={() => {
                            if (window.copyToClipboard) {
                              window.copyToClipboard(msg.text, 'Teks obrolan disalin!');
                            } else if (navigator.clipboard) {
                              navigator.clipboard.writeText(msg.text);
                              window.showAppToast?.('Teks obrolan disalin!', 'success');
                            }
                          }}
                          className="hover:text-primary transition-colors"
                          title="Salin Teks"
                        >
                          <span className="material-symbols-outlined text-[13px]">content_copy</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-start gap-2 animate-fadeIn">
                <div className="w-6 h-6 rounded-lg bg-primary/20 text-primary flex items-center justify-center shrink-0 mt-0.5">
                  <span className="material-symbols-outlined text-[14px]">eco</span>
                </div>
                <div className="p-3 rounded-2xl rounded-tl-sm bg-surface-container-low/95 text-on-surface text-xs flex items-center gap-1.5 border border-white/5">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
                  <span className="text-on-surface-variant">Mas Aceng sedang merangkum data hutan...</span>
                </div>
              </div>
            )}

            <div ref={streamEndRef} />
          </div>

          {/* Quick Suggestions */}
          <div className="px-3 py-1.5 bg-surface-container-lowest/60 flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0 border-t border-white/5">
            {quickSuggestions.map((item, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(item.prompt)}
                className="px-2.5 py-1 rounded-full bg-surface-container-high hover:bg-surface-container-highest text-on-surface-variant hover:text-primary text-[11px] font-label-md whitespace-nowrap transition-colors border border-white/5"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Form Input */}
          <div className="p-2.5 bg-surface-container-highest/80 border-t border-white/5 shrink-0">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="relative flex items-center gap-1.5"
            >
              <button
                type="button"
                onClick={() => handleSendMessage('Berapa koordinat dan petunjuk rute jalan di Hutan Kampus UNESA?')}
                className="w-8 h-8 rounded-lg bg-surface-container-lowest/80 text-on-surface-variant hover:text-primary flex items-center justify-center transition-colors border border-white/5"
                title="Tanya Koordinat & Rute"
              >
                <span className="material-symbols-outlined text-[18px]">near_me</span>
              </button>

              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Tanya apa saja tentang Hutan UNESA..."
                className="flex-1 h-9 px-3 bg-surface-container-lowest rounded-xl font-body-sm text-[12px] text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-1 focus:ring-primary shadow-inner border border-white/5"
              />

              <button
                type="submit"
                disabled={!inputText.trim()}
                className="w-9 h-9 rounded-xl bg-primary hover:bg-primary-fixed text-on-primary disabled:opacity-40 disabled:hover:bg-primary flex items-center justify-center transition-all shadow-[0_0_12px_rgba(16,185,129,0.4)]"
              >
                <span className="material-symbols-outlined text-[18px]">send</span>
              </button>
            </form>
          </div>
        </>
      )}
    </div>
  );
}

if (typeof window !== 'undefined') {
  window.RangerChatbot = RangerChatbot;
}