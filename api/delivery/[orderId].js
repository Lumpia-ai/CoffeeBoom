// Vercel Serverless API for Café BOOM Live Delivery Tracking (Upstash Redis REST)
// Supports both UPSTASH_REDIS_REST_* and Vercel KV_REST_API_* environment variables.

const TTL_SECONDS = 86400; // 24 hours

function getRedisConfig() {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (!url || !token) return null;
  return { url: url.replace(/\/$/, ''), token };
}

async function redisCommand(config, commandArray) {
  const res = await fetch(config.url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${config.token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(commandArray)
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Upstash error ${res.status}: ${text}`);
  }
  const data = await res.json();
  return data.result;
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Cache-Control', 'no-store, max-age=0');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { orderId } = req.query;
  if (!orderId || typeof orderId !== 'string') {
    return res.status(400).json({ error: 'Missing orderId' });
  }

  const config = getRedisConfig();
  if (!config) {
    return res.status(503).json({
      configured: false,
      error: 'Upstash Redis environment variables are not configured yet.'
    });
  }

  const key = `cafeboom:delivery:${orderId}`;

  try {
    if (req.method === 'GET') {
      const raw = await redisCommand(config, ['GET', key]);
      if (!raw) {
        return res.status(404).json({ configured: true, found: false, delivery: null });
      }
      const delivery = typeof raw === 'string' ? JSON.parse(raw) : raw;
      return res.status(200).json({ configured: true, found: true, delivery });
    }

    if (req.method === 'POST') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
      const existingRaw = await redisCommand(config, ['GET', key]);
      const existing = existingRaw
        ? typeof existingRaw === 'string'
          ? JSON.parse(existingRaw)
          : existingRaw
        : null;

      let trail = Array.isArray(existing?.trail) ? [...existing.trail] : [];
      if (Array.isArray(body.trail) && body.trail.length > trail.length) {
        trail = body.trail;
      }

      if (body.riderCoords && typeof body.riderCoords.lat === 'number' && typeof body.riderCoords.lng === 'number') {
        const last = trail[trail.length - 1];
        const movedEnough =
          !last ||
          Math.abs(last.lat - body.riderCoords.lat) > 0.00003 ||
          Math.abs(last.lng - body.riderCoords.lng) > 0.00003;

        if (movedEnough) {
          trail.push({
            lat: body.riderCoords.lat,
            lng: body.riderCoords.lng,
            ts: Date.now()
          });
        }
      }

      // Cap trail length to last 120 points
      if (trail.length > 120) {
        trail = trail.slice(-120);
      }

      const merged = {
        ...(existing || {}),
        ...body,
        orderId,
        trail,
        updatedAt: new Date().toISOString()
      };

      await redisCommand(config, ['SET', key, JSON.stringify(merged), 'EX', TTL_SECONDS]);
      return res.status(200).json({ configured: true, delivery: merged });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    return res.status(500).json({ configured: true, error: err.message || 'Server error' });
  }
}
