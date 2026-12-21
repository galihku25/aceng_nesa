// api/chat.js — Vercel Serverless Proxy untuk OpenRouter API
export default async function handler(req, res) {
  // Izinkan hanya metode POST
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: { message: 'Method Not Allowed. Gunakan POST.' } });
  }

  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      error: { message: 'OPENROUTER_API_KEY belum diatur di Environment Variables Vercel / .env.' }
    });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const { model, messages } = body;

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({
        error: { message: 'Parameter messages tidak valid atau kosong.' }
      });
    }

    const selectedModel = model || process.env.OPENROUTER_MODEL || 'baidu/ernie-5.5-flash-preview:free';

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'HTTP-Referer': req.headers.origin || req.headers.referer || '',
        'X-Title': 'A.C.E.N.G-NESA (Mas Aceng AI)',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: selectedModel,
        messages
      })
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      return res.status(response.status).json({
        error: {
          message: data?.error?.message || `OpenRouter error (HTTP ${response.status})`
        }
      });
    }

    return res.status(200).json(data);
  } catch (err) {
    return res.status(500).json({
      error: { message: err?.message || 'Terjadi kesalahan internal pada proxy /api/chat.' }
    });
  }
}