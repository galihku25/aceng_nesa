// api/chat.js — Vercel Serverless Function (Node.js ESM)
const DEFAULT_MODEL = (process.env.OPENROUTER_MODEL || 'prime-intellect/intellect-4:free').trim();
const FALLBACK_MODELS = [
  'prime-intellect/intellect-4:free',
  'openrouter/free'
];

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: { message: 'Method not allowed. Use POST.' } });
  }

  const apiKeys = [
    process.env.OPENROUTER_API_KEY,
    process.env.OPENROUTER_API_KEY_2
  ]
    .map(k => (k || '').trim())
    .filter(Boolean);

  if (apiKeys.length === 0) {
    return res.status(500).json({
      error: { message: 'OPENROUTER_API_KEY belum diatur di Environment Variables Vercel.' }
    });
  }

  const { model, messages } = req.body || {};
  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: { message: 'Parameter messages tidak valid.' } });
  }

  const candidateModels = [
    (model || DEFAULT_MODEL).trim(),
    DEFAULT_MODEL,
    ...FALLBACK_MODELS
  ].filter((m, idx, arr) => m && arr.indexOf(m) === idx);

  let lastStatus = 502;
  let lastErrorMessage = 'Semua kombinasi API key dan model gagal merespons.';

  for (const candidateModel of candidateModels) {
    for (let i = 0; i < apiKeys.length; i++) {
      try {
        const upstream = await fetch('https://openrouter.ai/api/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKeys[i]}`,
            'HTTP-Referer': req.headers.origin || req.headers.referer || 'https://aceng-nesa.vercel.app',
            'X-Title': 'A.C.E.N.G-NESA (Mas Aceng AI)'
          },
          body: JSON.stringify({
            model: candidateModel,
            messages
          })
        });

        const data = await upstream.json().catch(() => ({}));

        if (upstream.ok && data.choices?.[0]?.message?.content) {
          return res.status(200).json({
            ...data,
            model: data.model || candidateModel
          });
        }

        lastStatus = upstream.status || 502;
        lastErrorMessage = data.error?.message || `HTTP ${lastStatus}`;
      } catch (err) {
        lastStatus = 502;
        lastErrorMessage = err.message || 'Gagal menghubungi OpenRouter.';
      }
    }
  }

  return res.status(lastStatus).json({
    error: { message: lastErrorMessage }
  });
}