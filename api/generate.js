// api/generate.js
const LIMIT       = 3; // free tier: 3 per day
const WINDOW_MS   = 24 * 60 * 60 * 1000;
const WINDOW_SECS = 24 * 60 * 60;

// Try to load Vercel KV — not required
let kv = null;
try { kv = require('@vercel/kv').kv; } catch (_) {}

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const API_KEY = process.env.AXILON_API_KEY;
  if (!API_KEY) {
    return res.status(500).json({
      error: 'AXILON_API_KEY not set',
      hint: 'Add AXILON_API_KEY in Vercel Dashboard → Settings → Environment Variables',
    });
  }

  // ── Rate limiting ─────────────────────────────────────────────
  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim()
    || req.headers['x-real-ip'] || 'unknown';

  let count = 1;
  let ttl   = WINDOW_SECS;
  let kvOk  = false;

  if (kv) {
    try {
      const kvKey = 'rl:gen:' + ip;
      count = await kv.incr(kvKey);
      if (count === 1) await kv.expire(kvKey, WINDOW_SECS);
      ttl   = Math.max(1, await kv.ttl(kvKey));
      kvOk  = true;
    } catch (e) {
      console.error('[DropMail] KV error:', e.message);
    }
  }

  // Cookie-based fallback when KV is unavailable
  if (!kvOk) {
    const cookieHeader = req.headers.cookie || '';
    const match = cookieHeader.match(/dm_rl=([^;]+)/);
    const now   = Date.now();

    let cookieData = { count: 0, start: now };
    if (match) {
      try { cookieData = JSON.parse(decodeURIComponent(match[1])); } catch (_) {}
    }

    // Reset window if expired
    if (now - cookieData.start > WINDOW_MS) {
      cookieData = { count: 0, start: now };
    }

    cookieData.count += 1;
    count = cookieData.count;
    ttl   = Math.ceil((WINDOW_MS - (now - cookieData.start)) / 1000);

    const expires = new Date(cookieData.start + WINDOW_MS).toUTCString();
    res.setHeader('Set-Cookie',
      `dm_rl=${encodeURIComponent(JSON.stringify(cookieData))}; Path=/; Expires=${expires}; HttpOnly; SameSite=Strict`
    );
  }

  if (count > LIMIT) {
    const h = Math.ceil(ttl / 3600);
    const m = Math.ceil((ttl % 3600) / 60);
    const resetIn = ttl > 3600 ? `${h}h ${m}m` : `${m} minute${m !== 1 ? 's' : ''}`;
    return res.status(429).json({
      error: 'Rate limit reached',
      limit: LIMIT, used: LIMIT, remaining: 0,
      resetIn, ttl,
    });
  }

  res.setHeader('X-RateLimit-Limit',     String(LIMIT));
  res.setHeader('X-RateLimit-Remaining', String(Math.max(0, LIMIT - count)));
  // ─────────────────────────────────────────────────────────────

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
      return res.status(upstream.status).json({ error: 'Axilon API error', detail: text.slice(0, 200) });
    }
    return res.status(200).json(data);
  } catch (err) {
    console.error('[DropMail] fetch error:', err.message);
    return res.status(502).json({ error: 'Could not reach Axilon API', detail: err.message });
  }
};
