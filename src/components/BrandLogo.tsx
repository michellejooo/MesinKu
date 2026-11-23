import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  animated?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  showText = false,
  animated = true
}) => {
  const iconSizeClass = {
    sm: 'w-7 h-7',
    md: 'w-10 h-10',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24'
  }[size];

  const gearPrimarySize = {
    sm: 20,
    md: 28,
    lg: 44,
    xl: 64
  }[size];

  return (
    <div className="flex items-center gap-3 select-none">
      <div className={`relative flex items-center justify-center ${iconSizeClass} shrink-0`}>
        {/* Modern Industrial Tech Hexagon / Housing */}
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-amber-600 rounded-xl shadow-md shadow-orange-500/20 flex items-center justify-center overflow-hidden border border-orange-400/40">
          {/* Subtle grid pattern */}
          <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:6px_6px]" />
          
          {/* Animated SVG Gears & Indicator */}
          <svg
            className={`w-4/5 h-4/5 text-white ${animated ? 'animate-spin-slow' : ''}`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Gear 1 (Main) */}
            <circle cx="12" cy="12" r="3" fill="currentColor" fillOpacity="0.25" />
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
          </svg>

          {/* Small Interlocking Gear (Offset) */}
          <div className="absolute -bottom-1 -right-1 w-2/5 h-2/5 text-amber-200">
            <svg
              className={`w-full h-full ${animated ? 'animate-spin-reverse-slow' : ''}`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <circle cx="12" cy="12" r="3" fill="currentColor" fillOpacity="0.4" />
              <path d="M12 2v3m0 14v3M2 12h3m14 0h3m-3.5-6.5-2.1 2.1m-8.8 8.8-2.1 2.1m13 0-2.1-2.1m-8.8-8.8-2.1-2.1" />
            </svg>
          </div>
        </div>

        {/* Status Sensor Light Pip */}
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 border-2 border-white"></span>
        </span>
      </div>

      {showText && (
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            <span className="font-extrabold tracking-tight text-slate-900 text-lg leading-tight">
              MESIN<span className="text-orange-600">.KU</span>
            </span>
            <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.2 bg-orange-100 text-orange-800 rounded">
              Pabrik Cerdas
            </span>
          </div>
          <span className="text-[11px] text-slate-700 leading-none mt-0.5">
            Asisten Pengguna Mesin Industri
          </span>
        </div>
      )}
    </div>
  );
};
