import React, { useState } from 'react';
import { Machine, MachineComponent } from '../types';
import { 
  Sparkles, 
  ShieldAlert, 
  CheckCircle2, 
  Info 
} from 'lucide-react';

interface MachineSchematicProps {
  machine: Machine;
  onSelectComponent?: (comp: MachineComponent) => void;
}

export const MachineSchematic: React.FC<MachineSchematicProps> = ({
  machine,
  onSelectComponent
}) => {
  const [selectedId, setSelectedId] = useState<string>(machine.components[0]?.id || '');
  const activeComp = machine.components.find((c) => c.id === selectedId) || machine.components[0];

  const handleSelect = (comp: MachineComponent) => {
    setSelectedId(comp.id);
    if (onSelectComponent) onSelectComponent(comp);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
      {/* Header */}
      <div className="p-3.5 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-orange-500"></span>
          <h3 className="text-xs md:text-sm font-bold text-slate-900">
            Klik Nomor untuk Kenali Bagian Mesin
          </h3>
        </div>
        <span className="text-[11px] text-slate-400 font-mono">
          {machine.components.length} Bagian
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Machine Photo with Clickable Number Circles */}
        <div className="lg:col-span-7 relative bg-slate-900 min-h-[260px] sm:min-h-[320px] flex items-center justify-center overflow-hidden">
          <img
            src={machine.imageUrl}
            alt={machine.name}
            className="w-full h-full object-cover max-h-[400px]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none" />

          {/* Hotspot Circles */}
          {machine.components.map((comp, idx) => {
            const isSelected = comp.id === selectedId;
            return (
              <button
                key={comp.id}
                onClick={() => handleSelect(comp)}
                style={{ top: `${comp.yPercent}%`, left: `${comp.xPercent}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 transition-all duration-200 cursor-pointer ${
                  isSelected ? 'scale-125 z-30' : 'hover:scale-110'
                }`}
                title={comp.name}
              >
                {isSelected && (
                  <span className="absolute -inset-2 rounded-full bg-orange-400 opacity-75 animate-ping" />
                )}
                <div className={`w-8 h-8 rounded-full font-bold text-xs flex items-center justify-center shadow-md border-2 ${
                  isSelected 
                    ? 'bg-orange-600 text-white border-white ring-4 ring-orange-500/40' 
                    : 'bg-slate-900/90 text-white border-orange-400 hover:bg-orange-500'
                }`}>
                  {idx + 1}
                </div>
              </button>
            );
          })}

          <div className="absolute bottom-2.5 left-3 pointer-events-none">
            <span className="text-[11px] bg-slate-950/80 text-white px-2.5 py-1 rounded-full border border-slate-700">
              💡 Klik lingkaran angka di atas
            </span>
          </div>
        </div>

        {/* Simple Explanation Panel */}
        <div className="lg:col-span-5 p-5 bg-white flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-slate-200">
          {activeComp ? (
            <div className="space-y-3.5">
              <div>
                <span className="text-[11px] font-bold text-orange-600 uppercase tracking-wide">
                  Bagian #{machine.components.findIndex(c => c.id === activeComp.id) + 1}
                </span>
                <h4 className="text-base font-extrabold text-slate-900 mt-0.5">
                  {activeComp.name}
                </h4>
              </div>

              {/* Simple beginner analogy */}
              <div className="p-3 bg-orange-50/70 border border-orange-200 rounded-xl">
                <span className="text-[11px] font-bold text-orange-900 block mb-0.5">
                  Apa Gunanya?
                </span>
                <p className="text-xs text-orange-950 font-medium leading-relaxed">
                  {activeComp.beginnerExplanation}
                </p>
              </div>

              {/* Technical function - 1 sentence */}
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                <span className="text-[11px] font-bold text-slate-700 block mb-0.5">
                  Fungsi di Mesin:
                </span>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {activeComp.function}
                </p>
              </div>

              {/* Safety caution - 1 sentence */}
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl">
                <div className="flex items-center gap-1.5 text-rose-900 font-bold text-[11px] mb-0.5">
                  <ShieldAlert className="w-3.5 h-3.5 text-rose-600" />
                  <span>Aturan Keselamatan:</span>
                </div>
                <p className="text-xs text-rose-950 font-medium leading-relaxed">
                  {activeComp.safetyCaution}
                </p>
              </div>
            </div>
          ) : null}

          {/* Quick list pill buttons */}
          <div className="pt-3 border-t border-slate-100 mt-3">
            <div className="text-[10px] text-slate-400 font-bold uppercase mb-1.5">
              Pilih Bagian:
            </div>
            <div className="flex flex-wrap gap-1.5">
              {machine.components.map((c, i) => (
                <button
                  key={c.id}
                  onClick={() => handleSelect(c)}
                  className={`px-2 py-1 text-xs rounded-md transition-colors ${
                    c.id === selectedId
                      ? 'bg-orange-600 text-white font-bold'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {i + 1}. {c.name.split('(')[0]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
