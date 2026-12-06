export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { address } = req.body || {};
  if (!address) {
    return res.status(400).json({ error: 'Address required' });
  }

  try {
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}&limit=1`;
    const response = await fetch(url, {
      headers: { 'User-Agent': 'PrecisionSequenceCheckout/1.0 (support@precisionsequence.com)' },
    });

    if (!response.ok) {
      return res.status(502).json({ error: 'Geocoding service unavailable' });
    }

    const data = await response.json();
    if (!data || !data[0]) {
      return res.status(404).json({ error: 'Address not found' });
    }

    return res.status(200).json({
      lat: parseFloat(data[0].lat),
      lon: parseFloat(data[0].lon),
      display: data[0].display_name,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Geocoding failed' });
  }
}
