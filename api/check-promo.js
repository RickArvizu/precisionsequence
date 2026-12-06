export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { email, code } = req.body || {};
  const normalizedEmail = String(email || '').trim().toLowerCase();
  const normalizedCode = String(code || '').trim().toUpperCase();

  if (!normalizedEmail || !normalizedEmail.includes('@')) {
    return res.status(400).json({ error: 'Valid email required' });
  }

  if (normalizedCode !== 'WELCOME2027') {
    return res.status(200).json({ valid: true, message: 'Code not restricted' });
  }

  const kvUrl = process.env.KV_REST_API_URL;
  const kvToken = process.env.KV_REST_API_TOKEN;

  if (!kvUrl || !kvToken) {
    // Fallback: allow if KV not configured yet (so site doesn't break)
    return res.status(200).json({ valid: true, message: 'KV not configured, allowing code' });
  }

  const key = `welcome2027:${normalizedEmail}`;

  try {
    // Check if already used
    const checkRes = await fetch(`${kvUrl}/get/${encodeURIComponent(key)}`, {
      headers: { Authorization: `Bearer ${kvToken}` },
    });
    const checkData = await checkRes.json();

    if (checkData.result) {
      return res.status(200).json({
        valid: false,
        message: 'This welcome code has already been used with this email address.',
      });
    }

    // Mark as used (no expiration, permanent)
    await fetch(`${kvUrl}/set/${encodeURIComponent(key)}/1`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${kvToken}` },
    });

    return res.status(200).json({
      valid: true,
      message: 'Welcome code applied. 15% off.',
    });
  } catch (err) {
    console.error('Promo check error:', err);
    return res.status(500).json({ error: 'Could not verify promo code' });
  }
}
