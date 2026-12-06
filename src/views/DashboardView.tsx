import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Machine, MachineAlert } from '../types';
import { StatusBadge } from '../components/StatusBadge';
import { TelemetryChart } from '../components/TelemetryChart';
import { 
  Activity, 
  AlertTriangle, 
  ArrowRight, 
  BookOpen, 
  CheckCircle2, 
  HelpCircle, 
  LifeBuoy, 
  Flame,
  ArrowUpRight
} from 'lucide-react';

interface DashboardViewProps {
  machines: Machine[];
  alerts: MachineAlert[];
  onSelectMachine: (machineId: string) => void;
  onNavigate: (view: any) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  machines,
  alerts,
  onSelectMachine,
  onNavigate
}) => {
  const [selectedChartMachineId, setSelectedChartMachineId] = useState<string>('PMP-02');

  const countNormal = machines.filter(m => m.status === 'normal').length;
  const countPerhatian = machines.filter(m => m.status === 'perhatian').length;
  const countGangguan = machines.filter(m => m.status === 'gangguan').length;

  const chartMachine = machines.find(m => m.id === selectedChartMachineId) || machines[0];

  return (
    <div className="space-y-6">
      {/* Simple Clean Welcome Header Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 md:p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold text-orange-600 bg-orange-50 border border-orange-200 px-2.5 py-0.5 rounded-full">
              Dasbor Pemantauan
            </span>
            <span className="text-xs text-slate-400">·</span>
            <span className="text-xs text-slate-500">Pabrik Industri</span>
          </div>
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight">
            Selamat Datang di MESIN.KU
          </h2>
          <p className="text-xs md:text-sm text-slate-500 mt-1 max-w-xl">
            Pantau kondisi mesin pabrik dengan mudah. Pilih salah satu mesin di bawah untuk melihat cara kerja dan panduan pakainya.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={() => onNavigate('operation')}
            className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 sm:py-2.5 bg-orange-600 hover:bg-orange-500 text-white text-xs md:text-sm font-bold rounded-xl shadow-xs transition-colors cursor-pointer"
          >
            <HelpCircle className="w-4 h-4 shrink-0" />
            <span>Panduan Pakai (SOP)</span>
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={() => onNavigate('about')}
            className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 sm:py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs md:text-sm font-semibold rounded-xl transition-colors cursor-pointer"
          >
            <BookOpen className="w-4 h-4 text-slate-500 shrink-0" />
            <span>Tentang Website</span>
          </motion.button>
        </div>
      </div>

      {/* 4 Summary Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-xs">
          <div className="text-xs text-slate-500 font-medium">Total Mesin</div>
          <div className="text-2xl font-extrabold font-mono text-slate-900 mt-1">
            {machines.length}
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5">Unit Terpantau</div>
        </div>

        <div className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-3.5 shadow-xs">
          <div className="text-xs text-emerald-800 font-medium flex items-center justify-between">
            <span>Normal</span>
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
          </div>
          <div className="text-2xl font-extrabold font-mono text-emerald-800 mt-1">
            {countNormal}
          </div>
          <div className="text-[11px] text-emerald-700 mt-0.5">Berjalan Lancar</div>
        </div>

        <div className="bg-amber-50/60 border border-amber-200 rounded-xl p-3.5 shadow-xs">
          <div className="text-xs text-amber-900 font-medium flex items-center justify-between">
            <span>Perlu Perhatian</span>
            <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
          </div>
          <div className="text-2xl font-extrabold font-mono text-amber-900 mt-1">
            {countPerhatian}
          </div>
          <div className="text-[11px] text-amber-800 mt-0.5">Suhu Sedikit Hangat</div>
        </div>

        <div className="bg-rose-50/60 border border-rose-200 rounded-xl p-3.5 shadow-xs">
          <div className="text-xs text-rose-900 font-medium flex items-center justify-between">
            <span>Ada Gangguan</span>
            <Flame className="w-3.5 h-3.5 text-rose-600" />
          </div>
          <div className="text-2xl font-extrabold font-mono text-rose-900 mt-1">
            {countGangguan}
          </div>
          <div className="text-[11px] text-rose-800 mt-0.5">Sensor Macet</div>
        </div>
      </div>

      {/* Machine Cards Grid */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm md:text-base font-bold text-slate-900">
            Daftar Unit Mesin Pabrik
          </h3>
          <button
            onClick={() => onNavigate('monitoring')}
            className="text-xs font-semibold text-orange-600 hover:text-orange-700 inline-flex items-center gap-1 cursor-pointer"
          >
            <span>Buka Pemantauan Lengkap</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {machines.map((machine, idx) => (
            <motion.div
              key={machine.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -3 }}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs hover:border-orange-400 hover:shadow-md transition-colors flex flex-col justify-between"
            >
              {/* Photo & Badges */}
              <div className="relative h-36 bg-slate-100 overflow-hidden">
                <img
                  src={machine.imageUrl}
                  alt={machine.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-2 left-2">
                  <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-slate-900/90 text-white">
                    {machine.id}
                  </span>
                </div>
                <div className="absolute top-2 right-2">
                  <StatusBadge status={machine.status} size="sm" />
                </div>
              </div>

              {/* Body */}
              <div className="p-3.5 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="font-bold text-sm text-slate-900 line-clamp-1">
                    {machine.name}
                  </h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    {machine.type} · {machine.location}
                  </p>

                  {/* 2 Simple Metric Chips */}
                  <div className="grid grid-cols-2 gap-2 mt-3 text-xs">
                    <div className="p-2 bg-slate-50 rounded-lg">
                      <span className="text-slate-400 text-[10px] block">Suhu Mesin</span>
                      <span className={`font-mono font-bold ${machine.temperature > 65 ? 'text-amber-600' : 'text-slate-800'}`}>
                        {machine.temperature}°C
                      </span>
                    </div>
                    <div className="p-2 bg-slate-50 rounded-lg">
                      <span className="text-slate-400 text-[10px] block">Kecepatan</span>
                      <span className="font-mono font-bold text-slate-800">
                        {machine.speedOrRpm} {machine.speedUnit}
                      </span>
                    </div>
                  </div>

                  {machine.attentionParameter && (
                    <div className="mt-2 p-1.5 bg-amber-50 border border-amber-200 rounded text-[11px] text-amber-900 leading-tight">
                      ⚠️ {machine.attentionParameter}
                    </div>
                  )}
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-100">
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={() => {
                      onSelectMachine(machine.id);
                      onNavigate('detail');
                    }}
                    className="w-full py-1.5 px-3 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-orange-600 hover:text-white rounded-lg transition-colors flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <span>Cek Komponen Mesin</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Telemetry Chart & Recent Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Simplified Parameter Chart */}
        <div className="lg:col-span-7 space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900">
              Grafik Suhu & Getaran
            </h3>
            <select
              value={selectedChartMachineId}
              onChange={(e) => setSelectedChartMachineId(e.target.value)}
              className="text-xs bg-white border border-slate-200 rounded-lg px-2.5 py-1 font-medium text-slate-700"
            >
              {machines.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.id} — {m.name}
                </option>
              ))}
            </select>
          </div>

          <TelemetryChart
            machineId={chartMachine.id}
            machineName={chartMachine.name}
            height={200}
          />
        </div>

        {/* Right: Urgent Alerts Panel */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-4 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-orange-600" />
                <span>Peringatan Mesin Terkini</span>
              </h3>
              <button
                onClick={() => onNavigate('troubleshooting')}
                className="text-xs font-semibold text-orange-600 hover:underline"
              >
                Buka Semua
              </button>
            </div>

            <div className="space-y-2">
              {alerts.slice(0, 2).map((al) => (
                <div
                  key={al.id}
                  onClick={() => onNavigate('troubleshooting')}
                  className="p-3 rounded-xl border border-slate-200 hover:border-orange-300 hover:bg-orange-50/30 transition-colors cursor-pointer text-xs"
                >
                  <div className="flex items-center justify-between font-bold mb-1">
                    <span className="text-slate-900">{al.machineName}</span>
                    <span className={`px-1.5 py-0.5 rounded text-[10px] ${al.priority === 'kritis' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'}`}>
                      {al.priority === 'kritis' ? 'Kritis' : 'Perhatian'}
                    </span>
                  </div>
                  <p className="text-slate-600 line-clamp-1">{al.title}</p>
                  <p className="text-[11px] text-slate-400 mt-1">{al.timestamp}</p>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => onNavigate('technician')}
            className="w-full mt-3 py-2 px-3 text-xs font-semibold text-orange-600 hover:bg-orange-50 rounded-lg border border-orange-200 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <LifeBuoy className="w-4 h-4 text-orange-600" />
            <span>Butuh Teknisi? Minta Bantuan Di Sini</span>
          </button>
        </div>
      </div>
    </div>
  );
};
