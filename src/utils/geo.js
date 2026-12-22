// Geolocation, Haversine distance, Web Mercator projection & OSRM road routing utilities

export const STORE_COORDS = {
  lat: 8.6394,
  lng: 124.7547,
  label: 'Café BOOM (Kimaya, Jasaan, Mis. Or.)'
};

const EARTH_RADIUS_KM = 6371;
const DEG_TO_RAD = Math.PI / 180;

/**
 * Computes straight-line geodesic distance in kilometers using the Haversine formula.
 */
export function haversineDistanceKm(a, b) {
  if (!a || !b) return 0;
  const dLat = (b.lat - a.lat) * DEG_TO_RAD;
  const dLng = (b.lng - a.lng) * DEG_TO_RAD;
  const lat1 = a.lat * DEG_TO_RAD;
  const lat2 = b.lat * DEG_TO_RAD;

  const h =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) * Math.sin(dLng / 2);

  return 2 * EARTH_RADIUS_KM * Math.asin(Math.min(1, Math.sqrt(h)));
}

/**
 * Road-adjusted fallback ETA in minutes (distanceKm * 1.3 road factor / 28 km/h).
 */
export function computeFallbackEtaMins(distanceKm) {
  if (!distanceKm || distanceKm <= 0.05) return 1;
  return Math.max(1, Math.round(((distanceKm * 1.3) / 28) * 60));
}

/**
 * Fetches real road polyline, distance (km), and driving duration (mins) from OSRM.
 * Falls back gracefully to Haversine straight-line estimate if OSRM is unreachable.
 */
export async function fetchOsrmRoute(origin, destination) {
  const fallbackDist = haversineDistanceKm(origin, destination);
  const fallback = {
    source: 'haversine',
    distanceKm: Number(fallbackDist.toFixed(2)),
    durationMins: computeFallbackEtaMins(fallbackDist),
    coordinates: [
      [origin.lat, origin.lng],
      [destination.lat, destination.lng]
    ],
    streetSummary: 'Direct route estimate'
  };

  try {
    const url = `https://router.project-osrm.org/route/v1/driving/${origin.lng},${origin.lat};${destination.lng},${destination.lat}?overview=full&geometries=geojson&steps=true`;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);

    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timeout);

    if (!res.ok) return fallback;
    const data = await res.json();
    const route = data?.routes?.[0];
    if (!route?.geometry?.coordinates?.length) return fallback;

    const coords = route.geometry.coordinates.map(([lng, lat]) => [lat, lng]);
    const steps = route.legs?.[0]?.steps || [];
    const roadNames = [...new Set(steps.map((s) => s.name).filter(Boolean))].slice(0, 3);

    return {
      source: 'osrm',
      distanceKm: Number((route.distance / 1000).toFixed(2)),
      durationMins: Math.max(1, Math.round(route.duration / 60)),
      coordinates: coords,
      streetSummary: roadNames.length ? `Via ${roadNames.join(' → ')}` : 'Fastest road route'
    };
  } catch {
    return fallback;
  }
}

/**
 * Web Mercator projection: lat/lng -> world pixel coordinates at given zoom level (256px tiles).
 */
export function latLngToPixel(lat, lng, zoom) {
  const scale = 256 * Math.pow(2, zoom);
  const x = ((lng + 180) / 360) * scale;
  const sinLat = Math.sin(lat * DEG_TO_RAD);
  const clampedSin = Math.max(-0.9999, Math.min(0.9999, sinLat));
  const y = (0.5 - Math.log((1 + clampedSin) / (1 - clampedSin)) / (4 * Math.PI)) * scale;
  return { x, y };
}

/**
 * Inverse Web Mercator projection: world pixel coordinates -> lat/lng.
 */
export function pixelToLatLng(x, y, zoom) {
  const scale = 256 * Math.pow(2, zoom);
  const lng = (x / scale) * 360 - 180;
  const n = Math.PI - (2 * Math.PI * y) / scale;
  const lat = (180 / Math.PI) * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n)));
  return { lat, lng };
}

/**
 * Generates Google Maps directions URL for external navigation handoff.
 */
export function getGoogleMapsDirectionsUrl(origin, destination) {
  return `https://www.google.com/maps/dir/?api=1&origin=${origin.lat},${origin.lng}&destination=${destination.lat},${destination.lng}&travelmode=driving`;
}
