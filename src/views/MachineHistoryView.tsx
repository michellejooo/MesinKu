import React, { useState } from 'react';
import { Machine, MachineHistoryLog, MachineStatus } from '../types';
import { INITIAL_HISTORY_LOGS } from '../data/mockData';
import { StatusBadge } from '../components/StatusBadge';
import { 
  History, 
  Search, 
  Filter, 
  Download, 
  ArrowRight, 
  Calendar, 
  CheckCircle2, 
  Clock,
  Sparkles,
  HardDrive,
  AlertCircle
} from 'lucide-react';
import { uploadDriveFile, DriveAuthExpiredError } from '../services/googleDrive';

interface MachineHistoryViewProps {
  allMachines: Machine[];
  needsDriveAuth?: boolean;
  onOpenDrive?: () => void;
  onRequireDriveReauth?: () => void;
}

export const MachineHistoryView: React.FC<MachineHistoryViewProps> = ({
  allMachines,
  needsDriveAuth = true,
  onOpenDrive,
  onRequireDriveReauth
}) => {
  const [logs, setLogs] = useState<MachineHistoryLog[]>(INITIAL_HISTORY_LOGS);
  const [machineFilter, setMachineFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [downloadSuccess, setDownloadSuccess] = useState<boolean>(false);
  const [driveSaveMsg, setDriveSaveMsg] = useState<string | null>(null);
  const [driveSaveErr, setDriveSaveErr] = useState<string | null>(null);
  const [isSavingDrive, setIsSavingDrive] = useState<boolean>(false);

  const filteredLogs = logs.filter((log) => {
    const matchMachine = machineFilter === 'all' || log.machineId === machineFilter;
    const matchStatus = statusFilter === 'all' || log.newStatus === statusFilter;
    const matchSearch = 
      log.eventTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.machineName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.recordedAction.toLowerCase().includes(searchQuery.toLowerCase());
    return matchMachine && matchStatus && matchSearch;
  });

  const buildCsvString = () => {
    const headers = ['Waktu', 'ID Mesin', 'Nama Mesin', 'Status Sebelumnya', 'Status Baru', 'Kejadian', 'Tindakan Tercatat', 'Tindak Lanjut'];
    const rows = filteredLogs.map(l => [
      `"${l.timestamp}"`,
      `"${l.machineId}"`,
      `"${l.machineName}"`,
      `"${l.prevStatus}"`,
      `"${l.newStatus}"`,
      `"${l.eventTitle.replace(/"/g, '""')}"`,
      `"${l.recordedAction.replace(/"/g, '""')}"`,
      `"${l.followUpStatus}"`
    ]);
    return [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
  };

  const handleExportCSV = () => {
    const csvContent = 'data:text/csv;charset=utf-8,' + buildCsvString();
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `MESIN_KU_Log_Riwayat_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 4000);
  };

  const handleSaveToDrive = async () => {
    if (needsDriveAuth) {
      if (onOpenDrive) onOpenDrive();
      return;
    }
    setIsSavingDrive(true);
    setDriveSaveErr(null);
    setDriveSaveMsg(null);
    try {
      const fileName = `MESIN_KU_Log_Riwayat_${new Date().toISOString().slice(0, 10)}.csv`;
      await uploadDriveFile({
        name: fileName,
        content: buildCsvString(),
        mimeType: 'text/csv',
      });
      setDriveSaveMsg(`File "${fileName}" berhasil dicadangkan ke Google Drive.`);
      setTimeout(() => setDriveSaveMsg(null), 5000);
    } catch (err: unknown) {
      if (err instanceof DriveAuthExpiredError) {
        if (onRequireDriveReauth) onRequireDriveReauth();
        if (onOpenDrive) onOpenDrive();
      } else {
        setDriveSaveErr(err instanceof Error ? err.message : 'Gagal menyimpan log ke Google Drive.');
      }
    } finally {
      setIsSavingDrive(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-200 text-slate-800">
              Audit Trail & Event Log
            </span>
          </div>
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight mt-1">
            Riwayat Perubahan Status & Log Mesin
          </h2>
          <p className="text-xs md:text-sm text-slate-500 mt-0.5">
            Kronologi perubahan kondisi fisik, respon peringatan dini, dan tindakan tindak lanjut teknisi di pabrik.
          </p>
        </div>

        {/* Export Buttons */}
        <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
          <button
            onClick={handleSaveToDrive}
            disabled={isSavingDrive}
            className="inline-flex items-center gap-2 px-3.5 py-2 bg-orange-600 hover:bg-orange-700 text-white text-xs md:text-sm font-semibold rounded-xl shadow-xs transition-colors cursor-pointer disabled:opacity-50"
          >
            <HardDrive className="w-4 h-4" />
            <span>{isSavingDrive ? 'Menyimpan...' : needsDriveAuth ? 'Hubungkan Drive' : 'Simpan ke Drive'}</span>
          </button>

          <button
            onClick={handleExportCSV}
            className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs md:text-sm font-semibold rounded-xl shadow-xs transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Ekspor CSV Log</span>
          </button>
        </div>
      </div>

      {downloadSuccess && (
        <div className="p-3 bg-emerald-50 border border-emerald-300 rounded-xl text-xs text-emerald-900 font-medium flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>Laporan log mesin berhasil diunduh dalam format CSV.</span>
        </div>
      )}

      {driveSaveMsg && (
        <div className="p-3 bg-emerald-50 border border-emerald-300 rounded-xl text-xs text-emerald-900 font-medium flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{driveSaveMsg}</span>
          </div>
          {onOpenDrive && (
            <button
              onClick={onOpenDrive}
              className="text-orange-700 font-bold hover:underline shrink-0 cursor-pointer"
            >
              Lihat di Drive →
            </button>
          )}
        </div>
      )}

      {driveSaveErr && (
        <div className="p-3 bg-rose-50 border border-rose-300 rounded-xl text-xs text-rose-900 font-medium flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
          <span>{driveSaveErr}</span>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari kata kunci kejadian atau tindakan tercatat..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs md:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-slate-800"
          />
        </div>

        {/* Dropdown Filters */}
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={machineFilter}
            onChange={(e) => setMachineFilter(e.target.value)}
            className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-500"
          >
            <option value="all">Semua Mesin</option>
            {allMachines.map((m) => (
              <option key={m.id} value={m.id}>
                {m.id} — {m.name}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-500"
          >
            <option value="all">Semua Status</option>
            <option value="normal">Normal</option>
            <option value="perhatian">Perhatian</option>
            <option value="gangguan">Gangguan</option>
          </select>
        </div>
      </div>

      {/* History Table */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 border-b border-slate-200 text-slate-600 font-semibold uppercase tracking-wider text-[11px]">
              <tr>
                <th className="py-3 px-4">Waktu</th>
                <th className="py-3 px-4">Mesin</th>
                <th className="py-3 px-4">Perubahan Status</th>
                <th className="py-3 px-4">Pesan Kejadian / Alarm</th>
                <th className="py-3 px-4">Tindakan Tercatat</th>
                <th className="py-3 px-4">Tindak Lanjut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-4 font-mono text-slate-500 whitespace-nowrap">
                    {log.timestamp}
                  </td>
                  <td className="py-3.5 px-4 font-medium text-slate-900 whitespace-nowrap">
                    <span className="font-mono text-xs font-bold text-orange-600 mr-1.5">
                      {log.machineId}
                    </span>
                    <span>{log.machineName.split(' ')[1] || log.machineName}</span>
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-1.5">
                      <StatusBadge status={log.prevStatus} size="sm" />
                      <ArrowRight className="w-3 h-3 text-slate-400" />
                      <StatusBadge status={log.newStatus} size="sm" />
                    </div>
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-slate-800">
                    {log.eventTitle}
                  </td>
                  <td className="py-3.5 px-4 text-slate-600 max-w-sm">
                    {log.recordedAction}
                  </td>
                  <td className="py-3.5 px-4 text-slate-700 whitespace-nowrap font-medium">
                    <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-800 border border-slate-200 text-[11px]">
                      {log.followUpStatus}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
