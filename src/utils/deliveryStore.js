import { STORE_COORDS } from './geo';

const STORAGE_KEY = 'cafeboom_deliveries_v1';
const CHANNEL_NAME = 'cafeboom_delivery_sync';

export const DELIVERY_STATUSES = [
  { id: 'preparing', label: 'Preparing Order', short: 'Preparing', desc: 'Camz is crafting your drinks at Café BOOM' },
  { id: 'picked_up', label: 'Picked Up', short: 'Picked Up', desc: 'Rider has picked up your order' },
  { id: 'on_the_way', label: 'On the Way', short: 'On the Way', desc: 'Rider is heading to your location' },
  { id: 'arriving', label: 'Arriving Soon', short: 'Arriving', desc: 'Rider is just around the corner!' },
  { id: 'delivered', label: 'Delivered', short: 'Delivered', desc: 'Enjoy your Café BOOM drinks!' }
];

function broadcastUpdate(orderId) {
  try {
    if (typeof BroadcastChannel !== 'undefined') {
      const ch = new BroadcastChannel(CHANNEL_NAME);
      ch.postMessage({ type: 'DELIVERY_UPDATED', orderId, timestamp: Date.now() });
      ch.close();
    }
  } catch {
    // Ignore BroadcastChannel errors in restricted contexts
  }
}

export function getDeliveries() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function getDeliveryByOrderId(orderId) {
  if (!orderId) return null;
  const all = getDeliveries();
  return all[orderId] || null;
}

export function getLatestDelivery() {
  const all = Object.values(getDeliveries());
  if (all.length === 0) return null;
  return all.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())[0];
}

export function upsertDelivery(delivery) {
  const all = getDeliveries();
  const next = {
    ...delivery,
    updatedAt: new Date().toISOString()
  };
  all[delivery.orderId] = next;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  broadcastUpdate(delivery.orderId);
  return next;
}

export function updateRiderLocation(orderId, coords, status = null) {
  const existing = getDeliveryByOrderId(orderId);
  if (!existing) return null;

  const trail = Array.isArray(existing.trail) ? existing.trail : [];
  const last = trail[trail.length - 1];
  const movedEnough =
    !last ||
    Math.abs(last.lat - coords.lat) > 0.00003 ||
    Math.abs(last.lng - coords.lng) > 0.00003;

  const updated = {
    ...existing,
    riderCoords: { lat: coords.lat, lng: coords.lng },
    status: status || existing.status,
    trail: movedEnough ? [...trail.slice(-80), { lat: coords.lat, lng: coords.lng, ts: Date.now() }] : trail,
    updatedAt: new Date().toISOString()
  };

  return upsertDelivery(updated);
}

export function createDemoDelivery() {
  const demoId = 'ORD-DEMO-01';
  const existing = getDeliveryByOrderId(demoId);
  if (existing) return existing;

  return upsertDelivery({
    orderId: demoId,
    queueNumber: '08',
    customerName: 'Buyer Demo',
    destinationAddress: 'Upper Jasaan, Misamis Oriental',
    riderName: 'Kuya Marco (Café BOOM Rider)',
    riderPhone: '+63 917 800 2666',
    originCoords: { lat: STORE_COORDS.lat, lng: STORE_COORDS.lng },
    riderCoords: { lat: STORE_COORDS.lat + 0.0022, lng: STORE_COORDS.lng + 0.0031 },
    destinationCoords: { lat: STORE_COORDS.lat + 0.0115, lng: STORE_COORDS.lng + 0.0148 },
    status: 'on_the_way',
    items: [
      { name: 'Dark Mocha', quantity: 1, total: 130, sugarLevel: '75%', iceLevel: 'Regular' },
      { name: 'Seasalt Spanish Oat', quantity: 1, total: 145, sugarLevel: '100%', iceLevel: 'Less Ice' }
    ],
    total: 275,
    trail: [
      { lat: STORE_COORDS.lat, lng: STORE_COORDS.lng, ts: Date.now() - 180000 },
      { lat: STORE_COORDS.lat + 0.0011, lng: STORE_COORDS.lng + 0.0015, ts: Date.now() - 90000 },
      { lat: STORE_COORDS.lat + 0.0022, lng: STORE_COORDS.lng + 0.0031, ts: Date.now() }
    ]
  });
}

export function subscribeToDeliveryUpdates(onUpdate) {
  const handleStorage = (e) => {
    if (e.key === STORAGE_KEY) onUpdate();
  };
  window.addEventListener('storage', handleStorage);

  let channel = null;
  if (typeof BroadcastChannel !== 'undefined') {
    channel = new BroadcastChannel(CHANNEL_NAME);
    channel.onmessage = () => onUpdate();
  }

  return () => {
    window.removeEventListener('storage', handleStorage);
    if (channel) channel.close();
  };
}
