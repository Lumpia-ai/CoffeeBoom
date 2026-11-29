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
  // 'sitting' | 'sprint' | 'lounge' | 'peek'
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
        className="fixed bottom-2 left-2 z-30 bg-[#26150F] text-amber-300 text-[10px] font-bold px-2.5 py-1 rounded-full shadow-lg border border-amber-500/50 hover:scale-105 active:scale-95 transition-all flex items-center gap-1.5"
        title="Summon Turbo Granny"
      >
        <span>🐱💨</span>
        <span>Turbo Granny</span>
      </button>
    );
  }

  return (
    <div className="relative select-none flex flex-col items-center">
      {/* CSS Animations */}
      <style>{`
        @keyframes replicaSwingBob {
          0% { transform: translateY(0px) rotate(0deg); }
          25% { transform: translateY(-3px) rotate(-1.5deg); }
          50% { transform: translateY(1px) rotate(1.5deg); }
          75% { transform: translateY(-2px) rotate(-1deg); }
          100% { transform: translateY(0px) rotate(0deg); }
        }
        @keyframes replicaSprintPulse {
          0% { transform: translateY(0px) translateX(0px) rotate(0deg); }
          25% { transform: translateY(-4px) translateX(2px) rotate(-2deg); }
          50% { transform: translateY(2px) translateX(0px) rotate(2deg); }
          75% { transform: translateY(-3px) translateX(1px) rotate(-1deg); }
          100% { transform: translateY(0px) translateX(0px) rotate(0deg); }
        }
        @keyframes replicaLoungeSway {
          0% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-3px) rotate(2deg); }
          100% { transform: translateY(0px) rotate(0deg); }
        }
        @keyframes replicaPeekNod {
          0% { transform: translateX(0px) rotate(0deg); }
          50% { transform: translateX(5px) rotate(2deg); }
          100% { transform: translateX(0px) rotate(0deg); }
        }
        @keyframes replicaSpeedLine {
          0% { transform: translateX(20px); opacity: 0; }
          50% { opacity: 0.9; }
          100% { transform: translateX(-40px); opacity: 0; }
        }
        @keyframes replicaDustPuff {
          0% { transform: scale(0.3) translateX(0px); opacity: 0.9; }
          100% { transform: scale(1.6) translateX(-28px); opacity: 0; }
        }
        .anim-sitting-swing {
          animation: replicaSwingBob 2.2s ease-in-out infinite;
        }
        .anim-sprint-run {
          animation: replicaSprintPulse 0.16s linear infinite;
        }
        .anim-lounge-float {
          animation: replicaLoungeSway 2.6s ease-in-out infinite;
        }
        .anim-peek-sway {
          animation: replicaPeekNod 3s ease-in-out infinite;
        }
        .anim-spd-1 { animation: replicaSpeedLine 0.22s linear infinite; }
        .anim-spd-2 { animation: replicaSpeedLine 0.18s linear infinite 0.08s; }
        .anim-dst-1 { animation: replicaDustPuff 0.3s ease-out infinite; }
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
      <div className="flex items-center justify-between w-full max-w-[210px] mb-1 px-1">
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar py-0.5">
          <button
            onClick={() => {
              sound.playTap();
              setMode('sitting');
            }}
            className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded-md transition-all whitespace-nowrap shadow-2xs border ${
              mode === 'sitting'
                ? 'bg-[#3E2419] text-amber-200 border-[#694332]'
                : 'bg-[#EFE8DF] text-[#63483A] border-[#D9CEBF] hover:bg-[#E5DBCF]'
            }`}
            title="Sitting while swinging legs on counter"
          >
            🪑 Swing
          </button>

          <button
            onClick={() => {
              sound.playTap();
              setMode('sprint');
            }}
            className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded-md transition-all whitespace-nowrap shadow-2xs border ${
              mode === 'sprint'
                ? 'bg-amber-600 text-white border-amber-700 animate-pulse'
                : 'bg-[#EFE8DF] text-[#63483A] border-[#D9CEBF] hover:bg-[#E5DBCF]'
            }`}
            title="100 km/h Turbo Sprint"
          >
            ⚡ 100km/h
          </button>

          <button
            onClick={() => {
              sound.playTap();
              setMode('lounge');
            }}
            className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded-md transition-all whitespace-nowrap shadow-2xs border ${
              mode === 'lounge'
                ? 'bg-[#8D5B4C] text-white border-[#A67C52]'
                : 'bg-[#EFE8DF] text-[#63483A] border-[#D9CEBF] hover:bg-[#E5DBCF]'
            }`}
            title="SunrisePop 3D Lounge Figurine"
          >
            🛋️ Lounge
          </button>

          <button
            onClick={() => {
              sound.playTap();
              setMode('peek');
            }}
            className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded-md transition-all whitespace-nowrap shadow-2xs border ${
              mode === 'peek'
                ? 'bg-emerald-700 text-white border-emerald-800'
                : 'bg-[#EFE8DF] text-[#63483A] border-[#D9CEBF] hover:bg-[#E5DBCF]'
            }`}
            title="Anime Wall Peek"
          >
            👀 Peek
          </button>
        </div>

        <button
          onClick={() => setIsMinimized(true)}
          className="text-[9px] text-[#A69182] hover:text-[#3E2419] px-1 py-0.5 rounded hover:bg-[#EFE8DF] shrink-0"
          title="Minimize Turbo Granny"
        >
          ✕
        </button>
      </div>

      {/* Turbo Granny Replicated Replica Stage */}
      <div
        onClick={handleClickGranny}
        className="cursor-pointer relative flex items-end justify-center p-1 group"
        title="Tap Turbo Granny to hear her!"
      >
        {/* 1. SITTING ON COUNTER SWINGING LEGS (3D CERAMIC REPLICA) */}
        {mode === 'sitting' && (
          <div className="relative w-36 h-36 flex flex-col items-center justify-end">
            {/* Counter Ledge */}
            <div className="absolute bottom-2 w-32 h-2.5 bg-[#D2C3B4] rounded-full border border-[#BFAFA0] shadow-xs z-10">
              <div className="w-full h-0.5 bg-white/50 rounded-full"></div>
            </div>

            <div className="anim-sitting-swing z-20 relative w-32 h-36 flex items-center justify-center">
              <img
                src="/turbo_granny_3d_sitting.png"
                alt="Turbo Granny 3D Sitting & Swinging Legs"
                className="w-full h-full object-contain filter drop-shadow-lg group-hover:scale-105 transition-transform"
              />
            </div>
          </div>
        )}

        {/* 2. 100 KM/H TURBO SPRINT (3D HIGH-SPEED REPLICA) */}
        {mode === 'sprint' && (
          <div className="relative w-40 h-36 flex items-center justify-center overflow-visible">
            {/* Speed Lines */}
            <div className="absolute left-1 top-6 w-14 h-0.5 bg-amber-400 rounded-full anim-spd-1"></div>
            <div className="absolute left-3 top-14 w-18 h-0.5 bg-amber-500 rounded-full anim-spd-2"></div>
            <div className="absolute left-2 top-24 w-12 h-0.5 bg-orange-400 rounded-full anim-spd-1"></div>

            {/* Dust Smoke Puff */}
            <div className="absolute left-6 bottom-4 w-5 h-5 rounded-full bg-[#E5D7CB] anim-dst-1"></div>

            {/* 100 km/h Badge */}
            <div className="absolute top-1 left-2 bg-rose-600 text-white text-[9px] font-black italic px-2 py-0.2 rounded-md shadow-xs animate-bounce z-30">
              100 km/h!
            </div>

            <div className="anim-sprint-run z-20 relative w-36 h-36 flex items-center justify-center">
              <img
                src="/turbo_granny_3d_sprint.png"
                alt="Turbo Granny 100km/h Turbo Sprint"
                className="w-full h-full object-contain filter drop-shadow-lg"
              />
            </div>
          </div>
        )}

        {/* 3. COUNTER LOUNGE FIGURINE (SUNRISEPOP 3D FIGURINE REPLICA) */}
        {mode === 'lounge' && (
          <div className="relative w-36 h-36 flex flex-col items-center justify-center">
            <div className="anim-lounge-float relative w-32 h-32 rounded-2xl overflow-hidden border border-[#D5C6B7] shadow-md bg-stone-900/10 flex items-center justify-center">
              <img
                src="/turbo_granny_lounging.jpg"
                alt="Turbo Granny SunrisePop Figurine"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
              />
              <div className="absolute bottom-1 right-1.5 bg-amber-500/90 text-stone-900 font-extrabold text-[8px] px-1.5 py-0.2 rounded">
                SunrisePop 3D
              </div>
            </div>
          </div>
        )}

        {/* 4. HALLWAY WALL PEEK (ANIME SCREENSHOT REPLICA) */}
        {mode === 'peek' && (
          <div className="relative w-36 h-36 flex flex-col items-center justify-center">
            <div className="anim-peek-sway relative w-32 h-32 rounded-2xl overflow-hidden border border-[#D5C6B7] shadow-md flex items-center justify-center bg-stone-900/10">
              <img
                src="/turbo_granny_peek_anime.png"
                alt="Turbo Granny Anime Wall Peek"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
              />
              <div className="absolute bottom-1 right-1.5 bg-emerald-700/90 text-white font-extrabold text-[8px] px-1.5 py-0.2 rounded">
                Anime Cut
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Label */}
      <div className="text-center mt-1">
        <span className="text-[9px] font-extrabold text-[#755949] tracking-tight">
          Turbo Granny • {
            mode === 'sitting' ? '3D Swinging Legs 🪑' :
            mode === 'sprint' ? '100 km/h Sprint ⚡' :
            mode === 'lounge' ? 'Counter Lounge Figurine 🛋️' : 'Wall Peek Anime 👀'
          }
        </span>
      </div>
    </div>
  );
}
