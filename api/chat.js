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

  const requestStart = Date.now();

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

  // Ambil panjang pertanyaan terakhir untuk pencatatan metrik
  const lastUserMsg = [...messages].reverse().find(m => m?.role === 'user')?.content || '';
  const questionLength = String(lastUserMsg).length;

  const candidateModels = [
    (model || DEFAULT_MODEL).trim(),
    DEFAULT_MODEL,
    ...FALLBACK_MODELS
  ].filter((m, idx, arr) => m && arr.indexOf(m) === idx);

  let lastStatus = 502;
  let lastErrorMessage = 'Semua kombinasi API key dan model gagal merespons.';
  let attempts = 0;

  for (const candidateModel of candidateModels) {
    for (let i = 0; i < apiKeys.length; i++) {
      attempts++;
      const llmStart = Date.now();

      try {
        const upstream = await fetch('https://openrouter.ai/api/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKeys[i]}`,
            'HTTP-Referer': req.headers.origin || req.headers.referer || 'https://acengnesa.vercel.app',
            'X-Title': 'A.C.E.N.G-NESA (Mas Aceng AI)'
          },
          body: JSON.stringify({
            model: candidateModel,
            messages
          })
        });

        const llmLatencyMs = Date.now() - llmStart;
        const data = await upstream.json().catch(() => ({}));
        const reply = data.choices?.[0]?.message?.content || '';

        if (upstream.ok && reply) {
          const usage = data.usage || {};
          const metrics = {
            timestamp: new Date().toISOString(),
            requested_model: (model || DEFAULT_MODEL).trim(),
            model_used: data.model || candidateModel,
            key_slot: i + 1,
            attempts,
            http_status: upstream.status,
            latency_llm_ms: llmLatencyMs,
            latency_total_ms: Date.now() - requestStart,
            prompt_tokens: usage.prompt_tokens ?? null,
            completion_tokens: usage.completion_tokens ?? null,
            total_tokens: usage.total_tokens ?? null,
            question_length: questionLength,
            reply_length: reply.length,
            fallback_triggered: candidateModel !== (model || DEFAULT_MODEL).trim()
          };

          // Tercatat otomatis di Vercel -> Logs
          console.log(JSON.stringify({ event: 'CHAT_EVAL_LOG', ...metrics }));

          return res.status(200).json({
            ...data,
            model: metrics.model_used,
            meta: metrics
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

  const failMetrics = {
    timestamp: new Date().toISOString(),
    requested_model: (model || DEFAULT_MODEL).trim(),
    model_used: null,
    attempts,
    http_status: lastStatus,
    latency_total_ms: Date.now() - requestStart,
    prompt_tokens: null,
    completion_tokens: null,
    total_tokens: null,
    question_length: questionLength,
    reply_length: 0,
    fallback_triggered: true,
    error_message: lastErrorMessage
  };

  console.error(JSON.stringify({ event: 'CHAT_EVAL_LOG', ...failMetrics }));

  return res.status(lastStatus).json({
    error: { message: lastErrorMessage },
    meta: failMetrics
  });
}