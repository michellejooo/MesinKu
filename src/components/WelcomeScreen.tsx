import React, { useEffect } from 'react';
import { ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

interface WelcomeScreenProps {
  onStart: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  // Automatically enter after 3.5 seconds opening animation sequence
  useEffect(() => {
    const timer = setTimeout(() => {
      onStart();
    }, 3500);

    return () => clearTimeout(timer);
  }, [onStart]);

  return (
    <div 
      onClick={onStart}
      className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center relative overflow-hidden select-none px-6 cursor-pointer"
      title="Klik di mana saja untuk langsung masuk"
    >
      {/* Ambient background glows */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.15, 0.35, 0.15]
        }}
        transition={{
          duration: 3.5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute w-[500px] h-[500px] bg-orange-600/30 rounded-full blur-[120px] pointer-events-none"
      />
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.1, 0.3, 0.1]
        }}
        transition={{
          duration: 3.5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute w-[400px] h-[400px] bg-amber-500/20 rounded-full blur-[100px] pointer-events-none -bottom-20 -right-20"
      />

      {/* Subtle grid pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#ea580c_1px,transparent_1px)] [background-size:28px_28px] opacity-15 pointer-events-none" />

      {/* Main Opening Sequence Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 1.05 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center text-center max-w-xl mx-auto"
      >
        {/* Animated Opening Machine Logo */}
        <motion.div
          animate={{ y: [-3, 3, -3] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="relative mb-6"
        >
          {/* Pulsing outer aura */}
          <div className="absolute -inset-4 bg-gradient-to-r from-orange-500 to-amber-500 rounded-3xl blur-xl opacity-50 animate-pulse-subtle" />

          {/* Logo container */}
          <div className="relative w-28 h-28 md:w-32 md:h-32 bg-gradient-to-br from-slate-900 to-slate-950 rounded-3xl p-4 border border-orange-500/40 shadow-2xl flex items-center justify-center overflow-hidden">
            {/* Gear 1: Main Large Gear (Clockwise rotation) */}
            <motion.svg
              animate={{ rotate: 360 }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
              className="w-18 h-18 md:w-20 md:h-20 text-orange-500"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="3.5" fill="currentColor" fillOpacity="0.2" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
            </motion.svg>

            {/* Gear 2: Secondary Interlocking Small Gear (Counter-clockwise rotation) */}
            <motion.svg
              animate={{ rotate: -360 }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "linear" }}
              className="absolute bottom-2 right-2 w-9 h-9 text-amber-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="3.5" fill="currentColor" fillOpacity="0.3" />
              <path d="M12 2v3m0 14v3M2 12h3m14 0h3m-3.5-6.5-2.1 2.1m-8.8 8.8-2.1 2.1m13 0-2.1-2.1m-8.8-8.8-2.1-2.1" />
            </motion.svg>

            {/* Live Indicator Sensor Light */}
            <span className="absolute top-2.5 right-2.5 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 border border-slate-900" />
            </span>
          </div>
        </motion.div>

        {/* Product Name */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="text-4xl md:text-6xl font-extrabold tracking-tight text-white"
        >
          MESIN<span className="text-orange-500">.KU</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mt-2 text-base md:text-lg font-semibold text-orange-400 tracking-wide"
        >
          “Asisten Cerdas Pengguna Mesin Industri”
        </motion.p>

        {/* Slogan */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.45, duration: 0.5 }}
          className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-orange-950/40 border border-orange-500/40 text-orange-200 text-xs md:text-sm font-medium shadow-inner"
        >
          <ShieldCheck className="w-4 h-4 text-orange-400 shrink-0" />
          <span>“Kenali Mesin, Pahami Cara Kerja, Utamakan Keselamatan.”</span>
        </motion.div>

        {/* Smooth 3.5-Second Progress Line Indicator (without 7 dtk label) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.4 }}
          className="mt-8 flex flex-col items-center gap-1.5 w-52"
        >
          <div className="w-full bg-slate-800/80 h-1 rounded-full overflow-hidden border border-slate-700/50">
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 3.5, ease: "easeInOut" }}
              className="h-full bg-gradient-to-r from-orange-500 via-amber-400 to-orange-500 rounded-full"
            />
          </div>
          <span className="text-[11px] text-slate-400 font-mono tracking-wider">
            Memuat Sistem...
          </span>
        </motion.div>
      </motion.div>
    </div>
  );
};
