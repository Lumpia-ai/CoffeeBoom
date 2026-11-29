import React, { useState, useEffect } from 'react';
import { Sparkles, Play, Pause, Zap, MessageCircle } from 'lucide-react';
import { sound } from '../utils/audio';

const QUOTES = [
  "100 km/h coffee delivery! Outta my way!",
  "Life happens, coffee helps! Don't slack off!",
  "Extra espresso, brat! Let's hit top speed!",
  "Swinging my legs while waiting for Camz to brew!",
  "I'm Turbo Granny! Can your caffeine keep up?",
  "Buzzer ready! Go get your Caramel Macchiato!"
];

export default function TurboGranny({ defaultMode = 'sitting' }) {
  // 'sitting' | 'running'
  const [mode, setMode] = useState(defaultMode);
  const [showQuote, setShowQuote] = useState(false);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [isMinimized, setIsMinimized] = useState(false);

  const handleClickGranny = () => {
    sound.playTap();
    // Advance quote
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
        onClick={() => {
          sound.playTap();
          setIsMinimized(false);
        }}
        className="fixed bottom-2 left-2 z-30 bg-[#3E2419] text-amber-200 text-[10px] font-bold px-2.5 py-1 rounded-full shadow-md border border-amber-500/40 hover:scale-105 active:scale-95 transition-all flex items-center gap-1"
        title="Summon Turbo Granny"
      >
        <span>👵💨</span>
        <span>Turbo Granny</span>
      </button>
    );
  }

  return (
    <div className="relative select-none group">
      {/* Speech Bubble */}
      {showQuote && (
        <div className="absolute -top-12 right-0 z-40 bg-white text-[#2D1E18] text-[11px] font-bold px-3 py-1.5 rounded-xl shadow-lg border border-[#D5C2B1] whitespace-nowrap animate-in fade-in zoom-in-95 duration-150 flex items-center gap-1.5 pointer-events-none">
          <span className="text-amber-600">💬</span>
          <span>{QUOTES[quoteIndex]}</span>
          {/* Arrow */}
          <div className="absolute -bottom-1.5 right-6 w-3 h-3 bg-white border-b border-r border-[#D5C2B1] rotate-45"></div>
        </div>
      )}

      {/* Mode Switcher Badges (Mini) */}
      <div className="flex items-center justify-end gap-1 mb-1">
        <button
          onClick={() => {
            sound.playTap();
            setMode(mode === 'sitting' ? 'running' : 'sitting');
          }}
          className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded-md transition-all flex items-center gap-0.5 shadow-2xs border ${
            mode === 'running'
              ? 'bg-amber-500 text-white border-amber-600 animate-pulse'
              : 'bg-[#EFE8DF] text-[#63483A] border-[#D9CEBF] hover:bg-[#E5DBCF]'
          }`}
          title="Toggle between Sitting & Running"
        >
          {mode === 'sitting' ? (
            <>
              <span>🪑 Swing Legs</span>
              <span className="text-[8px] text-[#8A7163]">→ ⚡ Run</span>
            </>
          ) : (
            <>
              <span>⚡ 100 km/h</span>
              <span className="text-[8px] text-amber-100">→ 🪑 Sit</span>
            </>
          )}
        </button>

        <button
          onClick={() => setIsMinimized(true)}
          className="text-[9px] text-[#A69182] hover:text-[#3E2419] px-1 py-0.5 rounded hover:bg-[#EFE8DF]"
          title="Hide Turbo Granny"
        >
          ✕
        </button>
      </div>

      {/* Turbo Granny SVG Character Container */}
      <div
        onClick={handleClickGranny}
        className="cursor-pointer relative flex justify-center items-end"
        title="Tap Turbo Granny to chat!"
      >
        {mode === 'sitting' ? (
          /* SITTING WHILE SWINGING HER LEGS */
          <div className="relative w-28 h-24 flex items-end justify-center">
            <svg
              viewBox="0 0 120 110"
              className="w-28 h-24 overflow-visible filter drop-shadow-sm"
            >
              <defs>
                <style>{`
                  @keyframes grannyLegSwingLeft {
                    0% { transform: rotate(-28deg); }
                    50% { transform: rotate(32deg); }
                    100% { transform: rotate(-28deg); }
                  }
                  @keyframes grannyLegSwingRight {
                    0% { transform: rotate(30deg); }
                    50% { transform: rotate(-26deg); }
                    100% { transform: rotate(30deg); }
                  }
                  @keyframes grannyHeadBob {
                    0% { transform: translateY(0px) rotate(0deg); }
                    50% { transform: translateY(-2px) rotate(1.5deg); }
                    100% { transform: translateY(0px) rotate(0deg); }
                  }
                  @keyframes grannyHairFlutter {
                    0% { transform: rotate(0deg); }
                    50% { transform: rotate(-4deg); }
                    100% { transform: rotate(0deg); }
                  }
                  .swing-left {
                    transform-origin: 52px 64px;
                    animation: grannyLegSwingLeft 1.2s ease-in-out infinite;
                  }
                  .swing-right {
                    transform-origin: 66px 64px;
                    animation: grannyLegSwingRight 1.2s ease-in-out infinite;
                  }
                  .head-bob {
                    transform-origin: 60px 42px;
                    animation: grannyHeadBob 2.4s ease-in-out infinite;
                  }
                  .hair-flutter {
                    transform-origin: 60px 22px;
                    animation: grannyHairFlutter 1.6s ease-in-out infinite;
                  }
                `}</style>
              </defs>

              {/* Ledge / Shelf under Granny */}
              <rect x="15" y="65" width="90" height="6" rx="3" fill="#D2C3B4" />
              <rect x="25" y="71" width="70" height="2" fill="#B5A190" opacity="0.6" />

              {/* LEFT SWINGING LEG */}
              <g className="swing-left">
                {/* Thigh & Calf */}
                <path d="M 50 64 L 46 86 L 55 86 L 56 64 Z" fill="#3A2722" />
                {/* White Tabi Sock */}
                <path d="M 45 86 L 43 96 L 56 96 L 55 86 Z" fill="#F8F8F8" stroke="#D1D5DB" strokeWidth="0.8" />
                {/* Red/Straw Zori Sandal */}
                <ellipse cx="48" cy="97" rx="7" ry="2.5" fill="#D97706" />
                <path d="M 44 95 Q 48 93 52 95" stroke="#DC2626" strokeWidth="1.2" fill="none" />
              </g>

              {/* RIGHT SWINGING LEG */}
              <g className="swing-right">
                {/* Thigh & Calf */}
                <path d="M 64 64 L 62 86 L 71 86 L 70 64 Z" fill="#2E1C18" />
                {/* White Tabi Sock */}
                <path d="M 61 86 L 59 96 L 72 96 L 71 86 Z" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="0.8" />
                {/* Red/Straw Zori Sandal */}
                <ellipse cx="64" cy="97" rx="7" ry="2.5" fill="#B45309" />
                <path d="M 60 95 Q 64 93 68 95" stroke="#DC2626" strokeWidth="1.2" fill="none" />
              </g>

              {/* TORSO / KIMONO */}
              {/* Back Robe */}
              <ellipse cx="60" cy="54" rx="19" ry="14" fill="#3E2419" />
              {/* Crossed Kimono Front */}
              <path d="M 44 48 L 60 65 L 76 48 Z" fill="#4E3125" />
              <path d="M 50 48 L 60 60 L 70 48" stroke="#FAF5EE" strokeWidth="2.5" fill="none" />
              {/* Obi Sash (Golden Amber) */}
              <rect x="44" y="58" width="32" height="7" rx="1.5" fill="#D97706" />
              <rect x="56" y="57" width="8" height="9" rx="1" fill="#B45309" />

              {/* ARMS RESTING ON LEDGE */}
              {/* Left Arm */}
              <path d="M 44 49 Q 34 56 36 65" stroke="#3E2419" strokeWidth="6" strokeLinecap="round" fill="none" />
              {/* Left Hand */}
              <ellipse cx="36" cy="65" rx="3.5" ry="3" fill="#F8D3B8" />
              {/* Right Arm */}
              <path d="M 76 49 Q 86 56 84 65" stroke="#3E2419" strokeWidth="6" strokeLinecap="round" fill="none" />
              {/* Right Hand */}
              <ellipse cx="84" cy="65" rx="3.5" ry="3" fill="#F8D3B8" />

              {/* HEAD & FACE (Animated Bob) */}
              <g className="head-bob">
                {/* Granny Bun Hair */}
                <ellipse cx="60" cy="17" rx="9" ry="8" fill="#9CA3AF" />
                <path d="M 58 12 Q 60 8 64 11" stroke="#E5E7EB" strokeWidth="1.5" fill="none" />
                {/* Hairpin / Kanzashi stick */}
                <line x1="50" y1="14" x2="72" y2="17" stroke="#DC2626" strokeWidth="2.2" strokeLinecap="round" />
                <circle cx="72" cy="17" r="2.5" fill="#FBBF24" />

                {/* Loose Hair Strands */}
                <path d="M 46 28 Q 42 34 44 42" stroke="#9CA3AF" strokeWidth="2" fill="none" />
                <path d="M 74 28 Q 78 34 76 42" stroke="#9CA3AF" strokeWidth="2" fill="none" />

                {/* Face Base */}
                <ellipse cx="60" cy="34" rx="15" ry="14" fill="#FCE7D6" />

                {/* Forehead Wrinkles */}
                <path d="M 53 26 Q 60 24 67 26" stroke="#E2BA9D" strokeWidth="1.2" strokeLinecap="round" fill="none" />
                <path d="M 55 29 Q 60 27 65 29" stroke="#E2BA9D" strokeWidth="1" strokeLinecap="round" fill="none" />

                {/* Traditional Japanese Headband (Hachimaki) */}
                <path d="M 45 27 Q 60 29 75 27" stroke="#DC2626" strokeWidth="3" fill="none" strokeLinecap="round" />
                {/* Headband knot on left */}
                <circle cx="45" cy="27" r="2" fill="#DC2626" />

                {/* Thick Playful Granny Eyebrows */}
                <path d="M 51 31 Q 55 28 58 31" stroke="#4B5563" strokeWidth="2.2" strokeLinecap="round" fill="none" />
                <path d="M 62 31 Q 65 28 69 31" stroke="#4B5563" strokeWidth="2.2" strokeLinecap="round" fill="none" />

                {/* Mischievous Squinty Eyes */}
                <path d="M 52 35 Q 55 33 58 35" stroke="#291812" strokeWidth="2" strokeLinecap="round" fill="none" />
                <path d="M 62 35 Q 65 33 68 35" stroke="#291812" strokeWidth="2" strokeLinecap="round" fill="none" />

                {/* Laugh Lines / Wrinkles */}
                <path d="M 50 37 Q 49 39 51 41" stroke="#E2BA9D" strokeWidth="1.2" fill="none" />
                <path d="M 70 37 Q 71 39 69 41" stroke="#E2BA9D" strokeWidth="1.2" fill="none" />

                {/* Cute Button/Hook Nose */}
                <path d="M 59 36 Q 62 39 59 40" stroke="#D7A482" strokeWidth="1.5" strokeLinecap="round" fill="none" />

                {/* Rosy Cheeks */}
                <ellipse cx="51" cy="38" rx="2.5" ry="1.5" fill="#F87171" opacity="0.5" />
                <ellipse cx="69" cy="38" rx="2.5" ry="1.5" fill="#F87171" opacity="0.5" />

                {/* Wide Mischievous Grin with cute tooth */}
                <path d="M 54 42 Q 60 48 66 42" stroke="#2D1A13" strokeWidth="1.8" fill="#991B1B" />
                {/* Little White Tooth */}
                <rect x="58" y="42" width="2.5" height="2" rx="0.5" fill="#FFFFFF" />
              </g>

              {/* Heart/Sparkle above when hovering */}
              <circle cx="78" cy="18" r="1.5" fill="#F59E0B" className="animate-ping" />
            </svg>
          </div>
        ) : (
          /* RUNNING AT 100 KM/H (TURBO SPRINT) */
          <div className="relative w-32 h-24 flex items-end justify-center overflow-visible">
            <svg
              viewBox="0 0 140 100"
              className="w-32 h-24 overflow-visible filter drop-shadow-md"
            >
              <defs>
                <style>{`
                  @keyframes turboSprint {
                    0% { transform: translateY(0px) rotate(0deg); }
                    25% { transform: translateY(-4px) rotate(-3deg); }
                    50% { transform: translateY(1px) rotate(2deg); }
                    75% { transform: translateY(-3px) rotate(-1deg); }
                    100% { transform: translateY(0px) rotate(0deg); }
                  }
                  @keyframes legCycleLeft {
                    0% { transform: rotate(-55deg); }
                    50% { transform: rotate(50deg); }
                    100% { transform: rotate(-55deg); }
                  }
                  @keyframes legCycleRight {
                    0% { transform: rotate(50deg); }
                    50% { transform: rotate(-55deg); }
                    100% { transform: rotate(50deg); }
                  }
                  @keyframes armPumpLeft {
                    0% { transform: rotate(-45deg); }
                    50% { transform: rotate(55deg); }
                    100% { transform: rotate(-45deg); }
                  }
                  @keyframes armPumpRight {
                    0% { transform: rotate(55deg); }
                    50% { transform: rotate(-45deg); }
                    100% { transform: rotate(55deg); }
                  }
                  @keyframes dustPuff {
                    0% { transform: scale(0.4) translateX(0px); opacity: 0.9; }
                    100% { transform: scale(1.4) translateX(-18px); opacity: 0; }
                  }
                  @keyframes speedLine {
                    0% { transform: translateX(10px); opacity: 0; }
                    50% { opacity: 0.8; }
                    100% { transform: translateX(-25px); opacity: 0; }
                  }
                  .sprint-body {
                    animation: turboSprint 0.18s linear infinite;
                  }
                  .leg-left {
                    transform-origin: 75px 65px;
                    animation: legCycleLeft 0.16s linear infinite;
                  }
                  .leg-right {
                    transform-origin: 75px 65px;
                    animation: legCycleRight 0.16s linear infinite;
                  }
                  .arm-left {
                    transform-origin: 85px 50px;
                    animation: armPumpLeft 0.16s linear infinite;
                  }
                  .arm-right {
                    transform-origin: 85px 50px;
                    animation: armPumpRight 0.16s linear infinite;
                  }
                  .dust-1 {
                    transform-origin: 40px 88px;
                    animation: dustPuff 0.3s ease-out infinite;
                  }
                  .dust-2 {
                    transform-origin: 30px 82px;
                    animation: dustPuff 0.35s ease-out infinite 0.15s;
                  }
                  .line-fast-1 {
                    animation: speedLine 0.25s linear infinite;
                  }
                  .line-fast-2 {
                    animation: speedLine 0.2s linear infinite 0.1s;
                  }
                `}</style>
              </defs>

              {/* Speed Lines */}
              <line x1="35" y1="35" x2="5" y2="35" stroke="#E5A65D" strokeWidth="2.5" strokeLinecap="round" className="line-fast-1" />
              <line x1="45" y1="52" x2="10" y2="52" stroke="#E5A65D" strokeWidth="2" strokeLinecap="round" className="line-fast-2" />
              <line x1="38" y1="68" x2="15" y2="68" stroke="#D49040" strokeWidth="2" strokeLinecap="round" className="line-fast-1" />

              {/* Dust Clouds at feet */}
              <g className="dust-1">
                <circle cx="45" cy="85" r="7" fill="#E8DFD5" />
                <circle cx="40" cy="88" r="5" fill="#D8C8B8" />
              </g>
              <g className="dust-2">
                <circle cx="32" cy="82" r="8" fill="#F0E8DE" />
                <circle cx="27" cy="84" r="6" fill="#DECFC2" />
              </g>

              {/* 100 km/h Badge */}
              <text x="22" y="24" fill="#DC2626" fontSize="9" fontWeight="900" fontStyle="italic">
                100 km/h!
              </text>

              {/* TURBO RUNNING LEGS (Rapid cycling) */}
              {/* Back Leg (Left) */}
              <g className="leg-left">
                <path d="M 75 65 L 60 78 L 74 92" stroke="#2B1813" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                <ellipse cx="74" cy="92" rx="5" ry="3" fill="#D97706" />
              </g>

              {/* Front Leg (Right) */}
              <g className="leg-right">
                <path d="M 75 65 L 94 76 L 82 92" stroke="#3E2419" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                <ellipse cx="82" cy="92" rx="5" ry="3" fill="#B45309" />
              </g>

              {/* SPRINTING BODY & HEAD */}
              <g className="sprint-body">
                {/* Back Arm */}
                <g className="arm-left">
                  <path d="M 85 50 L 68 54 L 56 46" stroke="#2B1813" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  <circle cx="56" cy="46" r="3.5" fill="#F8D3B8" />
                </g>

                {/* Torso tilted forward (extreme aerodynamic speed angle!) */}
                <path d="M 68 66 L 92 48 L 84 40 L 62 58 Z" fill="#3E2419" />
                {/* Obi */}
                <path d="M 66 64 L 78 55 L 75 51 L 63 60 Z" fill="#D97706" />

                {/* Headband Streamers flying behind in the wind */}
                <path d="M 94 30 Q 75 22 55 24" stroke="#DC2626" strokeWidth="3" fill="none" strokeLinecap="round" />
                <path d="M 92 32 Q 72 26 52 30" stroke="#B91C1C" strokeWidth="2.5" fill="none" strokeLinecap="round" />

                {/* Head thrust forward */}
                <ellipse cx="98" cy="36" rx="14" ry="13" fill="#FCE7D6" />

                {/* Hair in Bun swept back by high wind */}
                <ellipse cx="88" cy="28" rx="8" ry="7" fill="#9CA3AF" />
                <path d="M 80 26 Q 72 26 65 24" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" fill="none" />

                {/* Headband on forehead */}
                <path d="M 89 31 Q 101 32 109 38" stroke="#DC2626" strokeWidth="3.2" fill="none" strokeLinecap="round" />

                {/* Fierce Sprint Eyes & Wrinkles */}
                <path d="M 95 34 Q 99 32 103 35" stroke="#291812" strokeWidth="2.2" strokeLinecap="round" fill="none" />
                <path d="M 104 36 Q 107 34 110 38" stroke="#291812" strokeWidth="2.2" strokeLinecap="round" fill="none" />
                <path d="M 94 38 Q 93 40 95 42" stroke="#E2BA9D" strokeWidth="1.2" fill="none" />

                {/* Sweat Drop flying */}
                <path d="M 88 38 Q 84 39 88 41 Z" fill="#38BDF8" />

                {/* Determined open grin with teeth */}
                <path d="M 101 42 Q 108 45 106 48 Z" fill="#7F1D1D" stroke="#2D1A13" strokeWidth="1" />
                <rect x="102" y="42" width="3" height="2" fill="#FFFFFF" />

                {/* Front Arm Pumping Forward */}
                <g className="arm-right">
                  <path d="M 85 50 L 102 54 L 115 48" stroke="#3E2419" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  <circle cx="115" cy="48" r="3.5" fill="#F8D3B8" />
                </g>
              </g>
            </svg>
          </div>
        )}
      </div>

      <div className="text-center mt-0.5">
        <span className="text-[9px] font-bold text-[#8C7566] tracking-tight">
          Turbo Granny {mode === 'sitting' ? '• Legs Swinging' : '• 100 km/h!'}
        </span>
      </div>
    </div>
  );
}
