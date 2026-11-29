import React, { useState, useEffect } from 'react';
import { sound } from '../utils/audio';

const QUOTES = [
  "Gahahahaha! 100 km/h coffee delivery! Outta my way!",
  "Swinging my legs while waiting for Camz to brew!",
  "千万両 (10 Million Ryō)! Stop staring at my coin, brat!",
  "Life happens, coffee helps! Don't slack off!",
  "I'm Turbo Granny! Can your caffeine keep up with 100 km/h?",
  "Buzzer ready! Go get your Caramel Macchiato!"
];

export default function TurboGranny({ defaultMode = 'sitting' }) {
  // 'sitting' | 'running' | 'peeking'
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
        onClick={() => {
          sound.playTap();
          setIsMinimized(false);
        }}
        className="fixed bottom-2 left-2 z-30 bg-[#24140E] text-amber-300 text-[10px] font-bold px-2.5 py-1 rounded-full shadow-lg border border-amber-500/50 hover:scale-105 active:scale-95 transition-all flex items-center gap-1.5"
        title="Summon Turbo Granny"
      >
        <span>🐱💨</span>
        <span>Turbo Granny</span>
      </button>
    );
  }

  return (
    <div className="relative select-none flex flex-col items-center">
      {/* Dynamic Keyframes */}
      <style>{`
        @keyframes legSwingNear {
          0% { transform: rotate(-24deg); }
          50% { transform: rotate(28deg); }
          100% { transform: rotate(-24deg); }
        }
        @keyframes legSwingFar {
          0% { transform: rotate(26deg); }
          50% { transform: rotate(-22deg); }
          100% { transform: rotate(26deg); }
        }
        @keyframes catBodySittingBob {
          0% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-2px) rotate(1deg); }
          100% { transform: translateY(0px) rotate(0deg); }
        }
        @keyframes catSprintPose {
          0% { transform: translateY(0px) rotate(0deg); }
          25% { transform: translateY(-4px) rotate(-2deg); }
          50% { transform: translateY(2px) rotate(2deg); }
          75% { transform: translateY(-3px) rotate(-1deg); }
          100% { transform: translateY(0px) rotate(0deg); }
        }
        @keyframes catSprintLeg1 {
          0% { transform: rotate(-55deg); }
          50% { transform: rotate(50deg); }
          100% { transform: rotate(-55deg); }
        }
        @keyframes catSprintLeg2 {
          0% { transform: rotate(50deg); }
          50% { transform: rotate(-55deg); }
          100% { transform: rotate(50deg); }
        }
        @keyframes catDustSmoke {
          0% { transform: scale(0.3) translateX(0px); opacity: 0.9; }
          100% { transform: scale(1.6) translateX(-26px); opacity: 0; }
        }
        @keyframes catSpeedStreak {
          0% { transform: translateX(15px); opacity: 0; }
          50% { opacity: 0.9; }
          100% { transform: translateX(-35px); opacity: 0; }
        }
        @keyframes catPeekingPeek {
          0% { transform: translateX(0px) rotate(0deg); }
          40% { transform: translateX(8px) rotate(3deg); }
          70% { transform: translateX(3px) rotate(1deg); }
          100% { transform: translateX(0px) rotate(0deg); }
        }
        .anim-leg-near {
          transform-origin: 75px 82px;
          animation: legSwingNear 1.2s ease-in-out infinite;
        }
        .anim-leg-far {
          transform-origin: 52px 82px;
          animation: legSwingFar 1.2s ease-in-out infinite;
        }
        .anim-body-bob {
          transform-origin: 65px 75px;
          animation: catBodySittingBob 2.4s ease-in-out infinite;
        }
        .anim-sprint-body {
          animation: catSprintPose 0.16s linear infinite;
        }
        .anim-sprint-leg-1 {
          transform-origin: 65px 70px;
          animation: catSprintLeg1 0.14s linear infinite;
        }
        .anim-sprint-leg-2 {
          transform-origin: 65px 70px;
          animation: catSprintLeg2 0.14s linear infinite;
        }
        .anim-dust-1 { animation: catDustSmoke 0.28s ease-out infinite; }
        .anim-dust-2 { animation: catDustSmoke 0.32s ease-out infinite 0.14s; }
        .anim-streak-1 { animation: catSpeedStreak 0.22s linear infinite; }
        .anim-streak-2 { animation: catSpeedStreak 0.18s linear infinite 0.08s; }
        .anim-peeking { animation: catPeekingPeek 3s ease-in-out infinite; }
      `}</style>

      {/* Speech Bubble */}
      {showQuote && (
        <div className="absolute -top-12 z-40 bg-[#26150F] text-amber-100 text-[11px] font-bold px-3 py-1.5 rounded-xl shadow-xl border border-amber-500/50 whitespace-nowrap animate-in fade-in zoom-in-95 duration-150 flex items-center gap-1.5 pointer-events-none">
          <span className="text-amber-400">💬</span>
          <span>{QUOTES[quoteIndex]}</span>
          <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#26150F] border-b border-r border-amber-500/50 rotate-45"></div>
        </div>
      )}

      {/* Mode Controls Bar */}
      <div className="flex items-center justify-between w-full max-w-[200px] mb-1 px-1">
        <div className="flex items-center gap-1">
          <button
            onClick={() => {
              sound.playTap();
              setMode('sitting');
            }}
            className={`text-[9px] font-extrabold px-2 py-0.5 rounded-md transition-all shadow-2xs border ${
              mode === 'sitting'
                ? 'bg-[#3E2419] text-amber-200 border-[#694332]'
                : 'bg-[#EFE8DF] text-[#63483A] border-[#D9CEBF] hover:bg-[#E5DBCF]'
            }`}
            title="Sitting while swinging legs"
          >
            🪑 Swing
          </button>

          <button
            onClick={() => {
              sound.playTap();
              setMode('running');
            }}
            className={`text-[9px] font-extrabold px-2 py-0.5 rounded-md transition-all shadow-2xs border ${
              mode === 'running'
                ? 'bg-amber-600 text-white border-amber-700 animate-pulse'
                : 'bg-[#EFE8DF] text-[#63483A] border-[#D9CEBF] hover:bg-[#E5DBCF]'
            }`}
            title="100 km/h Turbo Run"
          >
            ⚡ 100km/h
          </button>

          <button
            onClick={() => {
              sound.playTap();
              setMode('peeking');
            }}
            className={`text-[9px] font-extrabold px-2 py-0.5 rounded-md transition-all shadow-2xs border ${
              mode === 'peeking'
                ? 'bg-emerald-700 text-white border-emerald-800'
                : 'bg-[#EFE8DF] text-[#63483A] border-[#D9CEBF] hover:bg-[#E5DBCF]'
            }`}
            title="Peeking around wall"
          >
            👀 Peek
          </button>
        </div>

        <button
          onClick={() => setIsMinimized(true)}
          className="text-[9px] text-[#A69182] hover:text-[#3E2419] px-1 py-0.5 rounded hover:bg-[#EFE8DF]"
          title="Minimize Turbo Granny"
        >
          ✕
        </button>
      </div>

      {/* Character Stage */}
      <div
        onClick={handleClickGranny}
        className="cursor-pointer relative flex items-end justify-center p-1 group"
        title="Tap Turbo Granny to hear her!"
      >
        {mode === 'sitting' && (
          /* ========================================================
             1. SITTING ON LEDGE & SWINGING HER LEGS (3/4 PERSPECTIVE)
             ======================================================== */
          <div className="relative w-32 h-36 flex items-end justify-center">
            <svg viewBox="0 0 130 140" className="w-32 h-36 overflow-visible filter drop-shadow-md">
              {/* Ledge / Counter top */}
              <rect x="10" y="85" width="110" height="9" rx="4.5" fill="#CBB6A4" stroke="#9E8775" strokeWidth="1" />
              <rect x="18" y="94" width="94" height="3" fill="#A89280" opacity="0.6" />

              {/* FAR SWINGING LEG (Left) */}
              <g className="anim-leg-far">
                {/* Leg Shaft */}
                <path d="M 48 80 L 46 106 Q 47 114 56 114 Q 63 113 61 106 L 59 80 Z" fill="#F0EBE5" stroke="#2B1E19" strokeWidth="1.6" strokeLinejoin="round" />
                {/* Foot Bottom with Pink Paw Pads */}
                <ellipse cx="54" cy="111" rx="5.5" ry="3.5" fill="#FFFFFF" />
                {/* Pink Toe Beans */}
                <circle cx="50.5" cy="110" r="1.1" fill="#F472B6" />
                <circle cx="54" cy="109" r="1.1" fill="#F472B6" />
                <circle cx="57.5" cy="110" r="1.1" fill="#F472B6" />
                <ellipse cx="54" cy="112.5" rx="2.5" ry="1.6" fill="#F472B6" />
              </g>

              {/* NEAR SWINGING LEG (Right) */}
              <g className="anim-leg-near">
                {/* Leg Shaft */}
                <path d="M 69 80 L 68 107 Q 69 116 79 116 Q 87 115 85 107 L 82 80 Z" fill="#FFFFFF" stroke="#2B1E19" strokeWidth="1.8" strokeLinejoin="round" />
                {/* Foot Bottom with Pink Paw Pads */}
                <ellipse cx="77" cy="112" rx="6" ry="4" fill="#FFFFFF" />
                {/* Pink Toe Beans */}
                <circle cx="73" cy="111" r="1.2" fill="#F472B6" />
                <circle cx="77" cy="110" r="1.2" fill="#F472B6" />
                <circle cx="81" cy="111" r="1.2" fill="#F472B6" />
                <ellipse cx="77" cy="113.8" rx="2.8" ry="1.8" fill="#F472B6" />
              </g>

              {/* BODY & HEAD (Bobbing softly on the ledge) */}
              <g className="anim-body-bob">
                {/* Round Fluffy Tail behind body */}
                <circle cx="34" cy="74" r="8.5" fill="#FFFFFF" stroke="#2B1E19" strokeWidth="1.8" />
                <path d="M 32 72 Q 35 70 38 73" stroke="#D1C4B8" strokeWidth="1.2" fill="none" />

                {/* Chubby White Pear Body */}
                <path d="M 38 72 C 36 84 46 88 66 88 C 86 88 94 84 92 70 C 90 56 82 48 66 48 C 50 48 40 56 38 72 Z" fill="#FFFFFF" stroke="#2B1E19" strokeWidth="2" />

                {/* Left Arm Resting on Ledge */}
                <path d="M 44 58 Q 36 70 42 78" stroke="#2B1E19" strokeWidth="6" strokeLinecap="round" fill="none" />
                <path d="M 44 58 Q 36 70 42 78" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" fill="none" />

                {/* Right Arm Resting on Ledge / Belly */}
                <path d="M 86 58 Q 94 70 88 78" stroke="#2B1E19" strokeWidth="6" strokeLinecap="round" fill="none" />
                <path d="M 86 58 Q 94 70 88 78" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" fill="none" />

                {/* Red Collar */}
                <path d="M 46 47 Q 66 52 84 47" stroke="#DC2626" strokeWidth="4.5" strokeLinecap="round" fill="none" />

                {/* Green Bib */}
                <path d="M 52 50 Q 65 57 78 50 Q 65 54 52 50 Z" fill="#16A34A" stroke="#15803D" strokeWidth="1" />

                {/* Gold Bell with slit and hole */}
                <circle cx="65" cy="53" r="5.5" fill="#FBBF24" stroke="#D97706" strokeWidth="1.4" />
                <line x1="61.5" y1="53" x2="68.5" y2="53" stroke="#92400E" strokeWidth="1" />
                <circle cx="65" cy="55.2" r="1.2" fill="#78350F" />

                {/* Gold Koban Coin: "千万両" */}
                <ellipse cx="65" cy="70" rx="14" ry="17" fill="#FBBF24" stroke="#B45309" strokeWidth="1.6" />
                <ellipse cx="65" cy="70" rx="12" ry="15" fill="none" stroke="#D97706" strokeWidth="0.8" opacity="0.6" />
                {/* Kanji text: 千万両 */}
                <text x="65" y="64" textAnchor="middle" fill="#1C1917" fontSize="6.5" fontWeight="900" fontFamily="sans-serif">千</text>
                <text x="65" y="72" textAnchor="middle" fill="#1C1917" fontSize="6.5" fontWeight="900" fontFamily="sans-serif">万</text>
                <text x="65" y="80" textAnchor="middle" fill="#1C1917" fontSize="6.5" fontWeight="900" fontFamily="sans-serif">両</text>

                {/* HEAD */}
                {/* Left Ear */}
                <path d="M 45 28 L 38 6 Q 48 10 57 20 Z" fill="#FFFFFF" stroke="#2B1E19" strokeWidth="2" strokeLinejoin="round" />
                {/* Left Inner Ear (Red) */}
                <path d="M 44 24 L 41 12 Q 47 15 52 20 Z" fill="#DC2626" />

                {/* Right Ear */}
                <path d="M 74 20 Q 83 10 93 6 L 86 28 Z" fill="#FFFFFF" stroke="#2B1E19" strokeWidth="2" strokeLinejoin="round" />
                {/* Right Inner Ear (Red) */}
                <path d="M 78 20 Q 84 15 90 12 L 87 24 Z" fill="#DC2626" />

                {/* Red Forehead Spot */}
                <ellipse cx="65" cy="15" rx="8" ry="4.5" fill="#B91C1C" />

                {/* Head Base */}
                <ellipse cx="65" cy="30" rx="27" ry="21" fill="#FFFFFF" stroke="#2B1E19" strokeWidth="2" />

                {/* Brow Furrows */}
                <path d="M 58 20 L 59 23" stroke="#2B1E19" strokeWidth="1.2" strokeLinecap="round" />
                <path d="M 72 20 L 71 23" stroke="#2B1E19" strokeWidth="1.2" strokeLinecap="round" />

                {/* Left Eye (Almond, Grumpy, 4 Eyelashes) */}
                <path d="M 47 28 Q 54 24 60 30 Q 53 34 47 28 Z" fill="#2B2D42" stroke="#1A1C2E" strokeWidth="1.5" />
                <ellipse cx="54" cy="28.5" rx="3.5" ry="4" fill="#1E202C" />
                {/* 4 Eyelashes on Left Eye */}
                <line x1="49" y1="26" x2="48" y2="23" stroke="#2B1E19" strokeWidth="1" strokeLinecap="round" />
                <line x1="52" y1="25" x2="52" y2="22" stroke="#2B1E19" strokeWidth="1" strokeLinecap="round" />
                <line x1="55" y1="25.5" x2="56" y2="22.5" stroke="#2B1E19" strokeWidth="1" strokeLinecap="round" />
                <line x1="58" y1="27" x2="60" y2="24" stroke="#2B1E19" strokeWidth="1" strokeLinecap="round" />

                {/* Right Eye (Almond, Grumpy, 4 Eyelashes) */}
                <path d="M 70 30 Q 76 24 83 28 Q 77 34 70 30 Z" fill="#2B2D42" stroke="#1A1C2E" strokeWidth="1.5" />
                <ellipse cx="76" cy="28.5" rx="3.5" ry="4" fill="#1E202C" />
                {/* 4 Eyelashes on Right Eye */}
                <line x1="72" y1="27" x2="70" y2="24" stroke="#2B1E19" strokeWidth="1" strokeLinecap="round" />
                <line x1="75" y1="25.5" x2="74" y2="22.5" stroke="#2B1E19" strokeWidth="1" strokeLinecap="round" />
                <line x1="78" y1="25" x2="78" y2="22" stroke="#2B1E19" strokeWidth="1" strokeLinecap="round" />
                <line x1="81" y1="26" x2="82" y2="23" stroke="#2B1E19" strokeWidth="1" strokeLinecap="round" />

                {/* Cute Black Cat Nose */}
                <polygon points="65,33 63.5,31.5 66.5,31.5" fill="#2B1E19" />

                {/* Smug Muzzle / W-shaped Lip */}
                <path d="M 65 33 L 65 35" stroke="#2B1E19" strokeWidth="1.4" strokeLinecap="round" />
                <path d="M 59 36 Q 62 38 65 35 Q 68 38 71 36" stroke="#2B1E19" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                {/* Chin crease */}
                <path d="M 62 41 Q 65 42 68 41" stroke="#D1C4B8" strokeWidth="1.2" fill="none" />

                {/* Whisker Dots */}
                <circle cx="56" cy="35" r="0.8" fill="#52433D" />
                <circle cx="74" cy="35" r="0.8" fill="#52433D" />

                {/* Whiskers (3 on each cheek) */}
                <line x1="42" y1="33" x2="53" y2="34" stroke="#2B1E19" strokeWidth="1.2" strokeLinecap="round" />
                <line x1="40" y1="36" x2="52" y2="36" stroke="#2B1E19" strokeWidth="1.2" strokeLinecap="round" />
                <line x1="43" y1="39" x2="53" y2="38" stroke="#2B1E19" strokeWidth="1.2" strokeLinecap="round" />

                <line x1="77" y1="34" x2="88" y2="33" stroke="#2B1E19" strokeWidth="1.2" strokeLinecap="round" />
                <line x1="78" y1="36" x2="90" y2="36" stroke="#2B1E19" strokeWidth="1.2" strokeLinecap="round" />
                <line x1="77" y1="38" x2="87" y2="39" stroke="#2B1E19" strokeWidth="1.2" strokeLinecap="round" />
              </g>
            </svg>
          </div>
        )}

        {mode === 'running' && (
          /* ========================================================
             2. 100 KM/H TURBO SPRINT (PROFILE SPRINT POSE)
             ======================================================== */
          <div className="relative w-36 h-36 flex items-end justify-center overflow-visible">
            <svg viewBox="0 0 150 120" className="w-36 h-36 overflow-visible filter drop-shadow-md">
              {/* Speed Lines */}
              <line x1="40" y1="35" x2="5" y2="35" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" className="anim-streak-1" />
              <line x1="50" y1="55" x2="15" y2="55" stroke="#EAB308" strokeWidth="2" strokeLinecap="round" className="anim-streak-2" />
              <line x1="42" y1="75" x2="10" y2="75" stroke="#F97316" strokeWidth="2.2" strokeLinecap="round" className="anim-streak-1" />

              {/* Dust Clouds behind running feet */}
              <g className="anim-dust-1">
                <circle cx="45" cy="98" r="8" fill="#E8DFD5" />
                <circle cx="38" cy="102" r="6" fill="#D5C5B5" />
              </g>
              <g className="anim-dust-2">
                <circle cx="30" cy="95" r="9" fill="#F0E8DE" />
                <circle cx="24" cy="98" r="7" fill="#DECFC2" />
              </g>

              {/* 100 km/h Badge */}
              <text x="20" y="24" fill="#DC2626" fontSize="10" fontWeight="900" fontStyle="italic">
                100 km/h!
              </text>

              {/* SPRINTING FAR LEG */}
              <g className="anim-sprint-leg-1">
                <path d="M 68 72 L 52 86 L 68 102" stroke="#2B1E19" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                <path d="M 68 72 L 52 86 L 68 102" stroke="#E2D9D0" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                {/* Paw */}
                <ellipse cx="68" cy="102" rx="5" ry="3.5" fill="#FFFFFF" stroke="#2B1E19" strokeWidth="1" />
                <circle cx="68" cy="102" r="1.5" fill="#F472B6" />
              </g>

              {/* SPRINTING NEAR LEG */}
              <g className="anim-sprint-leg-2">
                <path d="M 72 72 L 92 84 L 80 102" stroke="#2B1E19" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                <path d="M 72 72 L 92 84 L 80 102" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                {/* Paw */}
                <ellipse cx="80" cy="102" rx="5" ry="3.5" fill="#FFFFFF" stroke="#2B1E19" strokeWidth="1" />
                <circle cx="80" cy="102" r="1.5" fill="#F472B6" />
              </g>

              {/* SPRINTING BODY & HEAD (Aerodynamic forward thrust) */}
              <g className="anim-sprint-body">
                {/* Tail Flying Straight Behind */}
                <circle cx="48" cy="62" r="7.5" fill="#FFFFFF" stroke="#2B1E19" strokeWidth="1.8" />

                {/* Torso tilted forward at 30 degrees */}
                <path d="M 52 64 C 54 48 76 42 90 48 C 104 54 100 74 88 78 C 72 82 50 80 52 64 Z" fill="#FFFFFF" stroke="#2B1E19" strokeWidth="2" />

                {/* Pumping Back Arm */}
                <path d="M 76 54 L 62 60 L 52 52" stroke="#2B1E19" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                <path d="M 76 54 L 62 60 L 52 52" stroke="#E2D9D0" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />

                {/* Flying Red Collar */}
                <path d="M 85 45 Q 98 44 108 50" stroke="#DC2626" strokeWidth="4" strokeLinecap="round" fill="none" />
                {/* Coin Trailing Back in Wind */}
                <ellipse cx="78" cy="60" rx="9" ry="12" transform="rotate(-35 78 60)" fill="#FBBF24" stroke="#B45309" strokeWidth="1.4" />
                <text x="77" y="62" textAnchor="middle" fill="#1C1917" fontSize="5" fontWeight="900" transform="rotate(-35 77 62)">千万両</text>

                {/* Bell */}
                <circle cx="98" cy="50" r="4.5" fill="#FBBF24" stroke="#D97706" strokeWidth="1.2" />

                {/* Forward Head */}
                {/* Ears Pinned Back by Wind */}
                <path d="M 88 28 L 72 16 Q 84 18 95 24 Z" fill="#FFFFFF" stroke="#2B1E19" strokeWidth="1.8" />
                <path d="M 86 26 L 76 18 Q 84 20 91 24 Z" fill="#DC2626" />

                <path d="M 108 24 Q 118 16 128 14 L 118 28 Z" fill="#FFFFFF" stroke="#2B1E19" strokeWidth="1.8" />
                <path d="M 110 24 Q 118 18 124 16 L 118 26 Z" fill="#DC2626" />

                {/* Red Forehead Patch */}
                <ellipse cx="106" cy="18" rx="6" ry="3.5" fill="#B91C1C" />

                {/* Head Base */}
                <ellipse cx="106" cy="34" rx="22" ry="17" fill="#FFFFFF" stroke="#2B1E19" strokeWidth="2" />

                {/* Determined Eyes */}
                <path d="M 98 32 Q 104 28 110 33 Q 104 36 98 32 Z" fill="#2B2D42" stroke="#1A1C2E" strokeWidth="1.5" />
                <ellipse cx="104" cy="32" rx="2.5" ry="3" fill="#1E202C" />

                <path d="M 116 33 Q 120 30 124 34 Q 120 37 116 33 Z" fill="#2B2D42" stroke="#1A1C2E" strokeWidth="1.5" />
                <ellipse cx="120" cy="33" rx="2.5" ry="3" fill="#1E202C" />

                {/* Nose & Grumpy Smug Mouth */}
                <polygon points="115,37 113.5,35.5 116.5,35.5" fill="#2B1E19" />
                <path d="M 111 39 Q 115 42 119 39" stroke="#2B1E19" strokeWidth="1.4" fill="none" strokeLinecap="round" />

                {/* Wind Whiskers */}
                <line x1="118" y1="37" x2="132" y2="35" stroke="#2B1E19" strokeWidth="1.2" strokeLinecap="round" />
                <line x1="118" y1="39" x2="134" y2="39" stroke="#2B1E19" strokeWidth="1.2" strokeLinecap="round" />

                {/* Pumping Front Arm */}
                <path d="M 98 54 L 112 60 L 124 54" stroke="#2B1E19" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                <path d="M 98 54 L 112 60 L 124 54" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              </g>
            </svg>
          </div>
        )}

        {mode === 'peeking' && (
          /* ========================================================
             3. PEEKING AROUND THE WALL (MATCHING IMAGE 3!)
             ======================================================== */
          <div className="relative w-32 h-36 flex items-end justify-center">
            <svg viewBox="0 0 120 130" className="w-32 h-36 overflow-visible filter drop-shadow-md">
              {/* Wall Edge */}
              <rect x="0" y="10" width="45" height="115" fill="#D9CEC3" stroke="#B8A89A" strokeWidth="1.5" />
              <line x1="45" y1="10" x2="45" y2="125" stroke="#8C796B" strokeWidth="2" />

              {/* Peeking Granny Body coming out from behind the wall */}
              <g className="anim-peeking">
                {/* Chubby White Body Peeking */}
                <path d="M 45 60 Q 65 58 72 72 Q 78 88 64 96 Q 50 100 45 98 Z" fill="#FFFFFF" stroke="#2B1E19" strokeWidth="2" />

                {/* Standing Paw on Ground */}
                <path d="M 52 94 L 54 114 Q 55 120 62 120 Q 68 120 67 114 L 64 96 Z" fill="#FFFFFF" stroke="#2B1E19" strokeWidth="1.8" />

                {/* Front Paw Gripping the Wall Edge */}
                <ellipse cx="44" cy="72" rx="4.5" ry="3.5" fill="#FFFFFF" stroke="#2B1E19" strokeWidth="1.6" />
                <line x1="42" y1="70" x2="42" y2="74" stroke="#D1C4B8" strokeWidth="1" />

                {/* Red Collar & Gold Coin peeking */}
                <path d="M 45 52 Q 56 55 64 52" stroke="#DC2626" strokeWidth="4" fill="none" />
                <ellipse cx="58" cy="70" rx="9" ry="12" fill="#FBBF24" stroke="#B45309" strokeWidth="1.4" />
                <text x="58" y="72" textAnchor="middle" fill="#1C1917" fontSize="5" fontWeight="900">千万両</text>
                <circle cx="53" cy="56" r="4" fill="#FBBF24" stroke="#D97706" strokeWidth="1.2" />

                {/* Head Peeking Out */}
                {/* Right Ear */}
                <path d="M 68 22 Q 76 12 86 8 L 80 28 Z" fill="#FFFFFF" stroke="#2B1E19" strokeWidth="2" strokeLinejoin="round" />
                <path d="M 72 22 Q 78 16 83 14 L 80 26 Z" fill="#DC2626" />

                {/* Left Ear peeking */}
                <path d="M 46 25 L 42 12 Q 50 16 56 22 Z" fill="#FFFFFF" stroke="#2B1E19" strokeWidth="1.8" />
                <path d="M 46 22 L 44 15 Q 49 18 52 22 Z" fill="#DC2626" />

                {/* Red Forehead Spot */}
                <ellipse cx="62" cy="18" rx="6" ry="3.5" fill="#B91C1C" />

                {/* Head Base */}
                <ellipse cx="62" cy="34" rx="22" ry="18" fill="#FFFFFF" stroke="#2B1E19" strokeWidth="2" />

                {/* Suspicious Grumpy Eyes (Matching Image 3) */}
                <path d="M 48 32 Q 54 28 60 33 Q 54 36 48 32 Z" fill="#2B2D42" stroke="#1A1C2E" strokeWidth="1.5" />
                <ellipse cx="54" cy="32" rx="3" ry="3.5" fill="#1E202C" />

                <path d="M 68 33 Q 74 28 80 32 Q 74 36 68 33 Z" fill="#2B2D42" stroke="#1A1C2E" strokeWidth="1.5" />
                <ellipse cx="74" cy="32" rx="3" ry="3.5" fill="#1E202C" />

                {/* Eyelashes */}
                <line x1="50" y1="30" x2="49" y2="27" stroke="#2B1E19" strokeWidth="1" strokeLinecap="round" />
                <line x1="53" y1="29" x2="53" y2="26" stroke="#2B1E19" strokeWidth="1" strokeLinecap="round" />
                <line x1="72" y1="30" x2="71" y2="27" stroke="#2B1E19" strokeWidth="1" strokeLinecap="round" />
                <line x1="75" y1="29.5" x2="75" y2="26.5" stroke="#2B1E19" strokeWidth="1" strokeLinecap="round" />

                {/* Nose & Grumpy Mouth */}
                <polygon points="63,36 61.5,34.5 64.5,34.5" fill="#2B1E19" />
                <path d="M 63 36 L 63 38" stroke="#2B1E19" strokeWidth="1.2" strokeLinecap="round" />
                <path d="M 58 39 Q 61 41 63 38 Q 65 41 68 39" stroke="#2B1E19" strokeWidth="1.4" fill="none" strokeLinecap="round" />

                {/* Whiskers */}
                <line x1="72" y1="37" x2="84" y2="36" stroke="#2B1E19" strokeWidth="1.2" strokeLinecap="round" />
                <line x1="73" y1="39" x2="85" y2="39" stroke="#2B1E19" strokeWidth="1.2" strokeLinecap="round" />
                <line x1="72" y1="41" x2="83" y2="42" stroke="#2B1E19" strokeWidth="1.2" strokeLinecap="round" />
              </g>
            </svg>
          </div>
        )}
      </div>

      {/* Label */}
      <div className="text-center mt-0.5">
        <span className="text-[9px] font-extrabold text-[#755949] tracking-tight">
          Turbo Granny {mode === 'sitting' ? '• Legs Swinging 🪑' : mode === 'running' ? '• 100 km/h! ⚡' : '• Peeking 👀'}
        </span>
      </div>
    </div>
  );
}
