import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  Coffee,
  Navigation,
  Clock,
  MapPin,
  Phone,
  Bike,
  CheckCircle2,
  ExternalLink,
  Search,
  Play,
  Square,
  ArrowLeft,
  RefreshCw,
  PackageCheck
} from 'lucide-react';
import { STORE_INFO } from '../data/menu';
import {
  fetchOsrmRoute,
  haversineDistanceKm,
  computeFallbackEtaMins,
  getGoogleMapsDirectionsUrl
} from '../utils/geo';
import {
  DELIVERY_STATUSES,
  getDeliveries,
  getDeliveryByOrderId,
  getLatestDelivery,
  fetchDeliveryFromCloud,
  createDemoDelivery,
  updateRiderLocation,
  subscribeToDeliveryUpdates
} from '../utils/deliveryStore';
import DeliveryMap from './DeliveryMap';

export default function BuyerTrackingPage({ initialOrderId = null, onBackToPos = null }) {
  const [orderInput, setOrderInput] = useState(initialOrderId || '');
  const [delivery, setDelivery] = useState(() => {
    if (initialOrderId) return getDeliveryByOrderId(initialOrderId);
    return getLatestDelivery();
  });
  const [routeInfo, setRouteInfo] = useState(null);
  const [isSimulating, setIsSimulating] = useState(false);
  const simTimerRef = useRef(null);
  const simIndexRef = useRef(0);

  const loadDelivery = useCallback(
    async (targetId = null) => {
      const id = targetId || delivery?.orderId || initialOrderId;
      if (id) {
        const cloud = await fetchDeliveryFromCloud(id);
        if (cloud.found && cloud.delivery) {
          setDelivery(cloud.delivery);
          return;
        }
        const found = getDeliveryByOrderId(id);
        if (found) {
          setDelivery(found);
          return;
        }
      }
      setDelivery(getLatestDelivery());
    },
    [delivery?.orderId, initialOrderId]
  );

  // Subscribe to real-time updates (BroadcastChannel + visibility-aware 4s cloud polling)
  useEffect(() => {
    loadDelivery();
    const unsub = subscribeToDeliveryUpdates(() => loadDelivery());
    const poll = setInterval(() => {
      if (!document.hidden) loadDelivery();
    }, 4000);
    const onVis = () => {
      if (!document.hidden) loadDelivery();
    };
    document.addEventListener('visibilitychange', onVis);
    return () => {
      unsub();
      clearInterval(poll);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [loadDelivery]);

  // Fetch OSRM road route whenever rider or destination changes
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

  // Stop simulation on unmount
  useEffect(() => {
    return () => {
      if (simTimerRef.current) clearInterval(simTimerRef.current);
    };
  }, []);

  const handleLookup = (e) => {
    e.preventDefault();
    const trimmed = orderInput.trim();
    if (!trimmed) return;
    const found = getDeliveryByOrderId(trimmed);
    if (found) {
      setDelivery(found);
      window.history.replaceState(null, '', `/track/${encodeURIComponent(trimmed)}`);
    } else {
      setDelivery(null);
    }
  };

  const handleStartDemo = () => {
    const demo = createDemoDelivery();
    setDelivery(demo);
    setOrderInput(demo.orderId);
    window.history.replaceState(null, '', `/track/${encodeURIComponent(demo.orderId)}`);
  };

  const toggleSimulation = () => {
    if (isSimulating) {
      clearInterval(simTimerRef.current);
      simTimerRef.current = null;
      setIsSimulating(false);
      return;
    }
    if (!delivery) return;

    const coords = routeInfo?.coordinates?.length
      ? routeInfo.coordinates
      : [
          [delivery.riderCoords.lat, delivery.riderCoords.lng],
          [delivery.destinationCoords.lat, delivery.destinationCoords.lng]
        ];

    simIndexRef.current = 0;
    setIsSimulating(true);

    simTimerRef.current = setInterval(() => {
      simIndexRef.current += 1;
      if (simIndexRef.current >= coords.length) {
        const dest = delivery.destinationCoords;
        const updated = updateRiderLocation(delivery.orderId, dest, 'delivered');
        if (updated) setDelivery(updated);
        clearInterval(simTimerRef.current);
        simTimerRef.current = null;
        setIsSimulating(false);
        return;
      }

      const [lat, lng] = coords[simIndexRef.current];
      const progress = simIndexRef.current / (coords.length - 1);
      const nextStatus = progress > 0.8 ? 'arriving' : 'on_the_way';
      const updated = updateRiderLocation(delivery.orderId, { lat, lng }, nextStatus);
      if (updated) setDelivery(updated);
    }, 1400);
  };

  const currentStatusIndex = delivery
    ? Math.max(0, DELIVERY_STATUSES.findIndex((s) => s.id === delivery.status))
    : 0;

  const remainingKm =
    routeInfo?.distanceKm ??
    (delivery
      ? Number(haversineDistanceKm(delivery.riderCoords, delivery.destinationCoords).toFixed(2))
      : 0);

  const etaMins =
    delivery?.status === 'delivered'
      ? 0
      : routeInfo?.durationMins ?? computeFallbackEtaMins(remainingKm);

  const allDeliveries = Object.values(getDeliveries());

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2F1C15] flex flex-col">
      {/* Customer-Facing Header */}
      <header className="bg-[#261711] text-[#FAF3EB] border-b border-[#3D281F] shadow-md sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#8D5B4C] to-[#4A2E24] p-0.5 flex items-center justify-center">
              <div className="w-full h-full rounded-[10px] bg-[#2E1A12] flex items-center justify-center border border-[#A67C52]/40">
                <Coffee className="w-5 h-5 text-[#E4B07B]" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-serif font-extrabold text-lg leading-none">{STORE_INFO.name}</h1>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold uppercase tracking-wider flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Live Delivery
                </span>
              </div>
              <p className="text-[11px] text-[#C4A999] mt-0.5">{STORE_INFO.location}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {onBackToPos && (
              <button
                type="button"
                onClick={onBackToPos}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#3E2419] hover:bg-[#4E3125] text-[#E4B07B] text-xs font-bold border border-[#694332] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to POS</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-5 space-y-5">
        {/* Order Lookup Bar */}
        <form
          onSubmit={handleLookup}
          className="bg-white rounded-2xl p-3 border border-[#E6DACB] shadow-xs flex flex-wrap items-center gap-2"
        >
          <div className="relative flex-1 min-w-[200px]">
            <Search className="w-4 h-4 text-[#9E8779] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={orderInput}
              onChange={(e) => setOrderInput(e.target.value)}
              placeholder="Enter Order ID (e.g. ORD-DEMO-01)"
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#DFD2C3] text-xs font-semibold text-[#2F1C15] focus:outline-none focus:ring-2 focus:ring-[#8D5B4C]/40"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-[#3E2419] hover:bg-[#2C1912] text-white text-xs font-bold transition-colors"
          >
            Track Order
          </button>
          <button
            type="button"
            onClick={handleStartDemo}
            className="px-3 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold border border-amber-300 transition-colors"
          >
            Load Demo Delivery
          </button>
        </form>

        {!delivery ? (
          <div className="bg-white rounded-3xl p-8 border border-[#E6DACB] text-center shadow-sm space-y-4">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-[#FAF7F2] border border-[#DFD2C3] flex items-center justify-center text-[#8D5B4C]">
              <Navigation className="w-7 h-7" />
            </div>
            <div>
              <h2 className="font-serif font-extrabold text-xl text-[#2F1C15]">
                No Active Delivery Found
              </h2>
              <p className="text-xs text-[#7A6253] max-w-md mx-auto mt-1">
                Enter your Café BOOM Order ID above, or dispatch a delivery from the POS receipt.
                You can also preview the live GPS & OSRM road tracker with a demo delivery.
              </p>
            </div>
            <button
              type="button"
              onClick={handleStartDemo}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#8D5B4C] to-[#A67C52] text-white text-xs font-bold shadow-md hover:opacity-95"
            >
              <Play className="w-4 h-4" />
              <span>Launch Live Demo Delivery</span>
            </button>

            {allDeliveries.length > 0 && (
              <div className="pt-4 border-t border-[#EFE6DC] max-w-md mx-auto">
                <p className="text-[11px] font-bold text-[#7A6253] uppercase mb-2">
                  Recent Dispatched Orders
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {allDeliveries.map((d) => (
                    <button
                      key={d.orderId}
                      type="button"
                      onClick={() => {
                        setDelivery(d);
                        setOrderInput(d.orderId);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[#FAF7F2] hover:bg-[#EFE6DC] border border-[#DFD2C3] text-xs font-bold text-[#3E2419]"
                    >
                      #{d.queueNumber || '01'} • {d.orderId}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <>
            {/* Live ETA & Status Banner */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2 bg-gradient-to-br from-[#261711] to-[#3E2419] text-[#FAF3EB] rounded-3xl p-5 shadow-lg border border-[#5C3B30] flex flex-col justify-between">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#E4B07B]">
                      Order #{delivery.queueNumber || '01'} • {delivery.orderId}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-serif font-extrabold mt-1">
                      {DELIVERY_STATUSES[currentStatusIndex]?.label || 'On the Way'}
                    </h2>
                    <p className="text-xs text-[#D0B8A8] mt-0.5">
                      {DELIVERY_STATUSES[currentStatusIndex]?.desc}
                    </p>
                  </div>
                  <div className="text-right shrink-0 bg-[#1A0E0A]/70 px-3.5 py-2 rounded-2xl border border-[#8D5B4C]/40">
                    <div className="flex items-center justify-end gap-1 text-[#E4B07B] text-[10px] font-bold uppercase">
                      <Clock className="w-3 h-3" />
                      <span>Est. Arrival</span>
                    </div>
                    <div className="text-2xl font-black text-white leading-tight">
                      {delivery.status === 'delivered' ? 'Arrived' : `${etaMins} min`}
                    </div>
                    <div className="text-[11px] text-[#C4A999] font-semibold">
                      {remainingKm} km away
                    </div>
                  </div>
                </div>

                {/* Progress Stepper */}
                <div className="mt-5 pt-4 border-t border-white/10">
                  <div className="grid grid-cols-5 gap-1.5">
                    {DELIVERY_STATUSES.map((step, idx) => {
                      const done = idx <= currentStatusIndex;
                      const active = idx === currentStatusIndex;
                      return (
                        <div key={step.id} className="flex flex-col items-center text-center">
                          <div
                            className={`w-full h-1.5 rounded-full mb-1.5 transition-all ${
                              done ? 'bg-emerald-400' : 'bg-white/15'
                            } ${active ? 'animate-pulse' : ''}`}
                          />
                          <span
                            className={`text-[10px] font-bold leading-tight ${
                              done ? 'text-white' : 'text-white/40'
                            }`}
                          >
                            {step.short}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Rider & Controls Card */}
              <div className="bg-white rounded-3xl p-5 border border-[#E6DACB] shadow-sm flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#8D5B4C]">
                      Assigned Rider
                    </span>
                    <span className="text-[10px] text-[#9E8779] flex items-center gap-1">
                      <RefreshCw className="w-3 h-3" />
                      {new Date(delivery.updatedAt).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                        second: '2-digit'
                      })}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 mt-2.5">
                    <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                      <Bike className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-bold text-sm text-[#2F1C15]">
                        {delivery.riderName || 'Café BOOM Rider'}
                      </p>
                      <p className="text-xs text-[#7A6253] flex items-center gap-1">
                        <Phone className="w-3 h-3" />
                        <span>{delivery.riderPhone || STORE_INFO.contact}</span>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-t border-[#EFE6DC]">
                  <a
                    href={getGoogleMapsDirectionsUrl(delivery.riderCoords, delivery.destinationCoords)}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-2 px-3 rounded-xl bg-[#FAF7F2] hover:bg-[#EFE6DC] border border-[#DFD2C3] text-xs font-bold text-[#3E2419] flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open Route in Google Maps</span>
                  </a>

                  {delivery.status !== 'delivered' && (
                    <button
                      type="button"
                      onClick={toggleSimulation}
                      className={`w-full py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors ${
                        isSimulating
                          ? 'bg-rose-600 hover:bg-rose-700 text-white'
                          : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                      }`}
                    >
                      {isSimulating ? (
                        <>
                          <Square className="w-3.5 h-3.5" />
                          <span>Stop Route Simulation</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5" />
                          <span>Simulate Live Rider Move</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Interactive OpenStreetMap + OSRM Route Map */}
            <div className="bg-white rounded-3xl p-3 sm:p-4 border border-[#E6DACB] shadow-sm space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-rose-600" />
                  <span className="text-xs font-extrabold text-[#2F1C15]">
                    Drop-off: {delivery.destinationAddress || 'Customer Location'}
                  </span>
                </div>
                <span className="text-[11px] font-semibold text-[#7A6253]">
                  {routeInfo?.streetSummary || 'Calculating road route...'} ({routeInfo?.source === 'osrm' ? 'OSRM Road' : 'Geodesic'})
                </span>
              </div>

              <DeliveryMap
                originCoords={delivery.originCoords}
                riderCoords={delivery.riderCoords}
                destinationCoords={delivery.destinationCoords}
                routeCoordinates={routeInfo?.coordinates || []}
                trail={delivery.trail || []}
              />
            </div>

            {/* Order Items Summary */}
            <div className="bg-white rounded-3xl p-5 border border-[#E6DACB] shadow-sm">
              <div className="flex items-center justify-between pb-3 border-b border-[#EFE6DC]">
                <div className="flex items-center gap-2">
                  <PackageCheck className="w-4 h-4 text-[#8D5B4C]" />
                  <h3 className="font-bold text-sm text-[#2F1C15]">
                    Order Summary {delivery.customerName ? `• ${delivery.customerName}` : ''}
                  </h3>
                </div>
                <span className="font-extrabold text-sm text-[#3E2419]">
                  {STORE_INFO.currency}
                  {delivery.total || 0}
                </span>
              </div>

              <div className="divide-y divide-[#F5EFE8] mt-2">
                {(delivery.items || []).map((item, idx) => (
                  <div key={idx} className="py-2 flex items-center justify-between text-xs">
                    <div>
                      <span className="font-bold text-[#2F1C15]">
                        {item.quantity}x {item.name}
                      </span>
                      {(item.sugarLevel || item.iceLevel) && (
                        <span className="text-[11px] text-[#7A6253] ml-2">
                          ({[item.sugarLevel, item.iceLevel].filter(Boolean).join(', ')})
                        </span>
                      )}
                    </div>
                    <span className="font-bold text-[#3E2419]">
                      {STORE_INFO.currency}
                      {item.total}
                    </span>
                  </div>
                ))}
              </div>

              {delivery.status === 'delivered' && (
                <div className="mt-3 p-3 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-2 text-emerald-800 text-xs font-bold">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Delivered! Thank you for ordering from Café BOOM! 🤎</span>
                </div>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
