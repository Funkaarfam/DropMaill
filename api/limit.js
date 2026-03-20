// api/limit.js
const LIMIT       = 3;
const WINDOW_MS   = 24 * 60 * 60 * 1000;
const WINDOW_SECS = 24 * 60 * 60;

let kv = null;
try { kv = require('@vercel/kv').kv; } catch (_) {}

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim()
    || req.headers['x-real-ip'] || 'unknown';

  let count = 0;
  let ttl   = WINDOW_SECS;
  let kvOk  = false;

  if (kv) {
    try {
      const kvKey = 'rl:gen:' + ip;
      const raw   = await kv.get(kvKey);
      count = parseInt(raw || '0', 10);
      ttl   = count > 0 ? Math.max(1, await kv.ttl(kvKey)) : WINDOW_SECS;
      kvOk  = true;
    } catch (e) {
      console.error('[DropMail] KV error:', e.message);
    }
  }

  // Cookie-based fallback
  if (!kvOk) {
    const cookieHeader = req.headers.cookie || '';
    const match = cookieHeader.match(/dm_rl=([^;]+)/);
    const now   = Date.now();
    let cookieData = { count: 0, start: now };
    if (match) {
      try { cookieData = JSON.parse(decodeURIComponent(match[1])); } catch (_) {}
    }
    if (now - cookieData.start > WINDOW_MS) cookieData = { count: 0, start: now };
    count = cookieData.count;
    ttl   = Math.ceil((WINDOW_MS - (now - cookieData.start)) / 1000);
  }

  const used  = Math.min(count, LIMIT);
  const left  = Math.max(0, LIMIT - used);
  const h = Math.ceil(ttl / 3600);
  const m = Math.ceil((ttl % 3600) / 60);
  const resetIn = ttl > 3600 ? `${h}h ${m}m` : `${m} minute${m !== 1 ? 's' : ''}`;

  return res.status(200).json({
    limit: LIMIT,
    used,
    remaining: left,
    blocked: left === 0,
    resetIn: left === 0 ? resetIn : null,
    ttl,
  });
};
