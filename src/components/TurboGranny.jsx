import React, { useState, useEffect } from 'react';
import { sound } from '../utils/audio';

const QUOTES = [
  "Gahahahaha! 100 km/h coffee delivery! Outta my way!",
  "Swinging my legs while waiting for Camz to brew!",
  "千万両 (10 Million Ryō)! Stop staring at my coin, brat!",
  "Life happens, coffee helps! Don't slack off, Camz!",
  "I'm Turbo Granny! Can your caffeine keep up with 100 km/h?",
  "Buzzer ready! Go get your Caramel Macchiato!"
];

export default function TurboGranny({ defaultMode = 'sitting' }) {
  const [mode, setMode] = useState(defaultMode);
  const [showQuote, setShowQuote] = useState(false);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [isMinimized, setIsMinimized] = useState(false);

  const handleClickGranny = () => {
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
        <span>🐱💨</span>
        <span>Turbo Granny</span>
      </button>
    );
  }

  return (
    <div className="relative select-none flex flex-col items-center">
      <style>{`
        /* ========== SITTING: BOUNCY BODY + SWINGING LEGS ========== */
        @keyframes tgSitBody {
          0%, 100% { transform: translateY(0px) rotate(0deg) scaleY(1); }
          15% { transform: translateY(-5px) rotate(-2.5deg) scaleY(1.02); }
          35% { transform: translateY(2px) rotate(1.5deg) scaleY(0.98); }
          55% { transform: translateY(-4px) rotate(-1.5deg) scaleY(1.01); }
          75% { transform: translateY(1px) rotate(2deg) scaleY(0.99); }
        }
        @keyframes tgSitLegL {
          0%, 100% { transform: rotate(-28deg) translateY(0px); }
          50% { transform: rotate(32deg) translateY(3px); }
        }
        @keyframes tgSitLegR {
          0%, 100% { transform: rotate(30deg) translateY(2px); }
          50% { transform: rotate(-26deg) translateY(0px); }
        }
        @keyframes tgSitEyeBlink {
          0%, 42%, 48%, 100% { transform: scaleY(1); }
          45% { transform: scaleY(0.08); }
        }
        @keyframes tgSitTailWag {
          0%, 100% { transform: rotate(-8deg); }
          50% { transform: rotate(12deg); }
        }
        @keyframes tgSitCoinSwing {
          0%, 100% { transform: rotate(-4deg); }
          50% { transform: rotate(4deg); }
        }
        @keyframes tgSitBellShine {
          0%, 80%, 100% { opacity: 0; }
          85% { opacity: 0.9; }
          90% { opacity: 0; }
        }
        .tg-sit-body { animation: tgSitBody 2s ease-in-out infinite; }
        .tg-sit-leg-l { transform-origin: 50% 0%; animation: tgSitLegL 1s ease-in-out infinite; }
        .tg-sit-leg-r { transform-origin: 50% 0%; animation: tgSitLegR 1s ease-in-out infinite; }
        .tg-sit-blink { transform-origin: center; animation: tgSitEyeBlink 4s ease-in-out infinite; }
        .tg-sit-tail { transform-origin: 85% 50%; animation: tgSitTailWag 1.5s ease-in-out infinite; }
        .tg-sit-coin { transform-origin: 50% 0%; animation: tgSitCoinSwing 2.5s ease-in-out infinite; }
        .tg-sit-bell-shine { animation: tgSitBellShine 3s ease-in-out infinite; }

        /* ========== SPRINT: INTENSE SHAKING + SPEED EFFECTS ========== */
        @keyframes tgSprintShake {
          0% { transform: translateX(0px) translateY(0px) rotate(0deg); }
          10% { transform: translateX(3px) translateY(-2px) rotate(-1.5deg); }
          20% { transform: translateX(-2px) translateY(1px) rotate(1deg); }
          30% { transform: translateX(2px) translateY(-3px) rotate(-2deg); }
          40% { transform: translateX(-1px) translateY(2px) rotate(1.5deg); }
          50% { transform: translateX(3px) translateY(-1px) rotate(-1deg); }
          60% { transform: translateX(-3px) translateY(-2px) rotate(2deg); }
          70% { transform: translateX(1px) translateY(1px) rotate(-1.5deg); }
          80% { transform: translateX(-2px) translateY(-3px) rotate(1deg); }
          90% { transform: translateX(2px) translateY(0px) rotate(-0.5deg); }
          100% { transform: translateX(0px) translateY(0px) rotate(0deg); }
        }
        @keyframes tgSprintLine {
          0% { transform: translateX(30px) scaleX(0.3); opacity: 0; }
          30% { opacity: 1; transform: translateX(0px) scaleX(1); }
          100% { transform: translateX(-60px) scaleX(1.5); opacity: 0; }
        }
        @keyframes tgSprintDust {
          0% { transform: scale(0.2) translate(0px, 0px); opacity: 1; }
          50% { opacity: 0.6; }
          100% { transform: scale(2) translate(-40px, -15px); opacity: 0; }
        }
        @keyframes tgSprintGlow {
          0%, 100% { box-shadow: 0 0 8px 2px rgba(245,158,11,0.3); }
          50% { box-shadow: 0 0 20px 6px rgba(245,158,11,0.6); }
        }
        @keyframes tgSprintLegBlur {
          0% { transform: rotate(-40deg) scaleX(0.9); }
          25% { transform: rotate(35deg) scaleX(1.1); }
          50% { transform: rotate(-38deg) scaleX(0.95); }
          75% { transform: rotate(32deg) scaleX(1.05); }
          100% { transform: rotate(-40deg) scaleX(0.9); }
        }
        @keyframes tgSprintSweat {
          0% { transform: translateY(0px) translateX(0px) scale(1); opacity: 1; }
          100% { transform: translateY(-18px) translateX(-12px) scale(0.4); opacity: 0; }
        }
        .tg-sprint-shake { animation: tgSprintShake 0.12s linear infinite; }
        .tg-sprint-line-1 { animation: tgSprintLine 0.35s linear infinite; }
        .tg-sprint-line-2 { animation: tgSprintLine 0.28s linear infinite 0.08s; }
        .tg-sprint-line-3 { animation: tgSprintLine 0.32s linear infinite 0.16s; }
        .tg-sprint-line-4 { animation: tgSprintLine 0.3s linear infinite 0.22s; }
        .tg-sprint-line-5 { animation: tgSprintLine 0.4s linear infinite 0.05s; }
        .tg-sprint-dust-1 { animation: tgSprintDust 0.4s ease-out infinite; }
        .tg-sprint-dust-2 { animation: tgSprintDust 0.35s ease-out infinite 0.12s; }
        .tg-sprint-dust-3 { animation: tgSprintDust 0.45s ease-out infinite 0.22s; }
        .tg-sprint-glow { animation: tgSprintGlow 0.3s ease-in-out infinite; }
        .tg-sprint-legs { transform-origin: center; animation: tgSprintLegBlur 0.06s linear infinite; }
        .tg-sprint-sweat-1 { animation: tgSprintSweat 0.6s ease-out infinite; }
        .tg-sprint-sweat-2 { animation: tgSprintSweat 0.6s ease-out infinite 0.3s; }

        /* ========== PEEK: DRAMATIC IN-OUT PEEK CYCLE ========== */
        @keyframes tgPeekCycle {
          0%, 10% { transform: translateX(-40px) rotate(-5deg); }
          20%, 25% { transform: translateX(0px) rotate(0deg); }
          30%, 35% { transform: translateX(6px) rotate(3deg); }
          40%, 55% { transform: translateX(0px) rotate(0deg); }
          60% { transform: translateX(4px) rotate(2deg); }
          65%, 70% { transform: translateX(0px) rotate(0deg); }
          80%, 100% { transform: translateX(-40px) rotate(-5deg); }
        }
        @keyframes tgPeekEyeGlint {
          0%, 60%, 100% { opacity: 0; }
          65%, 68% { opacity: 1; }
        }
        .tg-peek-cycle { animation: tgPeekCycle 4s ease-in-out infinite; }
        .tg-peek-eye-glint { animation: tgPeekEyeGlint 4s ease-in-out infinite; }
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
            { id: 'sitting', label: '🪑 Swing', active: 'bg-[#3E2419] text-amber-200 border-[#694332]' },
            { id: 'sprint', label: '⚡ 100km/h', active: 'bg-amber-600 text-white border-amber-700 animate-pulse' },
            { id: 'peek', label: '👀 Peek', active: 'bg-emerald-700 text-white border-emerald-800' },
          ].map(btn => (
            <button
              key={btn.id}
              onClick={() => { sound.playTap(); setMode(btn.id); }}
              className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded-md transition-all whitespace-nowrap shadow-2xs border ${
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
      <div onClick={handleClickGranny} className="cursor-pointer relative flex items-end justify-center p-1 group">

        {/* ==========================================
            1. SITTING ON LEDGE - BOUNCY ANIME STYLE
           ========================================== */}
        {mode === 'sitting' && (
          <div className="relative w-36 h-40 flex items-end justify-center">
            <svg viewBox="0 0 140 160" className="w-36 h-40 overflow-visible filter drop-shadow-md">
              {/* Counter Ledge */}
              <rect x="12" y="92" width="116" height="10" rx="5" fill="#CBB6A4" stroke="#9E8775" strokeWidth="1.2" />
              <rect x="20" y="102" width="100" height="3" fill="#A89280" opacity="0.5" rx="1.5" />

              {/* === Swinging Legs === */}
              {/* Left Leg */}
              <g className="tg-sit-leg-l" style={{ transformOrigin: '52px 90px' }}>
                <path d="M 48 90 L 44 118 Q 46 126 55 126 Q 62 125 60 118 L 57 90 Z" fill="#F5F0EA" stroke="#2B1E19" strokeWidth="1.8" strokeLinejoin="round" />
                <ellipse cx="52" cy="123" rx="6" ry="4" fill="#FFFFFF" stroke="#2B1E19" strokeWidth="1" />
                <circle cx="49" cy="122" r="1.2" fill="#F472B6" /><circle cx="52.5" cy="121" r="1.2" fill="#F472B6" /><circle cx="56" cy="122" r="1.2" fill="#F472B6" />
                <ellipse cx="52.5" cy="124.5" rx="2.8" ry="1.8" fill="#F472B6" />
              </g>
              {/* Right Leg */}
              <g className="tg-sit-leg-r" style={{ transformOrigin: '76px 90px' }}>
                <path d="M 72 90 L 70 120 Q 72 128 81 128 Q 88 127 86 120 L 83 90 Z" fill="#FFFFFF" stroke="#2B1E19" strokeWidth="2" strokeLinejoin="round" />
                <ellipse cx="78" cy="124" rx="6.5" ry="4.5" fill="#FFFFFF" stroke="#2B1E19" strokeWidth="1" />
                <circle cx="74.5" cy="123" r="1.3" fill="#F472B6" /><circle cx="78" cy="122" r="1.3" fill="#F472B6" /><circle cx="81.5" cy="123" r="1.3" fill="#F472B6" />
                <ellipse cx="78" cy="125.8" rx="3" ry="1.9" fill="#F472B6" />
              </g>

              {/* === Body (Bouncy Bob) === */}
              <g className="tg-sit-body" style={{ transformOrigin: '68px 70px' }}>
                {/* Tail */}
                <g className="tg-sit-tail" style={{ transformOrigin: '34px 80px' }}>
                  <circle cx="32" cy="78" r="9" fill="#FFFFFF" stroke="#2B1E19" strokeWidth="1.8" />
                  <path d="M 30 76 Q 33 74 36 77" stroke="#D1C4B8" strokeWidth="1.3" fill="none" />
                </g>

                {/* Body */}
                <path d="M 38 78 C 36 90 46 95 68 95 C 90 95 98 90 96 76 C 94 62 86 54 68 54 C 52 54 40 62 38 78 Z" fill="#FFFFFF" stroke="#2B1E19" strokeWidth="2.2" />

                {/* Arms */}
                <path d="M 44 64 Q 34 76 40 84" stroke="#2B1E19" strokeWidth="6.5" strokeLinecap="round" fill="none" />
                <path d="M 44 64 Q 34 76 40 84" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" fill="none" />
                <path d="M 90 64 Q 100 76 94 84" stroke="#2B1E19" strokeWidth="6.5" strokeLinecap="round" fill="none" />
                <path d="M 90 64 Q 100 76 94 84" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" fill="none" />

                {/* Collar, bib, bell */}
                <path d="M 48 53 Q 68 58 88 53" stroke="#DC2626" strokeWidth="5" strokeLinecap="round" fill="none" />
                <path d="M 54 56 Q 68 63 82 56 Q 68 60 54 56 Z" fill="#16A34A" stroke="#15803D" strokeWidth="1" />
                <circle cx="68" cy="59" r="6" fill="#FBBF24" stroke="#D97706" strokeWidth="1.5" />
                <line x1="64" y1="59" x2="72" y2="59" stroke="#92400E" strokeWidth="1.1" />
                <circle cx="68" cy="61.5" r="1.3" fill="#78350F" />
                {/* Bell shine sparkle */}
                <ellipse cx="65" cy="56.5" rx="2" ry="1" fill="white" opacity="0.7" className="tg-sit-bell-shine" />

                {/* Gold Koban Coin */}
                <g className="tg-sit-coin" style={{ transformOrigin: '68px 58px' }}>
                  <ellipse cx="68" cy="76" rx="14.5" ry="18" fill="#FBBF24" stroke="#B45309" strokeWidth="1.8" />
                  <ellipse cx="68" cy="76" rx="12.5" ry="16" fill="none" stroke="#D97706" strokeWidth="0.8" opacity="0.5" />
                  <text x="68" y="70" textAnchor="middle" fill="#1C1917" fontSize="7" fontWeight="900">千</text>
                  <text x="68" y="78.5" textAnchor="middle" fill="#1C1917" fontSize="7" fontWeight="900">万</text>
                  <text x="68" y="87" textAnchor="middle" fill="#1C1917" fontSize="7" fontWeight="900">両</text>
                </g>

                {/* === HEAD === */}
                {/* Ears */}
                <path d="M 46 32 L 38 8 Q 50 14 58 24 Z" fill="#FFFFFF" stroke="#2B1E19" strokeWidth="2.2" strokeLinejoin="round" />
                <path d="M 45 28 L 41 14 Q 48 18 54 24 Z" fill="#DC2626" />
                <path d="M 78 24 Q 88 14 98 8 L 90 32 Z" fill="#FFFFFF" stroke="#2B1E19" strokeWidth="2.2" strokeLinejoin="round" />
                <path d="M 82 24 Q 88 18 94 14 L 91 28 Z" fill="#DC2626" />

                {/* Head */}
                <ellipse cx="68" cy="36" rx="28" ry="22" fill="#FFFFFF" stroke="#2B1E19" strokeWidth="2.2" />
                {/* Red forehead spot */}
                <ellipse cx="68" cy="18" rx="8.5" ry="5" fill="#B91C1C" />

                {/* Eyes with blink */}
                <g className="tg-sit-blink" style={{ transformOrigin: '56px 32px' }}>
                  <path d="M 48 32 Q 56 27 62 34 Q 55 38 48 32 Z" fill="#2B2D42" stroke="#1A1C2E" strokeWidth="1.6" />
                  <ellipse cx="56" cy="32.5" rx="3.8" ry="4.2" fill="#1E202C" />
                  <ellipse cx="54.5" cy="31" rx="1.5" ry="1.2" fill="white" opacity="0.8" />
                </g>
                <g className="tg-sit-blink" style={{ transformOrigin: '80px 32px' }}>
                  <path d="M 74 34 Q 80 27 88 32 Q 81 38 74 34 Z" fill="#2B2D42" stroke="#1A1C2E" strokeWidth="1.6" />
                  <ellipse cx="80" cy="32.5" rx="3.8" ry="4.2" fill="#1E202C" />
                  <ellipse cx="78.5" cy="31" rx="1.5" ry="1.2" fill="white" opacity="0.8" />
                </g>

                {/* Eyelashes */}
                <line x1="50" y1="30" x2="49" y2="26" stroke="#2B1E19" strokeWidth="1.1" strokeLinecap="round" />
                <line x1="54" y1="28.5" x2="54" y2="24.5" stroke="#2B1E19" strokeWidth="1.1" strokeLinecap="round" />
                <line x1="58" y1="29" x2="59" y2="25" stroke="#2B1E19" strokeWidth="1.1" strokeLinecap="round" />
                <line x1="76" y1="30" x2="75" y2="26" stroke="#2B1E19" strokeWidth="1.1" strokeLinecap="round" />
                <line x1="80" y1="28.5" x2="80" y2="24.5" stroke="#2B1E19" strokeWidth="1.1" strokeLinecap="round" />
                <line x1="84" y1="30" x2="85" y2="26" stroke="#2B1E19" strokeWidth="1.1" strokeLinecap="round" />

                {/* Nose, mouth, whiskers */}
                <polygon points="68,37 66,35 70,35" fill="#2B1E19" />
                <path d="M 68 37 L 68 39.5" stroke="#2B1E19" strokeWidth="1.4" strokeLinecap="round" />
                <path d="M 61 41 Q 65 43.5 68 39.5 Q 71 43.5 75 41" stroke="#2B1E19" strokeWidth="1.6" fill="none" strokeLinecap="round" />
                <circle cx="58" cy="39" r="0.9" fill="#52433D" />
                <circle cx="78" cy="39" r="0.9" fill="#52433D" />
                <line x1="43" y1="37" x2="55" y2="38" stroke="#2B1E19" strokeWidth="1.2" strokeLinecap="round" />
                <line x1="41" y1="40" x2="54" y2="40" stroke="#2B1E19" strokeWidth="1.2" strokeLinecap="round" />
                <line x1="44" y1="43" x2="55" y2="42" stroke="#2B1E19" strokeWidth="1.2" strokeLinecap="round" />
                <line x1="81" y1="38" x2="93" y2="37" stroke="#2B1E19" strokeWidth="1.2" strokeLinecap="round" />
                <line x1="82" y1="40" x2="95" y2="40" stroke="#2B1E19" strokeWidth="1.2" strokeLinecap="round" />
                <line x1="81" y1="42" x2="92" y2="43" stroke="#2B1E19" strokeWidth="1.2" strokeLinecap="round" />
              </g>
            </svg>
          </div>
        )}

        {/* ==========================================
            2. 100 KM/H TURBO SPRINT - ANIME INTENSITY
           ========================================== */}
        {mode === 'sprint' && (
          <div className="relative w-44 h-40 flex items-center justify-center overflow-visible">
            <svg viewBox="0 0 170 130" className="w-44 h-40 overflow-visible filter drop-shadow-md">
              {/* Many Speed Lines (anime-style) */}
              <line x1="50" y1="25" x2="5" y2="25" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" className="tg-sprint-line-1" />
              <line x1="55" y1="40" x2="10" y2="40" stroke="#FBBF24" strokeWidth="2.5" strokeLinecap="round" className="tg-sprint-line-2" />
              <line x1="48" y1="55" x2="8" y2="55" stroke="#F97316" strokeWidth="2.5" strokeLinecap="round" className="tg-sprint-line-3" />
              <line x1="52" y1="70" x2="12" y2="70" stroke="#EAB308" strokeWidth="2" strokeLinecap="round" className="tg-sprint-line-4" />
              <line x1="45" y1="85" x2="6" y2="85" stroke="#FB923C" strokeWidth="3" strokeLinecap="round" className="tg-sprint-line-5" />
              <line x1="58" y1="95" x2="15" y2="95" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" className="tg-sprint-line-1" />

              {/* Dust Clouds */}
              <g className="tg-sprint-dust-1"><circle cx="45" cy="102" r="10" fill="#E8DFD5" /><circle cx="38" cy="106" r="7" fill="#D5C5B5" /></g>
              <g className="tg-sprint-dust-2"><circle cx="30" cy="98" r="11" fill="#F0E8DE" /><circle cx="22" cy="102" r="8" fill="#DECFC2" /></g>
              <g className="tg-sprint-dust-3"><circle cx="50" cy="108" r="8" fill="#E0D5C8" /><circle cx="42" cy="112" r="6" fill="#D0C0B0" /></g>

              {/* Sweat Drops */}
              <path d="M 82 24 Q 78 20 82 16 Q 86 20 82 24 Z" fill="#60A5FA" className="tg-sprint-sweat-1" />
              <path d="M 76 30 Q 72 26 76 22 Q 80 26 76 30 Z" fill="#93C5FD" className="tg-sprint-sweat-2" />

              {/* Leg Motion Blur area */}
              <g className="tg-sprint-legs" style={{ transformOrigin: '80px 85px' }}>
                <ellipse cx="80" cy="90" rx="22" ry="18" fill="#FEFCE8" stroke="#2B1E19" strokeWidth="1.5" opacity="0.7" />
                <line x1="66" y1="85" x2="60" y2="105" stroke="#2B1E19" strokeWidth="4" strokeLinecap="round" opacity="0.5" />
                <line x1="72" y1="82" x2="92" y2="102" stroke="#2B1E19" strokeWidth="4" strokeLinecap="round" opacity="0.5" />
                <line x1="78" y1="88" x2="66" y2="108" stroke="#2B1E19" strokeWidth="3.5" strokeLinecap="round" opacity="0.4" />
                <line x1="84" y1="84" x2="96" y2="98" stroke="#2B1E19" strokeWidth="3.5" strokeLinecap="round" opacity="0.4" />
                <ellipse cx="62" cy="106" rx="5" ry="3.5" fill="#FFFFFF" stroke="#2B1E19" strokeWidth="1" opacity="0.6" />
                <ellipse cx="94" cy="100" rx="5" ry="3.5" fill="#FFFFFF" stroke="#2B1E19" strokeWidth="1" opacity="0.6" />
              </g>

              {/* Body + Head (Intense shake) */}
              <g className="tg-sprint-shake">
                {/* Tail flying */}
                <circle cx="52" cy="62" r="8.5" fill="#FFFFFF" stroke="#2B1E19" strokeWidth="1.8" />

                {/* Torso leaning forward */}
                <path d="M 56 68 C 58 52 80 46 96 52 C 110 58 106 78 94 82 C 78 86 54 84 56 68 Z" fill="#FFFFFF" stroke="#2B1E19" strokeWidth="2.2" />

                {/* Back arm */}
                <path d="M 82 56 L 68 62 L 56 54" stroke="#2B1E19" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                <path d="M 82 56 L 68 62 L 56 54" stroke="#E8E0D8" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />

                {/* Collar, coin */}
                <path d="M 92 48 Q 104 47 114 53" stroke="#DC2626" strokeWidth="4.5" strokeLinecap="round" fill="none" />
                <ellipse cx="84" cy="64" rx="9.5" ry="12.5" transform="rotate(-30 84 64)" fill="#FBBF24" stroke="#B45309" strokeWidth="1.5" />
                <text x="83" y="66" textAnchor="middle" fill="#1C1917" fontSize="5.5" fontWeight="900" transform="rotate(-30 83 66)">千万両</text>
                <circle cx="104" cy="53" r="5" fill="#FBBF24" stroke="#D97706" strokeWidth="1.3" />

                {/* Head */}
                <path d="M 92 30 L 76 18 Q 88 20 100 28 Z" fill="#FFFFFF" stroke="#2B1E19" strokeWidth="2" />
                <path d="M 90 28 L 80 20 Q 88 22 96 28 Z" fill="#DC2626" />
                <path d="M 114 28 Q 124 18 134 15 L 124 32 Z" fill="#FFFFFF" stroke="#2B1E19" strokeWidth="2" />
                <path d="M 116 28 Q 124 20 130 17 L 124 30 Z" fill="#DC2626" />
                <ellipse cx="112" cy="20" rx="7" ry="4" fill="#B91C1C" />
                <ellipse cx="112" cy="38" rx="24" ry="18" fill="#FFFFFF" stroke="#2B1E19" strokeWidth="2.2" />

                {/* Determined eyes */}
                <path d="M 103 35 Q 110 30 116 36 Q 110 40 103 35 Z" fill="#2B2D42" stroke="#1A1C2E" strokeWidth="1.6" />
                <ellipse cx="110" cy="35.5" rx="3" ry="3.5" fill="#1E202C" />
                <ellipse cx="108.5" cy="34" rx="1.3" ry="1" fill="white" opacity="0.8" />
                <path d="M 121 37 Q 126 33 131 38 Q 126 41 121 37 Z" fill="#2B2D42" stroke="#1A1C2E" strokeWidth="1.6" />
                <ellipse cx="126" cy="37" rx="2.5" ry="3" fill="#1E202C" />
                <ellipse cx="124.5" cy="35.5" rx="1.3" ry="1" fill="white" opacity="0.8" />

                {/* Determined brows */}
                <path d="M 104 31 L 115 29" stroke="#2B1E19" strokeWidth="2.2" strokeLinecap="round" />
                <path d="M 121 30 L 130 32" stroke="#2B1E19" strokeWidth="2.2" strokeLinecap="round" />

                {/* Nose, gritted teeth mouth */}
                <polygon points="120,41 118,39 122,39" fill="#2B1E19" />
                <path d="M 115 44 Q 120 47 125 44" stroke="#2B1E19" strokeWidth="1.6" fill="#7F1D1D" strokeLinecap="round" />
                <rect x="117" y="44" width="2.5" height="2" rx="0.5" fill="#FFFFFF" />
                <rect x="120.5" y="44" width="2.5" height="2" rx="0.5" fill="#FFFFFF" />

                {/* Whiskers blown by wind */}
                <line x1="124" y1="40" x2="140" y2="38" stroke="#2B1E19" strokeWidth="1.3" strokeLinecap="round" />
                <line x1="124" y1="42" x2="142" y2="42" stroke="#2B1E19" strokeWidth="1.3" strokeLinecap="round" />

                {/* Front arm pumping */}
                <path d="M 104 58 L 118 64 L 132 56" stroke="#2B1E19" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                <path d="M 104 58 L 118 64 L 132 56" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              </g>

              {/* 100 km/h Badge */}
              <g className="tg-sprint-glow" style={{ borderRadius: '6px' }}>
                <rect x="14" y="14" width="52" height="18" rx="5" fill="#DC2626" stroke="#991B1B" strokeWidth="1" />
                <text x="40" y="27" textAnchor="middle" fill="white" fontSize="11" fontWeight="900" fontStyle="italic">100 km/h!</text>
              </g>
            </svg>
          </div>
        )}

        {/* ==========================================
            3. PEEK AROUND WALL - DRAMATIC ANIME PEEK
           ========================================== */}
        {mode === 'peek' && (
          <div className="relative w-36 h-40 flex items-end justify-center overflow-hidden">
            <svg viewBox="0 0 130 150" className="w-36 h-40 overflow-visible filter drop-shadow-md">
              {/* Floor */}
              <rect x="0" y="130" width="130" height="20" fill="#C4A882" />
              {/* Wall */}
              <rect x="0" y="0" width="50" height="140" fill="#D9CEC3" stroke="#B8A89A" strokeWidth="1.5" />
              <line x1="50" y1="0" x2="50" y2="140" stroke="#8C796B" strokeWidth="2.5" />
              {/* Wall shadow */}
              <rect x="50" y="0" width="8" height="140" fill="#00000010" />

              {/* Peeking Body - Full Dramatic Cycle */}
              <g className="tg-peek-cycle" style={{ transformOrigin: '50px 80px' }}>
                {/* Body */}
                <path d="M 50 65 Q 72 62 80 78 Q 86 95 72 104 Q 56 108 50 106 Z" fill="#FFFFFF" stroke="#2B1E19" strokeWidth="2" />

                {/* Standing foot */}
                <path d="M 58 102 L 60 125 Q 62 132 70 132 Q 76 132 75 125 L 72 104 Z" fill="#FFFFFF" stroke="#2B1E19" strokeWidth="1.8" />
                <ellipse cx="66" cy="130" rx="6" ry="3.5" fill="#FFFFFF" stroke="#2B1E19" strokeWidth="1" />
                <circle cx="63" cy="129" r="1.1" fill="#F472B6" /><circle cx="66.5" cy="128" r="1.1" fill="#F472B6" /><circle cx="70" cy="129" r="1.1" fill="#F472B6" />

                {/* Paw on wall */}
                <ellipse cx="49" cy="78" rx="5" ry="4" fill="#FFFFFF" stroke="#2B1E19" strokeWidth="1.6" />
                <line x1="47" y1="76" x2="47" y2="80" stroke="#D1C4B8" strokeWidth="1" />
                <line x1="49.5" y1="75.5" x2="49.5" y2="79.5" stroke="#D1C4B8" strokeWidth="1" />

                {/* Collar & coin */}
                <path d="M 50 58 Q 62 61 72 58" stroke="#DC2626" strokeWidth="4.5" fill="none" />
                <circle cx="60" cy="62" r="4.5" fill="#FBBF24" stroke="#D97706" strokeWidth="1.3" />
                <ellipse cx="65" cy="78" rx="10" ry="13" fill="#FBBF24" stroke="#B45309" strokeWidth="1.5" />
                <text x="65" y="78" textAnchor="middle" fill="#1C1917" fontSize="5.5" fontWeight="900" dominantBaseline="middle">千万両</text>

                {/* Head */}
                <path d="M 76 26 Q 84 15 94 10 L 88 32 Z" fill="#FFFFFF" stroke="#2B1E19" strokeWidth="2" strokeLinejoin="round" />
                <path d="M 80 26 Q 86 19 91 15 L 88 30 Z" fill="#DC2626" />
                <path d="M 50 30 L 46 14 Q 54 18 62 26 Z" fill="#FFFFFF" stroke="#2B1E19" strokeWidth="2" strokeLinejoin="round" />
                <path d="M 51 27 L 48 17 Q 54 20 58 26 Z" fill="#DC2626" />
                <ellipse cx="68" cy="22" rx="6.5" ry="4" fill="#B91C1C" />
                <ellipse cx="68" cy="40" rx="24" ry="20" fill="#FFFFFF" stroke="#2B1E19" strokeWidth="2.2" />

                {/* Suspicious squinty eyes */}
                <path d="M 54 38 Q 60 33 66 39 Q 60 43 54 38 Z" fill="#2B2D42" stroke="#1A1C2E" strokeWidth="1.6" />
                <ellipse cx="60" cy="38" rx="3.2" ry="3.8" fill="#1E202C" />
                <ellipse cx="58.5" cy="36.5" rx="1.3" ry="1" fill="white" opacity="0.8" />
                <path d="M 74 39 Q 80 33 86 38 Q 80 43 74 39 Z" fill="#2B2D42" stroke="#1A1C2E" strokeWidth="1.6" />
                <ellipse cx="80" cy="38" rx="3.2" ry="3.8" fill="#1E202C" />
                <ellipse cx="78.5" cy="36.5" rx="1.3" ry="1" fill="white" opacity="0.8" />

                {/* Eye glint (suspicious flash) */}
                <circle cx="59" cy="37" r="1.5" fill="white" opacity="0" className="tg-peek-eye-glint" />
                <circle cx="79" cy="37" r="1.5" fill="white" opacity="0" className="tg-peek-eye-glint" />

                {/* Eyelashes */}
                <line x1="56" y1="35" x2="55" y2="31" stroke="#2B1E19" strokeWidth="1.1" strokeLinecap="round" />
                <line x1="60" y1="34" x2="60" y2="30" stroke="#2B1E19" strokeWidth="1.1" strokeLinecap="round" />
                <line x1="78" y1="35" x2="77" y2="31" stroke="#2B1E19" strokeWidth="1.1" strokeLinecap="round" />
                <line x1="82" y1="34.5" x2="82" y2="30.5" stroke="#2B1E19" strokeWidth="1.1" strokeLinecap="round" />

                {/* Nose & suspicious mouth */}
                <polygon points="69,43 67,41 71,41" fill="#2B1E19" />
                <path d="M 69 43 L 69 45" stroke="#2B1E19" strokeWidth="1.3" strokeLinecap="round" />
                <path d="M 63 46.5 Q 66 48.5 69 45 Q 72 48.5 75 46.5" stroke="#2B1E19" strokeWidth="1.5" fill="none" strokeLinecap="round" />

                {/* Whiskers */}
                <line x1="78" y1="43" x2="92" y2="42" stroke="#2B1E19" strokeWidth="1.2" strokeLinecap="round" />
                <line x1="79" y1="45.5" x2="93" y2="45.5" stroke="#2B1E19" strokeWidth="1.2" strokeLinecap="round" />
                <line x1="78" y1="48" x2="91" y2="49" stroke="#2B1E19" strokeWidth="1.2" strokeLinecap="round" />
              </g>
            </svg>
          </div>
        )}
      </div>

      {/* Label */}
      <div className="text-center mt-0.5">
        <span className="text-[9px] font-extrabold text-[#755949] tracking-tight">
          Turbo Granny • {
            mode === 'sitting' ? 'Swinging Legs 🪑' :
            mode === 'sprint' ? '100 km/h Sprint! ⚡' : 'Wall Peek 👀'
          }
        </span>
      </div>
    </div>
  );
}
