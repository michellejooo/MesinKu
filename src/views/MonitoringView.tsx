import React, { useState } from 'react';
import { Machine } from '../types';
import { StatusBadge } from '../components/StatusBadge';
import { TelemetryChart } from '../components/TelemetryChart';
import { 
  Search, 
  LayoutGrid, 
  List, 
  ArrowUpRight, 
  Thermometer, 
  Gauge, 
  Activity, 
  Clock 
} from 'lucide-react';

interface MonitoringViewProps {
  machines: Machine[];
  onSelectMachine: (machineId: string) => void;
  onNavigateDetail: () => void;
}

export const MonitoringView: React.FC<MonitoringViewProps> = ({
  machines,
  onSelectMachine,
  onNavigateDetail
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'normal' | 'perhatian' | 'gangguan'>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [selectedMachineForChart, setSelectedMachineForChart] = useState<Machine>(machines[0]);

  const filteredMachines = machines.filter((m) => {
    const matchesSearch = 
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.type.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || m.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-5">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight">
            Pemantauan Mesin
          </h2>
          <p className="text-xs md:text-sm text-slate-500">
            Cek apakah suhu, putaran, dan kondisi mesin berada dalam batas aman.
          </p>
        </div>

        <div className="text-xs text-slate-500 flex items-center gap-1.5 bg-slate-100 px-3 py-1.5 rounded-lg self-start sm:self-auto font-medium">
          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
          <span>4 Unit Mesin Terpantau</span>
        </div>
      </div>

      {/* Clean Filter Toolbar */}
      <div className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Search */}
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari mesin (contoh: Pompa, Conveyor)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs md:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>

        {/* Status Filter Tabs */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
          <button
            onClick={() => setStatusFilter('all')}
            className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
              statusFilter === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
            }`}
          >
            Semua ({machines.length})
          </button>
          <button
            onClick={() => setStatusFilter('normal')}
            className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors ${
              statusFilter === 'normal' ? 'bg-emerald-600 text-white' : 'text-emerald-800'
            }`}
          >
            Normal
          </button>
          <button
            onClick={() => setStatusFilter('perhatian')}
            className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors ${
              statusFilter === 'perhatian' ? 'bg-amber-500 text-white' : 'text-amber-800'
            }`}
          >
            Perhatian
          </button>
          <button
            onClick={() => setStatusFilter('gangguan')}
            className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors ${
              statusFilter === 'gangguan' ? 'bg-rose-600 text-white' : 'text-rose-800'
            }`}
          >
            Gangguan
          </button>
        </div>

        {/* View Toggle */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg self-end md:self-auto">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-1.5 rounded-md ${viewMode === 'grid' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'}`}
            title="Tampilan Kartu"
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode('table')}
            className={`p-1.5 rounded-md ${viewMode === 'table' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'}`}
            title="Tampilan Tabel"
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Grid or Table */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredMachines.map((m) => (
            <div
              key={m.id}
              className={`bg-white border rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between ${
                selectedMachineForChart.id === m.id ? 'border-orange-500 ring-2 ring-orange-400/20' : 'border-slate-200'
              }`}
            >
              <div className="relative h-40 bg-slate-100">
                <img
                  src={m.imageUrl}
                  alt={m.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-2 left-2">
                  <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-slate-900/90 text-white">
                    {m.id}
                  </span>
                </div>
                <div className="absolute top-2 right-2">
                  <StatusBadge status={m.status} size="sm" />
                </div>
              </div>

              <div className="p-3.5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-sm text-slate-900 line-clamp-1">{m.name}</h3>
                  <p className="text-[11px] text-slate-500 mt-0.5">{m.type}</p>

                  <div className="mt-2.5 grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2 bg-slate-50 rounded-lg">
                      <span className="text-[10px] text-slate-400 block">Suhu</span>
                      <span className={`font-mono font-bold ${m.temperature > 65 ? 'text-amber-600' : 'text-slate-800'}`}>
                        {m.temperature}°C
                      </span>
                    </div>
                    <div className="p-2 bg-slate-50 rounded-lg">
                      <span className="text-[10px] text-slate-400 block">Putaran/Laju</span>
                      <span className="font-mono font-bold text-slate-800">
                        {m.speedOrRpm} {m.speedUnit}
                      </span>
                    </div>
                  </div>

                  {m.attentionParameter ? (
                    <div className="mt-2 p-1.5 bg-amber-50 rounded border border-amber-200 text-[11px] text-amber-900">
                      ⚠️ {m.attentionParameter}
                    </div>
                  ) : (
                    <div className="mt-2 p-1.5 bg-emerald-50 rounded border border-emerald-100 text-[11px] text-emerald-800">
                      ✓ Kondisi dalam batas aman
                    </div>
                  )}
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center gap-2">
                  <button
                    onClick={() => setSelectedMachineForChart(m)}
                    className="flex-1 text-xs py-1.5 px-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-medium"
                  >
                    Grafik
                  </button>
                  <button
                    onClick={() => {
                      onSelectMachine(m.id);
                      onNavigateDetail();
                    }}
                    className="flex-1 text-xs py-1.5 px-2 bg-orange-600 hover:bg-orange-500 text-white rounded-lg font-bold flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <span>Detail</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Compact Table */
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 text-slate-600 font-semibold text-[11px]">
              <tr>
                <th className="py-2.5 px-3">Mesin</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3">Suhu</th>
                <th className="py-2.5 px-3">Kecepatan</th>
                <th className="py-2.5 px-3">Keterangan</th>
                <th className="py-2.5 px-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredMachines.map((m) => (
                <tr key={m.id} className="hover:bg-slate-50 cursor-pointer" onClick={() => setSelectedMachineForChart(m)}>
                  <td className="py-2.5 px-3 font-semibold text-slate-900">
                    <span className="font-mono text-orange-600 mr-1.5">{m.id}</span>
                    {m.name}
                  </td>
                  <td className="py-2.5 px-3">
                    <StatusBadge status={m.status} size="sm" />
                  </td>
                  <td className="py-2.5 px-3 font-mono font-bold text-slate-800">{m.temperature}°C</td>
                  <td className="py-2.5 px-3 font-mono text-slate-800">{m.speedOrRpm} {m.speedUnit}</td>
                  <td className="py-2.5 px-3 text-slate-600">
                    {m.attentionParameter || <span className="text-emerald-600">Aman</span>}
                  </td>
                  <td className="py-2.5 px-3 text-right">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectMachine(m.id);
                        onNavigateDetail();
                      }}
                      className="px-2.5 py-1 text-xs font-semibold text-orange-600 hover:bg-orange-50 rounded border border-orange-200"
                    >
                      Buka
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Chart Section */}
      <div className="pt-3 border-t border-slate-200">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
            <Activity className="w-4 h-4 text-orange-600" />
            <span>Grafik Riwayat: {selectedMachineForChart.name} ({selectedMachineForChart.id})</span>
          </h3>
          <span className="text-xs text-slate-400">Pilih kartu mesin di atas untuk berganti</span>
        </div>
        <TelemetryChart
          machineId={selectedMachineForChart.id}
          machineName={selectedMachineForChart.name}
          height={190}
        />
      </div>
    </div>
  );
};
