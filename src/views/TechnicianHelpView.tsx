import React, { useState } from 'react';
import { Machine, TechnicianRequest } from '../types';
import { INITIAL_REQUESTS, INITIAL_TECHNICIANS } from '../data/mockData';
import { 
  LifeBuoy, 
  Send, 
  CheckCircle2, 
  Radio, 
  PhoneCall, 
  Wrench,
  Clock
} from 'lucide-react';

interface TechnicianHelpViewProps {
  allMachines: Machine[];
  initialMachineId?: string;
  initialDescription?: string;
  initialCategory?: string;
}

export const TechnicianHelpView: React.FC<TechnicianHelpViewProps> = ({
  allMachines,
  initialMachineId,
  initialDescription,
  initialCategory
}) => {
  const [requests, setRequests] = useState<TechnicianRequest[]>(INITIAL_REQUESTS);
  
  // Simple form fields
  const [machineId, setMachineId] = useState<string>(initialMachineId || 'PKG-04');
  const [category, setCategory] = useState<string>(initialCategory || 'Sensor & Kelistrikan');
  const [urgency, setUrgency] = useState<'Rendah' | 'Sedang' | 'Mendesak'>('Mendesak');
  const [description, setDescription] = useState<string>(initialDescription || '');
  const [reporterName, setReporterName] = useState<string>('Operator Pemula');
  
  const [sentSuccess, setSentSuccess] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;

    const targetMachine = allMachines.find(m => m.id === machineId) || allMachines[0];
    const newCode = `TCK-${Math.floor(100 + Math.random() * 900)}`;

    const newReq: TechnicianRequest = {
      id: `REQ-${Date.now()}`,
      ticketCode: newCode,
      machineId: targetMachine.id,
      machineName: targetMachine.name,
      category,
      urgency,
      description: description.trim(),
      reporterName: reporterName || 'Operator',
      shift: 'Shift 1 Pagi',
      status: 'Menunggu',
      timestamp: 'Baru saja',
      assignedTechnician: 'Menunggu teknisi',
      notes: 'Tiket berhasil dikirim. Teknisi siaga akan segera datang.'
    };

    setRequests([newReq, ...requests]);
    setDescription('');
    setSentSuccess(true);
    setTimeout(() => setSentSuccess(false), 5000);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div>
        <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight">
          Bantuan Teknisi
        </h2>
        <p className="text-xs md:text-sm text-slate-500 mt-0.5">
          Kirim laporan kendala mesin atau hubungi teknisi yang bertugas.
        </p>
      </div>

      {sentSuccess && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-300 rounded-xl text-xs text-emerald-950 font-bold flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>Laporan berhasil dikirim ke teknisi siaga!</span>
        </div>
      )}

      {/* Grid: Form on left, Contacts & Tickets on right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Simple Form (5 cols) */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-3.5">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5 pb-2 border-b border-slate-100">
            <LifeBuoy className="w-4 h-4 text-orange-600" />
            <span>Panggil Teknisi ke Lokasi</span>
          </h3>

          <form onSubmit={handleSubmit} className="space-y-3 text-xs">
            <div>
              <label className="font-bold text-slate-700 block mb-1">Pilih Mesin:</label>
              <select
                value={machineId}
                onChange={(e) => setMachineId(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 font-medium"
              >
                {allMachines.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.id} — {m.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Tingkat Urgensi:</label>
              <div className="grid grid-cols-3 gap-1.5">
                {(['Rendah', 'Sedang', 'Mendesak'] as const).map((u) => (
                  <button
                    key={u}
                    type="button"
                    onClick={() => setUrgency(u)}
                    className={`py-1.5 rounded-lg font-bold text-xs border ${
                      urgency === u
                        ? u === 'Mendesak'
                          ? 'bg-rose-600 text-white border-rose-600'
                          : 'bg-orange-600 text-white border-orange-600'
                        : 'bg-slate-50 text-slate-600 border-slate-200'
                    }`}
                  >
                    {u}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">
                Jelaskan Kendala Singkat:
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Contoh: Sensor terhalang debu, sabuk berhenti, suhu hangat..."
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-500"
                required
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Nama Pelapor:</label>
              <input
                type="text"
                value={reporterName}
                onChange={(e) => setReporterName(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2"
                placeholder="Nama Anda..."
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 bg-orange-600 hover:bg-orange-500 text-white font-bold rounded-xl shadow-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Kirim Panggilan Teknisi</span>
            </button>
          </form>
        </div>

        {/* Right side: Technicians on duty & Ticket status (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          {/* Technicians On Duty */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
              <Wrench className="w-4 h-4 text-orange-600" />
              <span>Teknisi Siaga Hari Ini</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {INITIAL_TECHNICIANS.map((tech) => (
                <div key={tech.id} className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs">
                  <div className="font-bold text-slate-900">{tech.name}</div>
                  <div className="text-[11px] text-slate-500">{tech.role}</div>
                  <div className="mt-2 pt-2 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-600">
                    <span className="font-mono">{tech.radioChannel}</span>
                    <span className="font-mono text-orange-600 font-bold">{tech.phoneExt}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Ticket List */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs space-y-2.5">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
              Status Laporan Terakhir
            </h3>

            <div className="space-y-2">
              {requests.slice(0, 3).map((r) => {
                const badgeClass = {
                  Menunggu: 'bg-amber-100 text-amber-900 border-amber-300',
                  Diproses: 'bg-sky-100 text-sky-900 border-sky-300',
                  Selesai: 'bg-emerald-100 text-emerald-900 border-emerald-300'
                }[r.status];

                return (
                  <div key={r.id} className="p-3 rounded-xl border border-slate-200 bg-slate-50 text-xs space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900">
                        {r.ticketCode} · <span className="text-orange-600">{r.machineName}</span>
                      </span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${badgeClass}`}>
                        {r.status}
                      </span>
                    </div>
                    <p className="text-slate-600 line-clamp-1">{r.description}</p>
                    <div className="text-[10px] text-slate-400 font-mono pt-1">
                      Waktu: {r.timestamp} · Pelapor: {r.reporterName}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
