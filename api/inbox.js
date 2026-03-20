// api/inbox.js
module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  const API_KEY = process.env.AXILON_API_KEY;
  if (!API_KEY) {
    return res.status(500).json({
      error: 'AXILON_API_KEY not set',
      hint: 'Add AXILON_API_KEY in Vercel → Settings → Environment Variables',
    });
  }

  const email = req.query.email;
  if (!email) return res.status(400).json({ error: 'Missing email parameter' });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: 'Invalid email' });

  try {
    const upstream = await fetch(
      'https://mail.axilon.app/api/email/inbox/' + encodeURIComponent(email),
      {
        headers: {
          'Authorization': 'Bearer ' + API_KEY,
          'Content-Type':  'application/json',
          'User-Agent':    'DropMail/2.0',
          'Cache-Control': 'no-cache',
        },
      }
    );

    const text = await upstream.text();
    let data;
    try { data = JSON.parse(text); } catch (_) { data = { raw: text }; }

    if (!upstream.ok) {
      return res.status(upstream.status).json({ error: 'Axilon error', detail: text.slice(0, 200) });
    }

    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).json(data);
  } catch (err) {
    return res.status(502).json({ error: 'Could not reach Axilon API', detail: err.message });
  }
};
