import React from 'react';
import { Machine, MachineAlert } from '../types';
import { StatusBadge } from '../components/StatusBadge';
import { MachineSchematic } from '../components/MachineSchematic';
import { TelemetryChart } from '../components/TelemetryChart';
import { 
  ArrowLeft, 
  HelpCircle, 
  AlertOctagon, 
  Workflow, 
  Sparkles,
  ArrowRight,
  Sliders
} from 'lucide-react';

interface MachineDetailViewProps {
  machine: Machine;
  allMachines: Machine[];
  alerts: MachineAlert[];
  onSelectMachine: (machineId: string) => void;
  onNavigateOperation: (machineId: string) => void;
  onNavigateTroubleshoot: (machineId: string) => void;
  onBackToMonitoring: () => void;
}

export const MachineDetailView: React.FC<MachineDetailViewProps> = ({
  machine,
  allMachines,
  alerts,
  onSelectMachine,
  onNavigateOperation,
  onNavigateTroubleshoot,
  onBackToMonitoring
}) => {
  const machineAlerts = alerts.filter(a => a.machineId === machine.id);

  return (
    <div className="space-y-5">
      {/* Back button & Machine Selector */}
      <div className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-xs flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <button
            onClick={onBackToMonitoring}
            className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg"
            title="Kembali"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-mono text-xs font-bold text-orange-600">{machine.id}</span>
              <h2 className="text-base md:text-lg font-bold text-slate-900">{machine.name}</h2>
            </div>
            <p className="text-[11px] text-slate-400">{machine.location} · {machine.type}</p>
          </div>
        </div>

        {/* Machine dropdown */}
        <div className="flex items-center gap-1.5">
          <span className="text-xs text-slate-400 hidden sm:inline">Ganti Mesin:</span>
          <select
            value={machine.id}
            onChange={(e) => onSelectMachine(e.target.value)}
            className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 text-slate-800 font-medium"
          >
            {allMachines.map((m) => (
              <option key={m.id} value={m.id}>
                {m.id} — {m.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Status & Action Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <StatusBadge status={machine.status} size="sm" />
            <span className="text-xs text-slate-400">Pembaruan: {machine.lastUpdated}</span>
          </div>
          <h3 className="text-base md:text-lg font-bold text-slate-900">
            {machine.summary}
          </h3>
          <p className="text-xs text-slate-600 mt-1">
            <strong>Fungsi Utama:</strong> {machine.mainFunction}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-2 shrink-0">
          <button
            onClick={() => onNavigateOperation(machine.id)}
            className="px-4 py-2 bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
          >
            <HelpCircle className="w-4 h-4" />
            <span>Panduan Pakai (SOP)</span>
          </button>
          <button
            onClick={() => onNavigateTroubleshoot(machine.id)}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <AlertOctagon className="w-4 h-4 text-orange-600" />
            <span>Gangguan ({machineAlerts.length})</span>
          </button>
        </div>
      </div>

      {/* Interactive Component Hotspot Explorer */}
      <MachineSchematic machine={machine} />

      {/* Simple 3-Step Flow: Input -> Proses -> Output */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
        <div className="flex items-center gap-1.5 mb-3">
          <Workflow className="w-4 h-4 text-orange-600" />
          <h3 className="text-sm font-bold text-slate-900">
            Alur Alir Kerja: Input → Proses → Output
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {machine.workflow.map((st, i) => (
            <div key={st.step} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-orange-600 bg-orange-50 px-2 py-0.5 rounded">
                  Tahap {st.step}: {st.type}
                </span>
                <h4 className="text-xs md:text-sm font-bold text-slate-900 mt-1.5">{st.name}</h4>
                <p className="text-xs text-slate-600 mt-1">{st.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* How it works in 4 simple bullet points */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
        <h3 className="text-sm font-bold text-slate-900 mb-2 flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-orange-600" />
          <span>Bagaimana Mesin Ini Bekerja?</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {machine.howItWorks.map((step, idx) => (
            <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 text-xs text-slate-700">
              <span className="w-5 h-5 rounded-full bg-orange-600 text-white font-bold inline-flex items-center justify-center mr-1.5 text-[10px]">
                {idx + 1}
              </span>
              <span className="leading-relaxed">{step}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Specifications & Telemetry Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
          <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
            <Sliders className="w-4 h-4 text-orange-600" />
            <span>Spesifikasi Penting</span>
          </h4>
          <div className="divide-y divide-slate-100 text-xs">
            {machine.specifications.map((sp, i) => (
              <div key={i} className="py-2 flex items-center justify-between">
                <span className="text-slate-500">{sp.label}</span>
                <span className="font-mono font-bold text-slate-800">{sp.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          <TelemetryChart
            machineId={machine.id}
            machineName={machine.name}
            height={200}
          />
        </div>
      </div>
    </div>
  );
};
