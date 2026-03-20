// api/generate.js — Vercel Serverless Function
// POST /api/generate
// Rate limited: 5 emails per IP per 24 hours (via Vercel KV if available)

const LIMIT       = 5;
const WINDOW_SECS = 60 * 60 * 24;

// Safe KV import — if KV is not set up, we fail open (no crash)
let kv = null;
try {
  kv = require('@vercel/kv').kv;
} catch (_) {
  console.warn('[DropMail] @vercel/kv not available — rate limiting disabled');
}

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const API_KEY = process.env.AXILON_API_KEY;
  if (!API_KEY) {
    console.error('[DropMail] AXILON_API_KEY env var is NOT set in Vercel!');
    return res.status(500).json({
      error: 'Server misconfiguration — AXILON_API_KEY missing',
      hint: 'Go to Vercel Dashboard → Your Project → Settings → Environment Variables and add AXILON_API_KEY',
    });
  }

  // Rate limiting (only if KV is available)
  if (kv) {
    try {
      const ip =
        (req.headers['x-forwarded-for'] || '').split(',')[0].trim() ||
        req.headers['x-real-ip'] || 'unknown';
      const kvKey = 'ratelimit:generate:' + ip;
      const count = await kv.incr(kvKey);
      if (count === 1) await kv.expire(kvKey, WINDOW_SECS);
      const ttl = await kv.ttl(kvKey);
      if (count > LIMIT) {
        const hours   = Math.ceil(ttl / 3600);
        const minutes = Math.ceil((ttl % 3600) / 60);
        const resetIn = ttl > 3600 ? hours + 'h ' + minutes + 'm' : minutes + ' minute' + (minutes !== 1 ? 's' : '');
        return res.status(429).json({ error: 'Rate limit reached', limit: LIMIT, used: LIMIT, remaining: 0, resetIn, ttl });
      }
      res.setHeader('X-RateLimit-Limit',     String(LIMIT));
      res.setHeader('X-RateLimit-Remaining', String(Math.max(0, LIMIT - count)));
    } catch (kvErr) {
      console.error('[DropMail] KV error (proceeding anyway):', kvErr.message);
    }
  }

  try {
    const upstream = await fetch('https://mail.axilon.app/api/email/generate', {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + API_KEY,
        'Content-Type':  'application/json',
        'User-Agent':    'DropMail/2.0',
      },
      body: JSON.stringify(req.body || {}),
    });

    const text = await upstream.text();
    let data;
    try { data = JSON.parse(text); } catch (_) { data = { raw: text }; }

    if (!upstream.ok) {
      console.error('[DropMail] Axilon error:', upstream.status, text.slice(0, 300));
      return res.status(upstream.status).json({ error: 'Axilon API error', status: upstream.status, detail: text.slice(0, 200) });
    }
    return res.status(200).json(data);

  } catch (err) {
    console.error('[DropMail] generate fetch failed:', err.message);
    return res.status(502).json({ error: 'Could not reach Axilon API', detail: err.message });
  }
};
