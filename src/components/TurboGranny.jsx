import React, { useState, useEffect } from 'react';
import { sound } from '../utils/audio';

const QUOTES = [
  "Welcome to Café BOOM! Nya~ ☕",
  "One Caramel Macchiato coming right up!",
  "Life happens, coffee helps! Nya~",
  "Order up! Don't forget your buzzer!",
  "Extra shot? You got it, boss! ☕",
  "Camz is the best barista! ...After me, nya~",
  "Lucky coffee, lucky day! 🍀",
  "千万両 worth of flavor in every cup!",
];

export default function TurboGranny({ defaultMode = 'idle' }) {
  const [mode, setMode] = useState(defaultMode);
  const [showQuote, setShowQuote] = useState(false);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [isMinimized, setIsMinimized] = useState(false);

  const handleClickCat = () => {
    sound.playTap();
    setQuoteIndex((prev) => (prev + 1) % QUOTES.length);
    setShowQuote(true);
  };

  useEffect(() => {
    if (showQuote) {
      const timer = setTimeout(() => setShowQuote(false), 3800);
      return () => clearTimeout(timer);
    }
  }, [showQuote, quoteIndex]);

  if (isMinimized) {
    return (
      <button
        onClick={() => { sound.playTap(); setIsMinimized(false); }}
        className="fixed bottom-2 left-2 z-30 bg-[#26150F] text-amber-300 text-[10px] font-bold px-2.5 py-1 rounded-full shadow-lg border border-amber-500/50 hover:scale-105 active:scale-95 transition-all flex items-center gap-1.5"
      >
        <span>🐱☕</span>
        <span>Lucky Cat</span>
      </button>
    );
  }

  return (
    <div className="relative select-none flex flex-col items-center">
      <style>{`
        /* ========== IDLE: SITTING WITH BECKONING PAW ========== */
        @keyframes lcIdleBody {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-2px); }
        }
        @keyframes lcBeckonPaw {
          0%, 30%, 100% { transform: rotate(0deg); }
          10% { transform: rotate(-25deg); }
          20% { transform: rotate(5deg); }
        }
        @keyframes lcIdleBlink {
          0%, 42%, 48%, 100% { transform: scaleY(1); }
          45% { transform: scaleY(0.05); }
        }
        @keyframes lcTailSway {
          0%, 100% { transform: rotate(-10deg); }
          50% { transform: rotate(15deg); }
        }
        @keyframes lcCoffeeSteam {
          0% { transform: translateY(0px) scale(1); opacity: 0.6; }
          50% { transform: translateY(-8px) scale(1.3); opacity: 0.25; }
          100% { transform: translateY(-16px) scale(0.7); opacity: 0; }
        }
        @keyframes lcEarTwitch {
          0%, 85%, 100% { transform: rotate(0deg); }
          88% { transform: rotate(-6deg); }
          92% { transform: rotate(2deg); }
        }
        @keyframes lcBellSwing {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(8deg); }
          75% { transform: rotate(-8deg); }
        }
        .lc-idle-body { animation: lcIdleBody 2.5s ease-in-out infinite; }
        .lc-beckon-paw { transform-origin: 85px 70px; animation: lcBeckonPaw 1.8s ease-in-out infinite; }
        .lc-idle-blink { transform-origin: center; animation: lcIdleBlink 3.5s ease-in-out infinite; }
        .lc-tail-sway { transform-origin: 30px 110px; animation: lcTailSway 1.4s ease-in-out infinite; }
        .lc-ear-l { transform-origin: 55px 30px; animation: lcEarTwitch 5s ease-in-out infinite; }
        .lc-ear-r { transform-origin: 75px 30px; animation: lcEarTwitch 5s ease-in-out infinite 2.5s; }
        .lc-steam-1 { animation: lcCoffeeSteam 1.5s ease-out infinite; }
        .lc-steam-2 { animation: lcCoffeeSteam 1.5s ease-out infinite 0.5s; }
        .lc-steam-3 { animation: lcCoffeeSteam 1.5s ease-out infinite 1s; }
        .lc-bell-swing { transform-origin: center top; animation: lcBellSwing 2s ease-in-out infinite; }

        /* ========== SERVE: BOUNCY HOP WITH BIG CUP ========== */
        @keyframes lcServeHop {
          0%, 100% { transform: translateY(0px) scaleY(1) scaleX(1); }
          20% { transform: translateY(3px) scaleY(0.92) scaleX(1.06); }
          40% { transform: translateY(-18px) scaleY(1.06) scaleX(0.96); }
          55% { transform: translateY(-20px) scaleY(1.03) scaleX(0.98); }
          70% { transform: translateY(2px) scaleY(0.95) scaleX(1.03); }
          85% { transform: translateY(-2px) scaleY(1.01) scaleX(0.99); }
        }
        @keyframes lcServeCup {
          0%, 20% { transform: translateY(0px) rotate(0deg); }
          40% { transform: translateY(-22px) rotate(-8deg); }
          55% { transform: translateY(-24px) rotate(5deg); }
          70% { transform: translateY(0px) rotate(-3deg); }
          85%, 100% { transform: translateY(0px) rotate(0deg); }
        }
        @keyframes lcServeSparkle {
          0%, 100% { transform: scale(0) rotate(0deg); opacity: 0; }
          40%, 60% { transform: scale(1) rotate(180deg); opacity: 1; }
          80% { transform: scale(0.5) rotate(360deg); opacity: 0; }
        }
        .lc-serve-hop { animation: lcServeHop 1.2s cubic-bezier(0.34, 1.56, 0.64, 1) infinite; }
        .lc-serve-cup { transform-origin: center bottom; animation: lcServeCup 1.2s cubic-bezier(0.34, 1.56, 0.64, 1) infinite; }
        .lc-serve-sparkle-1 { animation: lcServeSparkle 1.2s ease-in-out infinite; }
        .lc-serve-sparkle-2 { animation: lcServeSparkle 1.2s ease-in-out infinite 0.3s; }
        .lc-serve-sparkle-3 { animation: lcServeSparkle 1.2s ease-in-out infinite 0.6s; }

        /* ========== SLEEPY: DOZING OFF WITH ZZZ ========== */
        @keyframes lcSleepyBody {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(2px) rotate(2deg); }
        }
        @keyframes lcSleepyHead {
          0%, 100% { transform: rotate(0deg); }
          30% { transform: rotate(5deg); }
          60% { transform: rotate(-3deg); }
        }
        @keyframes lcZzz {
          0% { transform: translate(0px, 0px) scale(0.5) rotate(-5deg); opacity: 0; }
          20% { opacity: 1; }
          100% { transform: translate(15px, -30px) scale(1.2) rotate(10deg); opacity: 0; }
        }
        @keyframes lcSleepyBreath {
          0%, 100% { transform: scaleY(1) scaleX(1); }
          50% { transform: scaleY(1.03) scaleX(1.02); }
        }
        .lc-sleepy-body { transform-origin: center bottom; animation: lcSleepyBody 3s ease-in-out infinite; }
        .lc-sleepy-head { transform-origin: center bottom; animation: lcSleepyHead 3s ease-in-out infinite; }
        .lc-zzz-1 { animation: lcZzz 2s ease-out infinite; }
        .lc-zzz-2 { animation: lcZzz 2s ease-out infinite 0.7s; }
        .lc-zzz-3 { animation: lcZzz 2s ease-out infinite 1.4s; }
        .lc-sleepy-breath { transform-origin: center; animation: lcSleepyBreath 2s ease-in-out infinite; }
      `}</style>

      {/* Speech Bubble */}
      {showQuote && (
        <div className="absolute -top-12 z-40 bg-[#26150F] text-amber-100 text-[11px] font-bold px-3 py-1.5 rounded-xl shadow-xl border border-amber-500/50 whitespace-nowrap animate-in fade-in zoom-in-95 duration-150 flex items-center gap-1.5 pointer-events-none">
          <span className="text-amber-400">💬</span>
          <span>{QUOTES[quoteIndex]}</span>
          <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#26150F] border-b border-r border-amber-500/50 rotate-45"></div>
        </div>
      )}

      {/* Mode Controls */}
      <div className="flex items-center justify-between w-full max-w-[200px] mb-1 px-1">
        <div className="flex items-center gap-1 py-0.5">
          {[
            { id: 'idle', label: '🐱 Chillin', active: 'bg-[#3E2419] text-amber-200 border-[#694332]' },
            { id: 'serve', label: '☕ Serve!', active: 'bg-amber-600 text-white border-amber-700' },
            { id: 'sleepy', label: '😴 Sleepy', active: 'bg-indigo-700 text-white border-indigo-800' },
          ].map(btn => (
            <button
              key={btn.id}
              onClick={() => { sound.playTap(); setMode(btn.id); }}
              className={`text-[9px] font-extrabold px-2 py-0.5 rounded-md transition-all whitespace-nowrap shadow-2xs border ${
                mode === btn.id ? btn.active : 'bg-[#EFE8DF] text-[#63483A] border-[#D9CEBF] hover:bg-[#E5DBCF]'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
        <button onClick={() => setIsMinimized(true)} className="text-[9px] text-[#A69182] hover:text-[#3E2419] px-1 py-0.5 rounded hover:bg-[#EFE8DF] shrink-0">✕</button>
      </div>

      {/* Character Stage */}
      <div onClick={handleClickCat} className="cursor-pointer relative flex items-end justify-center p-1 group">

        {/* ==========================================
            1. IDLE - MANEKI NEKO LUCKY CAT SITTING
           ========================================== */}
        {mode === 'idle' && (
          <div className="relative w-36 h-40 flex items-end justify-center">
            <svg viewBox="0 0 130 150" className="w-36 h-40 overflow-visible filter drop-shadow-md">
              {/* Floor / counter */}
              <rect x="10" y="118" width="110" height="10" rx="5" fill="#CBB6A4" stroke="#9E8775" strokeWidth="1" />

              <g className="lc-idle-body" style={{ transformOrigin: '65px 100px' }}>
                {/* Tail - white with sway */}
                <g className="lc-tail-sway">
                  <path d="M 32 108 Q 20 98 18 82 Q 16 68 24 62 Q 30 58 31 68 Q 32 78 34 92 Q 35 102 36 108" fill="#FAFAF9" stroke="#B0B0A8" strokeWidth="1.8" strokeLinecap="round" />
                </g>

                {/* Body - white round */}
                <ellipse cx="65" cy="98" rx="30" ry="24" fill="#FAFAF9" stroke="#C8C8BE" strokeWidth="2" />
                {/* Body shading */}
                <ellipse cx="65" cy="102" rx="20" ry="16" fill="#F5F5F0" />

                {/* Red collar */}
                <path d="M 42 82 Q 65 88 88 82" stroke="#DC2626" strokeWidth="4" fill="none" strokeLinecap="round" />
                <path d="M 42 82 Q 65 88 88 82" stroke="#EF4444" strokeWidth="2.5" fill="none" strokeLinecap="round" />

                {/* Gold bell on collar */}
                <g className="lc-bell-swing" style={{ transformOrigin: '65px 86px' }}>
                  <circle cx="65" cy="90" r="4.5" fill="#FBBF24" stroke="#B45309" strokeWidth="1.2" />
                  <circle cx="65" cy="90" r="3" fill="#FCD34D" />
                  <ellipse cx="65" cy="90" rx="3" ry="0.6" fill="#B45309" opacity="0.5" />
                  <line x1="65" y1="90.5" x2="65" y2="94" stroke="#92400E" strokeWidth="0.8" />
                </g>

                {/* Koban coin plate - "BOOM" themed */}
                <ellipse cx="65" cy="104" rx="12" ry="9" fill="#FBBF24" stroke="#92400E" strokeWidth="1.5" />
                <ellipse cx="65" cy="104" rx="10" ry="7.5" fill="#FCD34D" />
                {/* BOOM text on koban */}
                <text x="65" y="103" textAnchor="middle" fontSize="6" fontWeight="900" fill="#92400E" fontFamily="sans-serif">CAFÉ</text>
                <text x="65" y="109" textAnchor="middle" fontSize="7" fontWeight="900" fill="#78350F" fontFamily="sans-serif">BOOM</text>

                {/* Left paw - holding mini coffee cup */}
                <g>
                  <path d="M 42 85 Q 30 92 34 106" stroke="#C8C8BE" strokeWidth="6" strokeLinecap="round" fill="none" />
                  <path d="M 42 85 Q 30 92 34 106" stroke="#FAFAF9" strokeWidth="3.5" strokeLinecap="round" fill="none" />
                  <ellipse cx="34" cy="106" rx="4.5" ry="3.5" fill="#FAFAF9" stroke="#C8C8BE" strokeWidth="1.5" />
                  {/* Little coffee cup */}
                  <rect x="26" y="99" width="10" height="8" rx="2" fill="#FFFFFF" stroke="#888" strokeWidth="1.2" />
                  <rect x="27" y="100" width="8" height="3" rx="1" fill="#6B3E26" />
                  <path d="M 36 101 Q 39 103 36 105" stroke="#888" strokeWidth="1" fill="none" />
                  {/* Steam */}
                  <path d="M 29 98 Q 30 95 29 93" stroke="#B8A394" strokeWidth="1" fill="none" strokeLinecap="round" className="lc-steam-1" />
                  <path d="M 32 98 Q 31 94 32 92" stroke="#B8A394" strokeWidth="1" fill="none" strokeLinecap="round" className="lc-steam-2" />
                </g>

                {/* Right paw - beckoning (maneki-neko gesture) */}
                <g className="lc-beckon-paw">
                  <path d="M 88 85 Q 100 78 96 66" stroke="#C8C8BE" strokeWidth="6" strokeLinecap="round" fill="none" />
                  <path d="M 88 85 Q 100 78 96 66" stroke="#FAFAF9" strokeWidth="3.5" strokeLinecap="round" fill="none" />
                  <ellipse cx="96" cy="66" rx="4.5" ry="3.5" fill="#FAFAF9" stroke="#C8C8BE" strokeWidth="1.5" />
                  {/* Paw pad detail */}
                  <circle cx="96" cy="66" r="1.5" fill="#FFB7C5" opacity="0.6" />
                </g>

                {/* Paws at bottom */}
                <ellipse cx="52" cy="117" rx="7" ry="4" fill="#FAFAF9" stroke="#C8C8BE" strokeWidth="1.5" />
                <ellipse cx="78" cy="117" rx="7" ry="4" fill="#FAFAF9" stroke="#C8C8BE" strokeWidth="1.5" />

                {/* === HEAD === */}
                {/* Left Ear */}
                <g className="lc-ear-l">
                  <path d="M 44 36 L 36 8 Q 48 18 54 30 Z" fill="#FAFAF9" stroke="#C8C8BE" strokeWidth="2" strokeLinejoin="round" />
                  <path d="M 44 32 L 39 14 Q 46 22 50 28 Z" fill="#DC2626" />
                </g>
                {/* Right Ear */}
                <g className="lc-ear-r">
                  <path d="M 76 30 Q 82 18 94 8 L 86 36 Z" fill="#FAFAF9" stroke="#C8C8BE" strokeWidth="2" strokeLinejoin="round" />
                  <path d="M 80 28 Q 84 22 91 14 L 86 32 Z" fill="#DC2626" />
                </g>

                {/* Head - white round */}
                <ellipse cx="65" cy="42" rx="28" ry="24" fill="#FAFAF9" stroke="#C8C8BE" strokeWidth="2" />

                {/* Calico patches - small orange/brown markings */}
                <ellipse cx="48" cy="34" rx="6" ry="5" fill="#F97316" opacity="0.15" />
                <ellipse cx="80" cy="38" rx="5" ry="4" fill="#78350F" opacity="0.1" />

                {/* Big Anime Eyes with blink */}
                <g className="lc-idle-blink" style={{ transformOrigin: '53px 42px' }}>
                  <ellipse cx="53" cy="42" rx="8" ry="9" fill="#1E293B" stroke="#0F172A" strokeWidth="1.5" />
                  <ellipse cx="53" cy="42" rx="6.5" ry="7.5" fill="#1E3A5F" />
                  <ellipse cx="53" cy="41" rx="4.5" ry="5.5" fill="#1D4ED8" />
                  <ellipse cx="51" cy="39" rx="3" ry="2.5" fill="white" opacity="0.9" />
                  <ellipse cx="55" cy="44" rx="1.5" ry="1.2" fill="white" opacity="0.5" />
                </g>
                <g className="lc-idle-blink" style={{ transformOrigin: '77px 42px' }}>
                  <ellipse cx="77" cy="42" rx="8" ry="9" fill="#1E293B" stroke="#0F172A" strokeWidth="1.5" />
                  <ellipse cx="77" cy="42" rx="6.5" ry="7.5" fill="#1E3A5F" />
                  <ellipse cx="77" cy="41" rx="4.5" ry="5.5" fill="#1D4ED8" />
                  <ellipse cx="75" cy="39" rx="3" ry="2.5" fill="white" opacity="0.9" />
                  <ellipse cx="79" cy="44" rx="1.5" ry="1.2" fill="white" opacity="0.5" />
                </g>

                {/* Nose - pink triangle */}
                <polygon points="65,49 62,47 68,47" fill="#FF8FA3" />
                {/* Cat mouth */}
                <path d="M 65 49 L 65 51.5" stroke="#555" strokeWidth="1.3" strokeLinecap="round" />
                <path d="M 58 53 Q 62 55.5 65 51.5 Q 68 55.5 72 53" stroke="#555" strokeWidth="1.5" fill="none" strokeLinecap="round" />

                {/* Whiskers */}
                <line x1="38" y1="47" x2="49" y2="49" stroke="#888" strokeWidth="1.1" strokeLinecap="round" />
                <line x1="36" y1="51" x2="48" y2="51" stroke="#888" strokeWidth="1.1" strokeLinecap="round" />
                <line x1="38" y1="55" x2="49" y2="53" stroke="#888" strokeWidth="1.1" strokeLinecap="round" />
                <line x1="81" y1="49" x2="92" y2="47" stroke="#888" strokeWidth="1.1" strokeLinecap="round" />
                <line x1="82" y1="51" x2="94" y2="51" stroke="#888" strokeWidth="1.1" strokeLinecap="round" />
                <line x1="81" y1="53" x2="92" y2="55" stroke="#888" strokeWidth="1.1" strokeLinecap="round" />

                {/* Blush */}
                <ellipse cx="45" cy="50" rx="4" ry="2.5" fill="#FF8FA3" opacity="0.3" />
                <ellipse cx="85" cy="50" rx="4" ry="2.5" fill="#FF8FA3" opacity="0.3" />
              </g>
            </svg>
          </div>
        )}

        {/* ==========================================
            2. SERVE - BOUNCY COFFEE HOP
           ========================================== */}
        {mode === 'serve' && (
          <div className="relative w-36 h-40 flex items-end justify-center overflow-visible">
            <svg viewBox="0 0 130 155" className="w-36 h-40 overflow-visible filter drop-shadow-md">
              {/* Counter */}
              <rect x="10" y="128" width="110" height="10" rx="5" fill="#CBB6A4" stroke="#9E8775" strokeWidth="1" />

              {/* Sparkles */}
              <g className="lc-serve-sparkle-1"><polygon points="20,30 22,26 24,30 22,34" fill="#FBBF24" /><polygon points="18,28 26,28 22,32 22,24" fill="#FCD34D" /></g>
              <g className="lc-serve-sparkle-2"><polygon points="105,20 107,16 109,20 107,24" fill="#FBBF24" /><polygon points="103,18 111,18 107,22 107,14" fill="#FCD34D" /></g>
              <g className="lc-serve-sparkle-3"><polygon points="110,60 112,56 114,60 112,64" fill="#FBBF24" /><polygon points="108,58 116,58 112,62 112,54" fill="#FCD34D" /></g>

              <g className="lc-serve-hop" style={{ transformOrigin: '65px 125px' }}>
                {/* Tail - excited */}
                <path d="M 32 108 Q 18 92 22 72 Q 25 58 33 64 Q 37 72 35 88 Q 34 100 36 108" fill="#FAFAF9" stroke="#C8C8BE" strokeWidth="1.8" />

                {/* Body */}
                <ellipse cx="65" cy="105" rx="30" ry="24" fill="#FAFAF9" stroke="#C8C8BE" strokeWidth="2" />
                <ellipse cx="65" cy="109" rx="20" ry="16" fill="#F5F5F0" />

                {/* Red collar */}
                <path d="M 42 89 Q 65 95 88 89" stroke="#DC2626" strokeWidth="4" fill="none" strokeLinecap="round" />
                <path d="M 42 89 Q 65 95 88 89" stroke="#EF4444" strokeWidth="2.5" fill="none" strokeLinecap="round" />

                {/* Bell */}
                <circle cx="65" cy="96" r="4" fill="#FBBF24" stroke="#B45309" strokeWidth="1.2" />
                <circle cx="65" cy="96" r="2.5" fill="#FCD34D" />

                {/* Koban */}
                <ellipse cx="65" cy="112" rx="10" ry="7" fill="#FBBF24" stroke="#92400E" strokeWidth="1.3" />
                <text x="65" y="111" textAnchor="middle" fontSize="5.5" fontWeight="900" fill="#92400E" fontFamily="sans-serif">CAFÉ</text>
                <text x="65" y="116" textAnchor="middle" fontSize="6" fontWeight="900" fill="#78350F" fontFamily="sans-serif">BOOM</text>

                {/* Both paws holding up a big coffee cup */}
                <g className="lc-serve-cup" style={{ transformOrigin: '65px 90px' }}>
                  {/* Left arm */}
                  <path d="M 48 92 Q 42 82 50 74" stroke="#C8C8BE" strokeWidth="5.5" strokeLinecap="round" fill="none" />
                  <path d="M 48 92 Q 42 82 50 74" stroke="#FAFAF9" strokeWidth="3" strokeLinecap="round" fill="none" />
                  {/* Right arm */}
                  <path d="M 82 92 Q 88 82 80 74" stroke="#C8C8BE" strokeWidth="5.5" strokeLinecap="round" fill="none" />
                  <path d="M 82 92 Q 88 82 80 74" stroke="#FAFAF9" strokeWidth="3" strokeLinecap="round" fill="none" />

                  {/* Big Coffee Cup */}
                  <rect x="48" y="64" width="34" height="18" rx="4" fill="#FFFFFF" stroke="#888" strokeWidth="1.8" />
                  <rect x="50" y="66" width="30" height="6" rx="2" fill="#6B3E26" />
                  <path d="M 82 68 Q 90 70 88 76 Q 86 82 82 80" stroke="#888" strokeWidth="1.5" fill="none" />
                  {/* Latte art heart */}
                  <path d="M 62 69 Q 60 67 62 66 Q 65 64 68 66 Q 70 67 68 69 L 65 72 Z" fill="#FFF8E7" opacity="0.8" />
                  {/* Steam */}
                  <path d="M 56 63 Q 57 58 56 54" stroke="#B8A394" strokeWidth="1.2" fill="none" strokeLinecap="round" className="lc-steam-1" />
                  <path d="M 62 62 Q 61 56 62 52" stroke="#B8A394" strokeWidth="1.2" fill="none" strokeLinecap="round" className="lc-steam-2" />
                  <path d="M 68 63 Q 69 58 68 54" stroke="#B8A394" strokeWidth="1" fill="none" strokeLinecap="round" className="lc-steam-3" />
                </g>

                {/* Feet */}
                <ellipse cx="52" cy="126" rx="7" ry="4" fill="#FAFAF9" stroke="#C8C8BE" strokeWidth="1.5" />
                <ellipse cx="78" cy="126" rx="7" ry="4" fill="#FAFAF9" stroke="#C8C8BE" strokeWidth="1.5" />

                {/* Head */}
                <path d="M 44 42 L 36 14 Q 48 24 54 36 Z" fill="#FAFAF9" stroke="#C8C8BE" strokeWidth="2" strokeLinejoin="round" />
                <path d="M 44 38 L 39 20 Q 46 26 50 34 Z" fill="#DC2626" />
                <path d="M 76 36 Q 82 24 94 14 L 86 42 Z" fill="#FAFAF9" stroke="#C8C8BE" strokeWidth="2" strokeLinejoin="round" />
                <path d="M 80 34 Q 84 26 91 20 L 86 38 Z" fill="#DC2626" />

                <ellipse cx="65" cy="48" rx="28" ry="24" fill="#FAFAF9" stroke="#C8C8BE" strokeWidth="2" />

                {/* Happy closed eyes (^  ^) */}
                <path d="M 46 44 Q 53 36 60 44" stroke="#333" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                <path d="M 70 44 Q 77 36 84 44" stroke="#333" strokeWidth="2.5" fill="none" strokeLinecap="round" />

                {/* Big happy open mouth */}
                <path d="M 54 53 Q 65 66 76 53" stroke="#555" strokeWidth="2" fill="#FF8FA3" />
                <ellipse cx="65" cy="59" rx="6" ry="4" fill="#B91C1C" />
                <polygon points="65,53 63,51 67,51" fill="#FF8FA3" />

                {/* Whiskers */}
                <line x1="38" y1="50" x2="49" y2="52" stroke="#888" strokeWidth="1.2" strokeLinecap="round" />
                <line x1="36" y1="54" x2="48" y2="54" stroke="#888" strokeWidth="1.2" strokeLinecap="round" />
                <line x1="81" y1="52" x2="92" y2="50" stroke="#888" strokeWidth="1.2" strokeLinecap="round" />
                <line x1="82" y1="54" x2="94" y2="54" stroke="#888" strokeWidth="1.2" strokeLinecap="round" />

                {/* Extreme blush */}
                <ellipse cx="46" cy="50" rx="5" ry="3" fill="#FF8FA3" opacity="0.4" />
                <ellipse cx="84" cy="50" rx="5" ry="3" fill="#FF8FA3" opacity="0.4" />
              </g>
            </svg>
          </div>
        )}

        {/* ==========================================
            3. SLEEPY - DOZING OFF WITH ZZZ
           ========================================== */}
        {mode === 'sleepy' && (
          <div className="relative w-36 h-40 flex items-end justify-center">
            <svg viewBox="0 0 130 150" className="w-36 h-40 overflow-visible filter drop-shadow-md">
              {/* Counter */}
              <rect x="10" y="118" width="110" height="10" rx="5" fill="#CBB6A4" stroke="#9E8775" strokeWidth="1" />

              {/* Zzz floating */}
              <text x="88" y="30" fill="#6366F1" fontSize="11" fontWeight="900" opacity="0.8" className="lc-zzz-1">Z</text>
              <text x="96" y="20" fill="#818CF8" fontSize="9" fontWeight="900" opacity="0.6" className="lc-zzz-2">z</text>
              <text x="100" y="12" fill="#A5B4FC" fontSize="7" fontWeight="900" opacity="0.5" className="lc-zzz-3">z</text>

              <g className="lc-sleepy-body">
                {/* Tail - lazy curl */}
                <path d="M 32 108 Q 24 100 26 90 Q 28 82 34 85 Q 37 90 35 100 L 36 108" fill="#FAFAF9" stroke="#C8C8BE" strokeWidth="1.8" />

                {/* Body breathing */}
                <g className="lc-sleepy-breath" style={{ transformOrigin: '65px 100px' }}>
                  <ellipse cx="65" cy="98" rx="30" ry="24" fill="#FAFAF9" stroke="#C8C8BE" strokeWidth="2" />
                  <ellipse cx="65" cy="102" rx="20" ry="16" fill="#F5F5F0" />
                </g>

                {/* Red collar */}
                <path d="M 42 82 Q 65 88 88 82" stroke="#DC2626" strokeWidth="4" fill="none" strokeLinecap="round" />
                <path d="M 42 82 Q 65 88 88 82" stroke="#EF4444" strokeWidth="2.5" fill="none" strokeLinecap="round" />

                {/* Bell (still) */}
                <circle cx="65" cy="90" r="4" fill="#FBBF24" stroke="#B45309" strokeWidth="1.2" />
                <circle cx="65" cy="90" r="2.5" fill="#FCD34D" />

                {/* Koban */}
                <ellipse cx="65" cy="104" rx="10" ry="7" fill="#FBBF24" stroke="#92400E" strokeWidth="1.3" />
                <text x="65" y="103" textAnchor="middle" fontSize="5.5" fontWeight="900" fill="#92400E" fontFamily="sans-serif">CAFÉ</text>
                <text x="65" y="108" textAnchor="middle" fontSize="6" fontWeight="900" fill="#78350F" fontFamily="sans-serif">BOOM</text>

                {/* Paws drooping lazily */}
                <path d="M 42 85 Q 28 96 33 110" stroke="#C8C8BE" strokeWidth="6" strokeLinecap="round" fill="none" />
                <path d="M 42 85 Q 28 96 33 110" stroke="#FAFAF9" strokeWidth="3.5" strokeLinecap="round" fill="none" />
                <path d="M 88 85 Q 102 96 97 110" stroke="#C8C8BE" strokeWidth="6" strokeLinecap="round" fill="none" />
                <path d="M 88 85 Q 102 96 97 110" stroke="#FAFAF9" strokeWidth="3.5" strokeLinecap="round" fill="none" />

                {/* Feet */}
                <ellipse cx="52" cy="117" rx="7" ry="4" fill="#FAFAF9" stroke="#C8C8BE" strokeWidth="1.5" />
                <ellipse cx="78" cy="117" rx="7" ry="4" fill="#FAFAF9" stroke="#C8C8BE" strokeWidth="1.5" />

                {/* Head - nodding off */}
                <g className="lc-sleepy-head" style={{ transformOrigin: '65px 60px' }}>
                  {/* Ears */}
                  <path d="M 44 36 L 38 12 Q 48 20 54 30 Z" fill="#FAFAF9" stroke="#C8C8BE" strokeWidth="2" strokeLinejoin="round" />
                  <path d="M 44 32 L 40 16 Q 46 22 50 28 Z" fill="#DC2626" />
                  <path d="M 76 30 Q 82 20 92 12 L 86 36 Z" fill="#FAFAF9" stroke="#C8C8BE" strokeWidth="2" strokeLinejoin="round" />
                  <path d="M 80 28 Q 84 22 90 16 L 86 32 Z" fill="#DC2626" />

                  <ellipse cx="65" cy="42" rx="28" ry="24" fill="#FAFAF9" stroke="#C8C8BE" strokeWidth="2" />

                  {/* Closed sleepy eyes (—  —) */}
                  <line x1="46" y1="42" x2="60" y2="42" stroke="#555" strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="70" y1="42" x2="84" y2="42" stroke="#555" strokeWidth="2.5" strokeLinecap="round" />

                  {/* Tiny sleep drool */}
                  <path d="M 68 54 Q 70 58 68 61" stroke="#60A5FA" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.6" />

                  {/* Little content mouth */}
                  <polygon points="65,49 63,47 67,47" fill="#FF8FA3" />
                  <path d="M 62 53 Q 65 54 68 53" stroke="#555" strokeWidth="1.3" fill="none" strokeLinecap="round" />

                  {/* Whiskers drooping */}
                  <line x1="38" y1="48" x2="49" y2="50" stroke="#888" strokeWidth="1.1" strokeLinecap="round" />
                  <line x1="37" y1="53" x2="48" y2="53" stroke="#888" strokeWidth="1.1" strokeLinecap="round" />
                  <line x1="81" y1="50" x2="92" y2="48" stroke="#888" strokeWidth="1.1" strokeLinecap="round" />
                  <line x1="82" y1="53" x2="93" y2="53" stroke="#888" strokeWidth="1.1" strokeLinecap="round" />

                  {/* Blush */}
                  <ellipse cx="46" cy="48" rx="4" ry="2.5" fill="#FF8FA3" opacity="0.25" />
                  <ellipse cx="84" cy="48" rx="4" ry="2.5" fill="#FF8FA3" opacity="0.25" />
                </g>
              </g>
            </svg>
          </div>
        )}
      </div>

      {/* Label */}
      <div className="text-center mt-0.5">
        <span className="text-[9px] font-extrabold text-[#755949] tracking-tight">
          Lucky Cat • {
            mode === 'idle' ? "Beckoning ☕" :
            mode === 'serve' ? 'Order Up! ☕' : 'Sleepy... 😴'
          }
        </span>
      </div>
    </div>
  );
}
