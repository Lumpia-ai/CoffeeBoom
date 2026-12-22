import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Plus, Minus, Crosshair, Maximize2, Bike, Store, MapPin } from 'lucide-react';
import { latLngToPixel, pixelToLatLng } from '../utils/geo';

export default function DeliveryMap({
  originCoords,
  riderCoords,
  destinationCoords,
  routeCoordinates = [],
  trail = [],
  onMapClick = null,
  heightClass = 'h-[360px] sm:h-[420px]'
}) {
  const containerRef = useRef(null);
  const [size, setSize] = useState({ width: 640, height: 380 });
  const [zoom, setZoom] = useState(15);
  const [center, setCenter] = useState(() => riderCoords || originCoords || { lat: 8.6394, lng: 124.7547 });
  const [followRider, setFollowRider] = useState(true);
  const [tileErrors, setTileErrors] = useState(0);

  // Drag state
  const dragRef = useRef({ active: false, moved: false, startX: 0, startY: 0, startCenterPx: null });

  // Measure container
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setSize({ width: rect.width, height: rect.height });
      }
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Auto-follow rider when rider moves
  useEffect(() => {
    if (followRider && riderCoords) {
      setCenter({ lat: riderCoords.lat, lng: riderCoords.lng });
    }
  }, [followRider, riderCoords?.lat, riderCoords?.lng]);

  // Fit bounds helper
  const handleFitRoute = () => {
    const points = [originCoords, riderCoords, destinationCoords].filter(Boolean);
    if (points.length === 0) return;

    const lats = points.map((p) => p.lat);
    const lngs = points.map((p) => p.lng);
    const midLat = (Math.min(...lats) + Math.max(...lats)) / 2;
    const midLng = (Math.min(...lngs) + Math.max(...lngs)) / 2;

    const latSpan = Math.max(...lats) - Math.min(...lats);
    const lngSpan = Math.max(...lngs) - Math.min(...lngs);
    const maxSpan = Math.max(latSpan, lngSpan);

    let nextZoom = 16;
    if (maxSpan > 0.08) nextZoom = 12;
    else if (maxSpan > 0.04) nextZoom = 13;
    else if (maxSpan > 0.018) nextZoom = 14;
    else if (maxSpan > 0.008) nextZoom = 15;

    setFollowRider(false);
    setZoom(nextZoom);
    setCenter({ lat: midLat, lng: midLng });
  };

  const centerPx = useMemo(
    () => latLngToPixel(center.lat, center.lng, zoom),
    [center.lat, center.lng, zoom]
  );

  const toScreen = (lat, lng) => {
    const px = latLngToPixel(lat, lng, zoom);
    return {
      x: px.x - centerPx.x + size.width / 2,
      y: px.y - centerPx.y + size.height / 2
    };
  };

  // Compute visible OSM tiles
  const tiles = useMemo(() => {
    const maxTile = Math.pow(2, zoom);
    const minWorldX = centerPx.x - size.width / 2;
    const maxWorldX = centerPx.x + size.width / 2;
    const minWorldY = centerPx.y - size.height / 2;
    const maxWorldY = centerPx.y + size.height / 2;

    const startTx = Math.floor(minWorldX / 256);
    const endTx = Math.floor(maxWorldX / 256);
    const startTy = Math.floor(minWorldY / 256);
    const endTy = Math.floor(maxWorldY / 256);

    const list = [];
    for (let tx = startTx; tx <= endTx; tx++) {
      for (let ty = startTy; ty <= endTy; ty++) {
        if (ty < 0 || ty >= maxTile) continue;
        const wrappedTx = ((tx % maxTile) + maxTile) % maxTile;
        const left = tx * 256 - centerPx.x + size.width / 2;
        const top = ty * 256 - centerPx.y + size.height / 2;
        list.push({
          key: `${zoom}-${tx}-${ty}`,
          url: `https://tile.openstreetmap.org/${zoom}/${wrappedTx}/${ty}.png`,
          left,
          top
        });
      }
    }
    return list;
  }, [centerPx.x, centerPx.y, size.width, size.height, zoom]);

  // Polyline points
  const routeSvgPoints = useMemo(() => {
    if (!routeCoordinates.length) return '';
    return routeCoordinates
      .map(([lat, lng]) => {
        const pt = toScreen(lat, lng);
        return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
      })
      .join(' ');
  }, [routeCoordinates, centerPx, size.width, size.height, zoom]);

  const trailSvgPoints = useMemo(() => {
    if (!trail.length) return '';
    return trail
      .map((p) => {
        const pt = toScreen(p.lat, p.lng);
        return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
      })
      .join(' ');
  }, [trail, centerPx, size.width, size.height, zoom]);

  const originScreen = originCoords ? toScreen(originCoords.lat, originCoords.lng) : null;
  const riderScreen = riderCoords ? toScreen(riderCoords.lat, riderCoords.lng) : null;
  const destScreen = destinationCoords ? toScreen(destinationCoords.lat, destinationCoords.lng) : null;

  // Pointer handlers for panning & clicking
  const handlePointerDown = (e) => {
    if (e.target.closest('button')) return;
    dragRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      startCenterPx: { ...centerPx }
    };
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      dragRef.current.moved = true;
      setFollowRider(false);
    }
    if (dragRef.current.moved) {
      const nextCenter = pixelToLatLng(
        dragRef.current.startCenterPx.x - dx,
        dragRef.current.startCenterPx.y - dy,
        zoom
      );
      setCenter(nextCenter);
    }
  };

  const handlePointerUp = (e) => {
    if (!dragRef.current.active) return;
    const wasMoved = dragRef.current.moved;
    dragRef.current.active = false;

    if (!wasMoved && onMapClick && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const sx = e.clientX - rect.left;
      const sy = e.clientY - rect.top;
      const worldX = centerPx.x - size.width / 2 + sx;
      const worldY = centerPx.y - size.height / 2 + sy;
      const clickedCoords = pixelToLatLng(worldX, worldY, zoom);
      onMapClick(clickedCoords);
    }
  };

  const showSchematicFailsafe = tileErrors > 6;

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      className={`relative w-full ${heightClass} rounded-2xl overflow-hidden border border-[#DFD2C3] bg-[#EDE5DA] select-none touch-none ${
        onMapClick ? 'cursor-crosshair' : 'cursor-grab active:cursor-grabbing'
      }`}
    >
      {/* Layer 1: OpenStreetMap Tiles or Schematic Vector Grid Failsafe */}
      {!showSchematicFailsafe ? (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {tiles.map((t) => (
            <img
              key={t.key}
              src={t.url}
              alt=""
              draggable={false}
              onError={() => setTileErrors((c) => c + 1)}
              style={{
                position: 'absolute',
                left: `${t.left}px`,
                top: `${t.top}px`,
                width: '256px',
                height: '256px'
              }}
              className="max-w-none opacity-95 saturate-[0.9] sepia-[0.08]"
            />
          ))}
        </div>
      ) : (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(141,91,76,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(141,91,76,0.12) 1px, transparent 1px)',
            backgroundSize: '32px 32px'
          }}
        >
          <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#261711]/80 text-[#E4B07B] text-[10px] font-bold">
            Schematic Vector Grid Mode
          </div>
        </div>
      )}

      {/* Layer 2: Custom Web Mercator SVG Route Overlay */}
      <svg
        width={size.width}
        height={size.height}
        className="absolute inset-0 pointer-events-none"
      >
        {/* Planned Road Route Polyline */}
        {routeSvgPoints && (
          <>
            <polyline
              points={routeSvgPoints}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.85"
            />
            <polyline
              points={routeSvgPoints}
              fill="none"
              stroke="#B45309"
              strokeWidth="4"
              strokeDasharray="8 6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        )}

        {/* Rider Breadcrumb Trail */}
        {trailSvgPoints && (
          <polyline
            points={trailSvgPoints}
            fill="none"
            stroke="#16A34A"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.85"
          />
        )}
      </svg>

      {/* Layer 3: Markers */}
      {/* Origin: Café BOOM Store */}
      {originScreen && (
        <div
          style={{ left: `${originScreen.x}px`, top: `${originScreen.y}px` }}
          className="absolute -translate-x-1/2 -translate-y-full pointer-events-none z-10 flex flex-col items-center"
        >
          <div className="px-2 py-0.5 mb-1 rounded-md bg-[#261711] text-[#FAF3EB] text-[10px] font-bold shadow-md whitespace-nowrap border border-[#8D5B4C]">
            Café BOOM
          </div>
          <div className="w-8 h-8 rounded-full bg-[#3E2419] border-2 border-white shadow-lg flex items-center justify-center text-[#E4B07B]">
            <Store className="w-4 h-4" />
          </div>
        </div>
      )}

      {/* Destination: Buyer Drop-off */}
      {destScreen && (
        <div
          style={{ left: `${destScreen.x}px`, top: `${destScreen.y}px` }}
          className="absolute -translate-x-1/2 -translate-y-full pointer-events-none z-10 flex flex-col items-center"
        >
          <div className="px-2 py-0.5 mb-1 rounded-md bg-rose-600 text-white text-[10px] font-bold shadow-md whitespace-nowrap">
            Buyer Drop-off
          </div>
          <div className="w-8 h-8 rounded-full bg-rose-600 border-2 border-white shadow-lg flex items-center justify-center text-white">
            <MapPin className="w-4 h-4" />
          </div>
        </div>
      )}

      {/* Rider Live Marker */}
      {riderScreen && (
        <div
          style={{ left: `${riderScreen.x}px`, top: `${riderScreen.y}px` }}
          className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none z-20 flex flex-col items-center transition-all duration-500"
        >
          <div className="relative flex items-center justify-center">
            <span className="absolute w-12 h-12 rounded-full bg-emerald-500/30 animate-ping" />
            <div className="relative w-10 h-10 rounded-full bg-emerald-600 border-2 border-white shadow-xl flex items-center justify-center text-white">
              <Bike className="w-5 h-5" />
            </div>
          </div>
          <span className="mt-1 px-2 py-0.5 rounded-full bg-emerald-700 text-white text-[10px] font-extrabold shadow-md whitespace-nowrap">
            Rider Live
          </span>
        </div>
      )}

      {/* Map Controls */}
      <div className="absolute top-3 right-3 z-30 flex flex-col gap-1.5">
        <button
          type="button"
          onClick={() => setZoom((z) => Math.min(18, z + 1))}
          className="w-8 h-8 rounded-xl bg-white/95 hover:bg-white text-[#2F1C15] shadow-md border border-[#DFD2C3] flex items-center justify-center transition-colors"
          title="Zoom In"
        >
          <Plus className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => setZoom((z) => Math.max(11, z - 1))}
          className="w-8 h-8 rounded-xl bg-white/95 hover:bg-white text-[#2F1C15] shadow-md border border-[#DFD2C3] flex items-center justify-center transition-colors"
          title="Zoom Out"
        >
          <Minus className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => {
            setFollowRider(true);
            if (riderCoords) setCenter({ lat: riderCoords.lat, lng: riderCoords.lng });
          }}
          className={`w-8 h-8 rounded-xl shadow-md border flex items-center justify-center transition-colors ${
            followRider
              ? 'bg-emerald-600 text-white border-emerald-700'
              : 'bg-white/95 hover:bg-white text-[#2F1C15] border-[#DFD2C3]'
          }`}
          title="Center on Rider"
        >
          <Crosshair className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={handleFitRoute}
          className="w-8 h-8 rounded-xl bg-white/95 hover:bg-white text-[#2F1C15] shadow-md border border-[#DFD2C3] flex items-center justify-center transition-colors"
          title="Fit Full Route"
        >
          <Maximize2 className="w-4 h-4" />
        </button>
      </div>

      {/* OSM Attribution */}
      <div className="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded bg-white/80 text-[9px] text-stone-600 font-medium pointer-events-none">
        © OpenStreetMap • OSRM Routing
      </div>
    </div>
  );
}
