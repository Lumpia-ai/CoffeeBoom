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

export default function TurboGranny({ defaultMode = 'sitting', size = 'normal' }) {
  // 'sitting' | 'running'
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
        className="fixed bottom-2 left-2 z-30 bg-[#2C1912] text-amber-300 text-[10px] font-bold px-2.5 py-1 rounded-full shadow-lg border border-amber-500/50 hover:scale-105 active:scale-95 transition-all flex items-center gap-1.5"
        title="Summon Turbo Granny (Maneki-Neko)"
      >
        <span>🐱💨</span>
        <span>Turbo Granny</span>
      </button>
    );
  }

  const isMini = size === 'mini';

  return (
    <div className="relative select-none flex flex-col items-center">
      {/* CSS Keyframes for Cat Turbo Granny */}
      <style>{`
        @keyframes catLegSwingL {
          0% { transform: rotate(-32deg); }
          50% { transform: rotate(34deg); }
          100% { transform: rotate(-32deg); }
        }
        @keyframes catLegSwingR {
          0% { transform: rotate(32deg); }
          50% { transform: rotate(-30deg); }
          100% { transform: rotate(32deg); }
        }
        @keyframes catBodyBob {
          0% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-3px) rotate(1.5deg); }
          100% { transform: translateY(0px) rotate(0deg); }
        }
        @keyframes catSprintBody {
          0% { transform: translateY(0px) rotate(18deg); }
          25% { transform: translateY(-5px) rotate(16deg); }
          50% { transform: translateY(2px) rotate(20deg); }
          75% { transform: translateY(-4px) rotate(17deg); }
          100% { transform: translateY(0px) rotate(18deg); }
        }
        @keyframes catSprintLegL {
          0% { transform: rotate(-60deg); }
          50% { transform: rotate(60deg); }
          100% { transform: rotate(-60deg); }
        }
        @keyframes catSprintLegR {
          0% { transform: rotate(60deg); }
          50% { transform: rotate(-60deg); }
          100% { transform: rotate(60deg); }
        }
        @keyframes catDustPuff {
          0% { transform: scale(0.3) translateX(0px); opacity: 0.9; }
          100% { transform: scale(1.5) translateX(-28px); opacity: 0; }
        }
        @keyframes catSpeedLine {
          0% { transform: translateX(15px); opacity: 0; }
          50% { opacity: 0.9; }
          100% { transform: translateX(-35px); opacity: 0; }
        }
        .cat-swing-left {
          transform-origin: 50% 8%;
          animation: catLegSwingL 1.25s ease-in-out infinite;
        }
        .cat-swing-right {
          transform-origin: 50% 8%;
          animation: catLegSwingR 1.25s ease-in-out infinite;
        }
        .cat-body-bob {
          animation: catBodyBob 2.4s ease-in-out infinite;
        }
        .cat-sprint-body {
          animation: catSprintBody 0.16s linear infinite;
        }
        .cat-sprint-leg-l {
          transform-origin: 50% 8%;
          animation: catSprintLegL 0.14s linear infinite;
        }
        .cat-sprint-leg-r {
          transform-origin: 50% 8%;
          animation: catSprintLegR 0.14s linear infinite;
        }
        .cat-dust-1 {
          animation: catDustPuff 0.3s ease-out infinite;
        }
        .cat-dust-2 {
          animation: catDustPuff 0.35s ease-out infinite 0.15s;
        }
        .cat-spd-line-1 {
          animation: catSpeedLine 0.22s linear infinite;
        }
        .cat-spd-line-2 {
          animation: catSpeedLine 0.18s linear infinite 0.08s;
        }
      `}</style>

      {/* Speech Bubble */}
      {showQuote && (
        <div className="absolute -top-12 z-40 bg-[#2D1B15] text-amber-100 text-[11px] font-bold px-3 py-1.5 rounded-xl shadow-xl border border-amber-500/40 whitespace-nowrap animate-in fade-in zoom-in-95 duration-150 flex items-center gap-1.5 pointer-events-none">
          <span className="text-amber-400">💬</span>
          <span>{QUOTES[quoteIndex]}</span>
          <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#2D1B15] border-b border-r border-amber-500/40 rotate-45"></div>
        </div>
      )}

      {/* Mode Controls Bar */}
      <div className="flex items-center justify-between w-full max-w-[190px] mb-1.5 px-1">
        <button
          onClick={() => {
            sound.playTap();
            setMode(mode === 'sitting' ? 'running' : 'sitting');
          }}
          className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full transition-all flex items-center gap-1 shadow-2xs border ${
            mode === 'running'
              ? 'bg-amber-600 text-white border-amber-700 animate-pulse'
              : 'bg-[#EFE8DF] text-[#63483A] border-[#D9CEBF] hover:bg-[#E5DBCF]'
          }`}
          title="Toggle between Sitting & 100km/h Running"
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
          title="Minimize Turbo Granny"
        >
          ✕
        </button>
      </div>

      {/* Turbo Granny Maneki-Neko Interactive Stage */}
      <div
        onClick={handleClickGranny}
        className="cursor-pointer relative flex flex-col items-center justify-end p-1 group"
        title="Tap Turbo Granny to hear her!"
      >
        {mode === 'sitting' ? (
          /* SITTING WHILE SWINGING HER LEGS */
          <div className="relative w-28 h-36 flex flex-col items-center justify-end">
            
            {/* Wooden Ledge under Granny */}
            <div className="absolute bottom-[28px] w-28 h-2.5 bg-[#D4C3B2] rounded-full border border-[#BFAEA0] shadow-xs z-10">
              <div className="w-full h-0.5 bg-white/40 rounded-full"></div>
            </div>

            {/* Left Swinging Leg */}
            <div
              className="absolute cat-swing-left z-0"
              style={{
                left: '25.6%',
                top: '58%',
                width: '20%',
                height: '24%',
              }}
            >
              <img
                src="/turbo_granny_leg_l.png"
                alt="Left Leg"
                className="w-full h-full object-contain filter drop-shadow-sm pointer-events-none"
              />
            </div>

            {/* Right Swinging Leg */}
            <div
              className="absolute cat-swing-right z-0"
              style={{
                left: '55.2%',
                top: '58%',
                width: '20%',
                height: '24%',
              }}
            >
              <img
                src="/turbo_granny_leg_r.png"
                alt="Right Leg"
                className="w-full h-full object-contain filter drop-shadow-sm pointer-events-none"
              />
            </div>

            {/* Cat Body (Perched, gently bobbing) */}
            <div className="cat-body-bob z-20 relative w-24 h-32 flex items-center justify-center">
              <img
                src="/turbo_granny_body.png"
                alt="Turbo Granny Maneki-Neko Body"
                className="w-full h-full object-contain filter drop-shadow-md pointer-events-none group-hover:scale-105 transition-transform"
              />
            </div>
          </div>
        ) : (
          /* RUNNING AT 100 KM/H (TURBO SPRINT) */
          <div className="relative w-36 h-36 flex items-center justify-center overflow-visible">
            
            {/* Speed Lines */}
            <div className="absolute left-1 top-6 w-12 h-0.5 bg-amber-400 rounded-full cat-spd-line-1"></div>
            <div className="absolute left-3 top-14 w-16 h-0.5 bg-amber-500 rounded-full cat-spd-line-2"></div>
            <div className="absolute left-2 top-22 w-10 h-0.5 bg-orange-400 rounded-full cat-spd-line-1"></div>

            {/* Dust Puffs */}
            <div className="absolute left-6 bottom-4 w-4 h-4 rounded-full bg-[#E5D7CB] cat-dust-1"></div>
            <div className="absolute left-3 bottom-6 w-3 h-3 rounded-full bg-[#D8C7B8] cat-dust-2"></div>

            {/* 100 km/h Badge */}
            <div className="absolute top-1 left-2 bg-rose-600 text-white text-[9px] font-black italic px-1.5 py-0.2 rounded-md shadow-xs animate-bounce z-30">
              100 km/h!
            </div>

            {/* Sprinting Left Leg */}
            <div
              className="absolute cat-sprint-leg-l z-10"
              style={{
                left: '32%',
                top: '56%',
                width: '18%',
                height: '22%',
              }}
            >
              <img
                src="/turbo_granny_leg_l.png"
                alt="Left Sprint Leg"
                className="w-full h-full object-contain filter drop-shadow-sm pointer-events-none"
              />
            </div>

            {/* Sprinting Right Leg */}
            <div
              className="absolute cat-sprint-leg-r z-10"
              style={{
                left: '52%',
                top: '56%',
                width: '18%',
                height: '22%',
              }}
            >
              <img
                src="/turbo_granny_leg_r.png"
                alt="Right Sprint Leg"
                className="w-full h-full object-contain filter drop-shadow-sm pointer-events-none"
              />
            </div>

            {/* Sprinting Body (tilted forward at high speed) */}
            <div className="cat-sprint-body z-20 relative w-24 h-32 flex items-center justify-center">
              <img
                src="/turbo_granny_body.png"
                alt="Turbo Granny Sprinting Body"
                className="w-full h-full object-contain filter drop-shadow-md pointer-events-none"
              />
            </div>
          </div>
        )}
      </div>

      {/* Label */}
      <div className="text-center mt-1">
        <span className="text-[9px] font-extrabold text-[#755949] tracking-tight">
          Turbo Granny (Maneki-Neko) {mode === 'sitting' ? '• Legs Swinging' : '• 100 km/h!'}
        </span>
      </div>
    </div>
  );
}
