import React, { useState, useEffect, useRef } from 'react';
import { X, Bike, MapPin, Copy, Check, ExternalLink, Navigation, Radio } from 'lucide-react';
import { STORE_COORDS } from '../utils/geo';
import {
  DELIVERY_STATUSES,
  getDeliveryByOrderId,
  upsertDelivery,
  syncDeliveryToCloud,
  pushRiderLocationToCloud
} from '../utils/deliveryStore';
import DeliveryMap from './DeliveryMap';

export default function RiderDispatchModal({ order, onClose, onOpenBuyerPage }) {
  const existing = order ? getDeliveryByOrderId(order.id) : null;

  const [destinationAddress, setDestinationAddress] = useState(
    existing?.destinationAddress || 'Jasaan, Misamis Oriental'
  );
  const [riderName, setRiderName] = useState(existing?.riderName || 'Café BOOM Rider');
  const [status, setStatus] = useState(existing?.status || 'on_the_way');
  const [destCoords, setDestCoords] = useState(
    existing?.destinationCoords || {
      lat: STORE_COORDS.lat + 0.0085,
      lng: STORE_COORDS.lng + 0.011
    }
  );
  const [riderCoords, setRiderCoords] = useState(
    existing?.riderCoords || { lat: STORE_COORDS.lat, lng: STORE_COORDS.lng }
  );
  const [isGpsLive, setIsGpsLive] = useState(false);
  const [gpsError, setGpsError] = useState('');
  const [copied, setCopied] = useState(false);
  const [copiedRider, setCopiedRider] = useState(false);
  const watchIdRef = useRef(null);

  useEffect(() => {
    return () => {
      if (watchIdRef.current !== null && navigator.geolocation) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }
    };
  }, []);

  if (!order) return null;

  const saveDispatch = (nextCoords = riderCoords, nextStatus = status, nextDest = destCoords) => {
    const payload = {
      orderId: order.id,
      queueNumber: order.queueNumber || '01',
      customerName: order.customerName || 'Walk-in / Delivery Buyer',
      destinationAddress,
      riderName,
      riderPhone: '+63 917 800 2666',
      originCoords: { lat: STORE_COORDS.lat, lng: STORE_COORDS.lng },
      riderCoords: nextCoords,
      destinationCoords: nextDest,
      status: nextStatus,
      items: order.items || [],
      total: order.total || 0,
      trail: existing?.trail || [{ lat: STORE_COORDS.lat, lng: STORE_COORDS.lng, ts: Date.now() }]
    };
    upsertDelivery(payload);
    syncDeliveryToCloud(payload);
  };

  const handleToggleGps = () => {
    if (isGpsLive) {
      if (watchIdRef.current !== null && navigator.geolocation) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }
      watchIdRef.current = null;
      setIsGpsLive(false);
      return;
    }

    if (!navigator.geolocation) {
      setGpsError('Geolocation is not supported on this browser.');
      return;
    }

    setGpsError('');
    saveDispatch();
    setIsGpsLive(true);

    watchIdRef.current = navigator.geolocation.watchPosition(
      (pos) => {
        const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setRiderCoords(coords);
        pushRiderLocationToCloud(order.id, coords, status);
      },
      (err) => {
        setGpsError(err.message || 'Unable to read GPS location.');
        setIsGpsLive(false);
      },
      { enableHighAccuracy: true, maximumAge: 5000, timeout: 10000 }
    );
  };

  const trackingUrl = `${window.location.origin}/track/${encodeURIComponent(order.id)}`;
  const riderUrl = `${window.location.origin}/rider/${encodeURIComponent(order.id)}`;

  const handleCopyLink = () => {
    saveDispatch();
    navigator.clipboard?.writeText(trackingUrl).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyRiderLink = () => {
    saveDispatch();
    navigator.clipboard?.writeText(riderUrl).catch(() => {});
    setCopiedRider(true);
    setTimeout(() => setCopiedRider(false), 2000);
  };

  const handleOpenBuyerView = () => {
    saveDispatch();
    onOpenBuyerPage(order.id);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#FAF7F2] rounded-3xl shadow-2xl border border-[#DFD2C3] overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-3.5 bg-[#261711] text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bike className="w-4 h-4 text-[#E4B07B]" />
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#E4B07B]">
              Delivery Dispatch • Order #{order.queueNumber || '01'}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-[#E4B07B] flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-[#63483A] mb-1">
                Buyer Drop-off Address
              </label>
              <input
                type="text"
                value={destinationAddress}
                onChange={(e) => setDestinationAddress(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white border border-[#DFD2C3] text-xs font-semibold text-[#2F1C15]"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-[#63483A] mb-1">
                Assigned Rider Name
              </label>
              <input
                type="text"
                value={riderName}
                onChange={(e) => setRiderName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white border border-[#DFD2C3] text-xs font-semibold text-[#2F1C15]"
              />
            </div>
          </div>

          {/* Status Selector */}
          <div>
            <label className="block text-[11px] font-bold text-[#63483A] mb-1.5">
              Delivery Status (Updates Buyer Page Live)
            </label>
            <div className="flex flex-wrap gap-1.5">
              {DELIVERY_STATUSES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setStatus(s.id);
                    saveDispatch(riderCoords, s.id, destCoords);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                    status === s.id
                      ? 'bg-[#3E2419] text-white border-[#3E2419]'
                      : 'bg-white text-[#63483A] border-[#DFD2C3] hover:bg-[#EFE6DC]'
                  }`}
                >
                  {s.short}
                </button>
              ))}
            </div>
          </div>

          {/* Map to pick Buyer Drop-off */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-bold text-[#63483A] flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-rose-600" />
                Tap anywhere on the map to set Buyer Drop-off pin
              </span>
              <button
                type="button"
                onClick={handleToggleGps}
                className={`px-3 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1.5 ${
                  isGpsLive
                    ? 'bg-emerald-600 text-white animate-pulse'
                    : 'bg-white border border-[#DFD2C3] text-[#3E2419] hover:bg-[#EFE6DC]'
                }`}
              >
                <Radio className="w-3.5 h-3.5" />
                <span>{isGpsLive ? 'Broadcasting Device GPS' : 'Use My Live GPS'}</span>
              </button>
            </div>
            {gpsError && <p className="text-[11px] text-rose-600 font-semibold mb-1">{gpsError}</p>}

            <DeliveryMap
              originCoords={STORE_COORDS}
              riderCoords={riderCoords}
              destinationCoords={destCoords}
              onMapClick={(coords) => {
                setDestCoords(coords);
                saveDispatch(riderCoords, status, coords);
              }}
              heightClass="h-[240px]"
            />
          </div>

          {/* Rider GPS Broadcaster Link (Send to Rider's Phone) */}
          <div className="bg-emerald-50/70 rounded-2xl p-3 border border-emerald-200 flex flex-wrap items-center justify-between gap-2">
            <div className="min-w-0 flex-1">
              <span className="text-[10px] font-extrabold uppercase text-emerald-800 block">
                Rider Phone GPS Link (Send to Rider)
              </span>
              <span className="text-xs font-mono text-emerald-950 truncate block">{riderUrl}</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyRiderLink}
                className="px-3 py-2 rounded-xl bg-white hover:bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs font-bold flex items-center gap-1.5"
              >
                {copiedRider ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedRider ? 'Copied!' : 'Copy Rider Link'}</span>
              </button>
              <a
                href={riderUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => saveDispatch()}
                className="px-3 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center gap-1.5"
              >
                <Bike className="w-3.5 h-3.5" />
                <span>Open</span>
              </a>
            </div>
          </div>

          {/* Buyer Tracking Link */}
          <div className="bg-white rounded-2xl p-3 border border-[#DFD2C3] flex flex-wrap items-center justify-between gap-2">
            <div className="min-w-0 flex-1">
              <span className="text-[10px] font-extrabold uppercase text-[#8D5B4C] block">
                Buyer Live Tracking Page URL
              </span>
              <span className="text-xs font-mono text-[#2F1C15] truncate block">{trackingUrl}</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyLink}
                className="px-3 py-2 rounded-xl bg-[#EFE6DC] hover:bg-[#E2D5C7] text-[#3E2419] text-xs font-bold flex items-center gap-1.5"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied!' : 'Copy Link'}</span>
              </button>
              <button
                type="button"
                onClick={handleOpenBuyerView}
                className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Open Buyer Page</span>
                <ExternalLink className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
