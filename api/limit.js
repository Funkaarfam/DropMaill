// api/limit.js — Vercel Serverless Function
// GET /api/limit — returns remaining daily generations for this IP

const LIMIT       = 5;
const WINDOW_SECS = 60 * 60 * 24;

let kv = null;
try {
  kv = require('@vercel/kv').kv;
} catch (_) {
  console.warn('[DropMail] @vercel/kv not available — limits disabled');
}

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  // If KV not available, always return full limit (unlimited mode)
  if (!kv) {
    return res.status(200).json({ limit: LIMIT, used: 0, remaining: LIMIT, blocked: false, resetIn: null });
  }

  try {
    const ip =
      (req.headers['x-forwarded-for'] || '').split(',')[0].trim() ||
      req.headers['x-real-ip'] || 'unknown';
    const kvKey = 'ratelimit:generate:' + ip;
    const raw   = await kv.get(kvKey);
    const count = parseInt(raw || '0', 10);
    const ttl   = count > 0 ? await kv.ttl(kvKey) : WINDOW_SECS;
    const used  = Math.min(count, LIMIT);
    const left  = Math.max(0, LIMIT - used);
    const hours   = Math.ceil(ttl / 3600);
    const minutes = Math.ceil((ttl % 3600) / 60);
    const resetIn = ttl > 3600 ? hours + 'h ' + minutes + 'm' : minutes + ' minute' + (minutes !== 1 ? 's' : '');

    return res.status(200).json({
      limit: LIMIT, used, remaining: left,
      blocked: left === 0,
      resetIn: left === 0 ? resetIn : null,
      ttl,
    });
  } catch (err) {
    console.error('[DropMail] KV limit error (returning unlimited):', err.message);
    return res.status(200).json({ limit: LIMIT, used: 0, remaining: LIMIT, blocked: false, resetIn: null });
  }
};
