import React, { useState } from 'react';
import { Machine, MachineAlert } from '../types';
import { PriorityBadge } from '../components/StatusBadge';
import { 
  AlertTriangle, 
  AlertOctagon, 
  ShieldCheck, 
  LifeBuoy, 
  HelpCircle, 
  Search, 
  Clock, 
  ChevronDown,
  ChevronUp
} from 'lucide-react';

interface TroubleshootingViewProps {
  alerts: MachineAlert[];
  allMachines: Machine[];
  initialFilterMachineId?: string;
  onNavigateOperation: (machineId: string) => void;
  onContactTechnicianForAlert: (alert: MachineAlert) => void;
}

export const TroubleshootingView: React.FC<TroubleshootingViewProps> = ({
  alerts,
  allMachines,
  initialFilterMachineId,
  onNavigateOperation,
  onContactTechnicianForAlert
}) => {
  const [selectedMachineFilter, setSelectedMachineFilter] = useState<string>(
    initialFilterMachineId || 'all'
  );
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedId, setExpandedId] = useState<string>(alerts[0]?.id || '');

  const filteredAlerts = alerts.filter((al) => {
    const matchMachine = selectedMachineFilter === 'all' || al.machineId === selectedMachineFilter;
    const matchSearch = 
      al.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      al.machineName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      al.meaning.toLowerCase().includes(searchQuery.toLowerCase());
    return matchMachine && matchSearch;
  });

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight">
            Pusat Gangguan & Peringatan
          </h2>
          <p className="text-xs md:text-sm text-slate-500">
            Pahami pesan error mesin dan langkah aman yang harus diambil.
          </p>
        </div>

        <div className="text-xs text-amber-900 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-lg flex items-center gap-1.5 self-start sm:self-auto font-medium">
          <ShieldCheck className="w-4 h-4 text-amber-600" />
          <span>Jangan membongkar mesin sendiri jika belum paham</span>
        </div>
      </div>

      {/* Filter and Search */}
      <div className="bg-white border border-slate-200 rounded-xl p-3 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative flex-1 w-full sm:max-w-xs">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari pesan error..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs md:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>

        <select
          value={selectedMachineFilter}
          onChange={(e) => setSelectedMachineFilter(e.target.value)}
          className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 font-medium text-slate-700 w-full sm:w-auto"
        >
          <option value="all">Semua Mesin</option>
          {allMachines.map((m) => (
            <option key={m.id} value={m.id}>
              {m.id} — {m.name}
            </option>
          ))}
        </select>
      </div>

      {/* Alert Cards */}
      <div className="space-y-3">
        {filteredAlerts.map((al) => {
          const isExpanded = expandedId === al.id;

          return (
            <div
              key={al.id}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs"
            >
              <div
                onClick={() => setExpandedId(isExpanded ? '' : al.id)}
                className="p-4 flex items-center justify-between gap-3 cursor-pointer hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${al.priority === 'kritis' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'}`}>
                    {al.priority === 'kritis' ? <AlertOctagon className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-orange-600">{al.machineName}</span>
                      <PriorityBadge priority={al.priority} />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 mt-0.5">{al.title}</h3>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400 font-mono hidden sm:inline">{al.timestamp}</span>
                  {isExpanded ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                </div>
              </div>

              {isExpanded && (
                <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-3 text-xs">
                  {/* Meaning */}
                  <div className="p-3 bg-white rounded-xl border border-slate-200">
                    <span className="font-bold text-slate-900 block mb-0.5">Apa Artinya?</span>
                    <p className="text-slate-600">{al.meaning}</p>
                  </div>

                  {/* 2 Simple Boxes: Penyebab & Langkah Aman */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3 bg-white rounded-xl border border-slate-200">
                      <span className="font-bold text-slate-900 block mb-1">Kemungkinan Penyebab:</span>
                      <ul className="space-y-1 text-slate-600 list-disc pl-4">
                        {al.possibleCauses.map((c, i) => (
                          <li key={i}>{c}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200">
                      <span className="font-bold text-emerald-950 block mb-1">Langkah Aman Pemula:</span>
                      <ul className="space-y-1 text-emerald-900 list-disc pl-4 font-medium">
                        {al.safeInitialChecks.map((chk, i) => (
                          <li key={i}>{chk}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-end gap-2">
                    <button
                      onClick={() => onNavigateOperation(al.machineId)}
                      className="w-full sm:w-auto px-3 py-2 bg-white hover:bg-slate-100 text-slate-700 font-semibold rounded-lg border border-slate-200"
                    >
                      Buka Panduan SOP
                    </button>
                    <button
                      onClick={() => onContactTechnicianForAlert(al)}
                      className="w-full sm:w-auto px-4 py-2 bg-orange-600 hover:bg-orange-500 text-white font-bold rounded-lg flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <LifeBuoy className="w-4 h-4" />
                      <span>Panggil Teknisi untuk Masalah Ini</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
