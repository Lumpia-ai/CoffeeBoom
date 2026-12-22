import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Bike,
  Radio,
  MapPin,
  ExternalLink,
  Search,
  CheckCircle2,
  Wifi,
  WifiOff,
  ArrowLeft,
  Compass,
  AlertTriangle
} from 'lucide-react';
import { STORE_INFO } from '../data/menu';
import {
  STORE_COORDS,
  haversineDistanceKm,
  fetchOsrmRoute,
  getGoogleMapsDirectionsUrl
} from '../utils/geo';
import {
  DELIVERY_STATUSES,
  getDeliveryByOrderId,
  getLatestDelivery,
  fetchDeliveryFromCloud,
  pushRiderLocationToCloud,
  syncDeliveryToCloud,
  flushGpsOutbox,
  getOutboxCount
} from '../utils/deliveryStore';
import DeliveryMap from './DeliveryMap';

export default function RiderPage({ initialOrderId = null, onBackToPos = null }) {
  const [orderInput, setOrderInput] = useState(initialOrderId || '');
  const [delivery, setDelivery] = useState(() =>
    initialOrderId ? getDeliveryByOrderId(initialOrderId) : getLatestDelivery()
  );
  const [isTracking, setIsTracking] = useState(false);
  const [gpsError, setGpsError] = useState('');
  const [accuracyMeters, setAccuracyMeters] = useState(null);
  const [cloudStatus, setCloudStatus] = useState('checking'); // 'live' | 'local' | 'queued' | 'checking'
  const [queuedCount, setQueuedCount] = useState(0);
  const [routeInfo, setRouteInfo] = useState(null);
  const [lastSentAt, setLastSentAt] = useState(null);

  const watchIdRef = useRef(null);
  const wakeLockRef = useRef(null);
  const lastPushRef = useRef({ ts: 0, coords: null });

  // Load delivery from cloud on mount or orderId change
  const loadOrder = useCallback(async (id) => {
    if (!id) return;
    const cloud = await fetchDeliveryFromCloud(id);
    if (cloud.cloudConfigured === false) {
      setCloudStatus('local');
    } else if (cloud.found && cloud.delivery) {
      setDelivery(cloud.delivery);
      setCloudStatus('live');
      return;
    } else {
      setCloudStatus('live');
    }
    const local = getDeliveryByOrderId(id);
    if (local) setDelivery(local);
  }, []);

  useEffect(() => {
    const targetId = initialOrderId || delivery?.orderId;
    if (targetId) loadOrder(targetId);
  }, [initialOrderId, loadOrder]);

  // Flush offline GPS outbox when connection returns
  useEffect(() => {
    const handleOnline = async () => {
      const res = await flushGpsOutbox();
      setQueuedCount(res.remaining || 0);
      if (res.cloudConfigured === false) setCloudStatus('local');
      else if (res.remaining === 0) setCloudStatus('live');
    };
    window.addEventListener('online', handleOnline);
    return () => window.removeEventListener('online', handleOnline);
  }, []);

  // Fetch OSRM route for rider preview
  useEffect(() => {
    if (!delivery?.riderCoords || !delivery?.destinationCoords) return;
    let cancelled = false;
    fetchOsrmRoute(delivery.riderCoords, delivery.destinationCoords).then((res) => {
      if (!cancelled) setRouteInfo(res);
    });
    return () => {
      cancelled = true;
    };
  }, [
    delivery?.riderCoords?.lat,
    delivery?.riderCoords?.lng,
    delivery?.destinationCoords?.lat,
    delivery?.destinationCoords?.lng
  ]);

  const stopTracking = useCallback(() => {
    if (watchIdRef.current !== null && navigator.geolocation) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }
    if (wakeLockRef.current) {
      wakeLockRef.current.release().catch(() => {});
      wakeLockRef.current = null;
    }
    setIsTracking(false);
  }, []);

  useEffect(() => {
    return () => stopTracking();
  }, [stopTracking]);

  const startTracking = async () => {
    if (!delivery) return;
    if (!navigator.geolocation) {
      setGpsError('Geolocation is not supported on this device/browser.');
      return;
    }

    setGpsError('');
    setIsTracking(true);

    // Request screen wake lock so rider's phone stays awake
    try {
      if ('wakeLock' in navigator) {
        wakeLockRef.current = await navigator.wakeLock.request('screen');
      }
    } catch {
      // Ignore wakeLock errors on unsupported browsers
    }

    watchIdRef.current = navigator.geolocation.watchPosition(
      async (pos) => {
        const nextCoords = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude
        };
        setAccuracyMeters(Math.round(pos.coords.accuracy || 0));

        const now = Date.now();
        const prev = lastPushRef.current;
        const distMeters = prev.coords
          ? haversineDistanceKm(prev.coords, nextCoords) * 1000
          : Infinity;
        const elapsedMs = now - prev.ts;

        // Throttle updates: >= 10m moved OR >= 5s elapsed
        if (distMeters >= 10 || elapsedMs >= 5000) {
          lastPushRef.current = { ts: now, coords: nextCoords };
          const res = await pushRiderLocationToCloud(delivery.orderId, nextCoords);
          const updatedLocal = getDeliveryByOrderId(delivery.orderId);
          if (updatedLocal) setDelivery(updatedLocal);
          setLastSentAt(new Date());

          if (res.cloudConfigured === false) {
            setCloudStatus('local');
          } else if (res.queued) {
            setCloudStatus('queued');
            setQueuedCount(getOutboxCount(delivery.orderId));
          } else if (res.ok) {
            setCloudStatus('live');
            setQueuedCount(0);
          }
        }
      },
      (err) => {
        setGpsError(err.message || 'Unable to read GPS signal. Please enable Location permission.');
        stopTracking();
      },
      {
        enableHighAccuracy: true,
        maximumAge: 3000,
        timeout: 15000
      }
    );
  };

  const handleStatusChange = async (newStatus) => {
    if (!delivery) return;
    const next = {
      ...delivery,
      status: newStatus,
      updatedAt: new Date().toISOString()
    };
    setDelivery(next);
    const res = await syncDeliveryToCloud(next);
    if (res.cloudConfigured === false) setCloudStatus('local');
    else if (res.ok) setCloudStatus('live');
    if (newStatus === 'delivered') stopTracking();
  };

  const handleLookup = async (e) => {
    e.preventDefault();
    const id = orderInput.trim();
    if (!id) return;
    window.history.replaceState(null, '', `/rider/${encodeURIComponent(id)}`);
    await loadOrder(id);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2F1C15] flex flex-col">
      {/* Rider Header */}
      <header className="bg-[#261711] text-[#FAF3EB] border-b border-[#3D281F] sticky top-0 z-40 shadow-md">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-sm">
              <Bike className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-serif font-extrabold text-base leading-none">
                  {STORE_INFO.name} Rider
                </h1>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase flex items-center gap-1 ${
                    cloudStatus === 'live'
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                      : cloudStatus === 'queued'
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                      : 'bg-stone-500/20 text-stone-300 border border-stone-500/40'
                  }`}
                >
                  {cloudStatus === 'queued' ? (
                    <WifiOff className="w-3 h-3" />
                  ) : (
                    <Wifi className="w-3 h-3" />
                  )}
                  {cloudStatus === 'live'
                    ? 'Cloud Live'
                    : cloudStatus === 'queued'
                    ? `Queued (${queuedCount})`
                    : 'Local Mode'}
                </span>
              </div>
              <p className="text-[11px] text-[#C4A999] mt-0.5">Live GPS Broadcaster</p>
            </div>
          </div>

          {onBackToPos && (
            <button
              type="button"
              onClick={onBackToPos}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#3E2419] text-[#E4B07B] text-xs font-bold border border-[#694332]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>POS</span>
            </button>
          )}
        </div>
      </header>

      <main className="flex-1 max-w-2xl w-full mx-auto px-4 py-4 space-y-4">
        {/* Order Lookup */}
        <form
          onSubmit={handleLookup}
          className="bg-white rounded-2xl p-2.5 border border-[#E6DACB] flex items-center gap-2"
        >
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#9E8779] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={orderInput}
              onChange={(e) => setOrderInput(e.target.value)}
              placeholder="Enter Order ID (e.g. ORD-...)"
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#DFD2C3] text-xs font-semibold"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-[#3E2419] text-white text-xs font-bold"
          >
            Load
          </button>
        </form>

        {cloudStatus === 'local' && (
          <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <strong>Local Mode:</strong> Upstash Redis env vars are not set on Vercel yet. GPS
              updates work on this device, and cross-phone sync activates automatically once
              Upstash Redis is connected in Vercel Storage.
            </div>
          </div>
        )}

        {!delivery ? (
          <div className="bg-white rounded-3xl p-8 border border-[#E6DACB] text-center space-y-2">
            <Compass className="w-10 h-10 mx-auto text-[#8D5B4C]" />
            <h2 className="font-serif font-extrabold text-lg">No Delivery Loaded</h2>
            <p className="text-xs text-[#7A6253]">
              Open the Rider Link from the POS Receipt or enter the Order ID above.
            </p>
          </div>
        ) : (
          <>
            {/* Main GPS Broadcast Button */}
            <div className="bg-white rounded-3xl p-4 border border-[#E6DACB] shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-extrabold uppercase text-[#8D5B4C]">
                    Order #{delivery.queueNumber || '01'} • {delivery.orderId}
                  </span>
                  <h2 className="font-bold text-base text-[#2F1C15]">
                    {delivery.customerName || 'Delivery Buyer'}
                  </h2>
                  <p className="text-xs text-[#7A6253] flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                    <span>{delivery.destinationAddress}</span>
                  </p>
                </div>
                {routeInfo && (
                  <div className="text-right bg-[#FAF7F2] px-3 py-1.5 rounded-xl border border-[#DFD2C3]">
                    <div className="text-base font-black text-[#2F1C15]">
                      {routeInfo.durationMins} min
                    </div>
                    <div className="text-[10px] font-semibold text-[#7A6253]">
                      {routeInfo.distanceKm} km left
                    </div>
                  </div>
                )}
              </div>

              {gpsError && (
                <p className="text-xs text-rose-600 font-semibold bg-rose-50 p-2 rounded-xl border border-rose-200">
                  {gpsError}
                </p>
              )}

              <button
                type="button"
                onClick={isTracking ? stopTracking : startTracking}
                className={`w-full py-3.5 px-4 rounded-2xl font-extrabold text-sm flex items-center justify-center gap-2 shadow-md transition-all active:scale-98 ${
                  isTracking
                    ? 'bg-rose-600 hover:bg-rose-700 text-white'
                    : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                }`}
              >
                <Radio className={`w-5 h-5 ${isTracking ? 'animate-pulse' : ''}`} />
                <span>
                  {isTracking ? 'Pause Live GPS Broadcast' : 'Start Live GPS Broadcast'}
                </span>
              </button>

              <div className="flex items-center justify-between text-[11px] text-[#7A6253] px-1">
                <span>
                  {accuracyMeters !== null ? `GPS Accuracy: ±${accuracyMeters}m` : 'GPS standby'}
                </span>
                <span>
                  {lastSentAt
                    ? `Sent ${lastSentAt.toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                        second: '2-digit'
                      })}`
                    : 'Not yet sent'}
                </span>
              </div>
            </div>

            {/* One-Tap Status Buttons */}
            <div className="bg-white rounded-3xl p-4 border border-[#E6DACB] shadow-sm space-y-2.5">
              <span className="text-[11px] font-extrabold uppercase text-[#8D5B4C] block">
                Update Delivery Status
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {DELIVERY_STATUSES.filter((s) => s.id !== 'preparing').map((s) => {
                  const active = delivery.status === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => handleStatusChange(s.id)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all flex items-center justify-center gap-1 ${
                        active
                          ? 'bg-[#3E2419] text-white border-[#3E2419] shadow-sm'
                          : 'bg-[#FAF7F2] text-[#3E2419] border-[#DFD2C3] hover:bg-[#EFE6DC]'
                      }`}
                    >
                      {s.id === 'delivered' && <CheckCircle2 className="w-3.5 h-3.5" />}
                      <span>{s.short}</span>
                    </button>
                  );
                })}
              </div>

              <a
                href={getGoogleMapsDirectionsUrl(
                  delivery.riderCoords || STORE_COORDS,
                  delivery.destinationCoords
                )}
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 px-4 rounded-xl bg-[#EFE6DC] hover:bg-[#E2D5C7] text-[#3E2419] text-xs font-bold flex items-center justify-center gap-1.5 mt-1"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Navigate in Google Maps</span>
              </a>
            </div>

            {/* Live Map Preview */}
            <div className="bg-white rounded-3xl p-3 border border-[#E6DACB] shadow-sm">
              <DeliveryMap
                originCoords={delivery.originCoords || STORE_COORDS}
                riderCoords={delivery.riderCoords}
                destinationCoords={delivery.destinationCoords}
                routeCoordinates={routeInfo?.coordinates || []}
                trail={delivery.trail || []}
                heightClass="h-[280px]"
              />
            </div>
          </>
        )}
      </main>
    </div>
  );
}
