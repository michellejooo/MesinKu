import React, { useState, useEffect, useCallback, useRef } from 'react';
import { User } from 'firebase/auth';
import {
  FolderOpen,
  FileText,
  Image as ImageIcon,
  File as FileIcon,
  Search,
  RefreshCw,
  Upload,
  FolderPlus,
  ExternalLink,
  Trash2,
  Pencil,
  Eye,
  LogOut,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  HardDrive,
  FileSpreadsheet,
  X,
  ArrowLeft,
} from 'lucide-react';
import { Machine, MachineAlert } from '../types';
import { GoogleSignInButton } from '../components/GoogleSignInButton';
import { ConfirmActionModal } from '../components/ConfirmActionModal';
import {
  DriveFile,
  DriveAuthExpiredError,
  listDriveFiles,
  createDriveFolder,
  uploadDriveFile,
  renameDriveFile,
  deleteDriveFile,
  fetchDriveFileTextPreview,
} from '../services/googleDrive';

interface GoogleDriveViewProps {
  user: User | null;
  needsAuth: boolean;
  isLoggingIn: boolean;
  authError: string | null;
  onLogin: () => Promise<void>;
  onLogout: () => Promise<void>;
  onRequireReauth: () => void;
  machines: Machine[];
  alerts: MachineAlert[];
}

interface BreadcrumbItem {
  id: string;
  name: string;
}

export const GoogleDriveView: React.FC<GoogleDriveViewProps> = ({
  user,
  needsAuth,
  isLoggingIn,
  authError,
  onLogin,
  onLogout,
  onRequireReauth,
  machines,
  alerts,
}) => {
  const [files, setFiles] = useState<DriveFile[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const [breadcrumbs, setBreadcrumbs] = useState<BreadcrumbItem[]>([
    { id: 'root-all', name: 'Semua File Drive' },
  ]);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [mimeFilter, setMimeFilter] = useState<'all' | 'folder' | 'document' | 'image'>('all');

  // Create folder UI
  const [showNewFolderForm, setShowNewFolderForm] = useState<boolean>(false);
  const [newFolderName, setNewFolderName] = useState<string>('Arsip MESIN.KU');
  const [isUploading, setIsUploading] = useState<boolean>(false);

  // Rename state & confirmation
  const [renameTarget, setRenameTarget] = useState<DriveFile | null>(null);
  const [renameInput, setRenameInput] = useState<string>('');

  // Pending confirmation dialog state (for Rename / Delete)
  const [confirmState, setConfirmState] = useState<{
    type: 'delete' | 'rename';
    file: DriveFile;
    newName?: string;
  } | null>(null);
  const [isMutating, setIsMutating] = useState<boolean>(false);

  // File preview state
  const [previewFile, setPreviewFile] = useState<DriveFile | null>(null);
  const [previewText, setPreviewText] = useState<string>('');
  const [isLoadingPreview, setIsLoadingPreview] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const currentFolder = breadcrumbs[breadcrumbs.length - 1];

  const showToast = (msg: string) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(null), 4500);
  };

  const loadFiles = useCallback(async () => {
    if (needsAuth) return;
    setIsLoading(true);
    setErrorMsg(null);
    try {
      const result = await listDriveFiles({
        folderId: currentFolder.id,
        searchQuery,
        mimeFilter,
      });
      setFiles(result);
    } catch (err: unknown) {
      if (err instanceof DriveAuthExpiredError) {
        onRequireReauth();
      } else {
        setErrorMsg(err instanceof Error ? err.message : 'Gagal memuat file dari Google Drive.');
      }
    } finally {
      setIsLoading(false);
    }
  }, [needsAuth, currentFolder.id, searchQuery, mimeFilter, onRequireReauth]);

  useEffect(() => {
    if (!needsAuth) {
      loadFiles();
    }
  }, [needsAuth, loadFiles]);

  const handleOpenFolder = (folder: DriveFile) => {
    setBreadcrumbs((prev) => [...prev, { id: folder.id, name: folder.name }]);
  };

  const handleBreadcrumbClick = (index: number) => {
    setBreadcrumbs((prev) => prev.slice(0, index + 1));
  };

  const handleCreateFolder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFolderName.trim()) return;
    setIsUploading(true);
    setErrorMsg(null);
    try {
      await createDriveFolder(newFolderName.trim(), currentFolder.id);
      setShowNewFolderForm(false);
      setNewFolderName('');
      showToast('Folder baru berhasil dibuat di Google Drive.');
      await loadFiles();
    } catch (err: unknown) {
      if (err instanceof DriveAuthExpiredError) {
        onRequireReauth();
      } else {
        setErrorMsg(err instanceof Error ? err.message : 'Gagal membuat folder.');
      }
    } finally {
      setIsUploading(false);
    }
  };

  const handleUploadLocalFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (!selected) return;
    setIsUploading(true);
    setErrorMsg(null);
    try {
      await uploadDriveFile({
        name: selected.name,
        content: selected,
        mimeType: selected.type || 'application/octet-stream',
        parentFolderId: currentFolder.id,
      });
      showToast(`File "${selected.name}" berhasil diunggah ke Google Drive.`);
      await loadFiles();
    } catch (err: unknown) {
      if (err instanceof DriveAuthExpiredError) {
        onRequireReauth();
      } else {
        setErrorMsg(err instanceof Error ? err.message : 'Gagal mengunggah file.');
      }
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleSaveMachineReport = async () => {
    setIsUploading(true);
    setErrorMsg(null);
    try {
      const dateStamp = new Date().toISOString().slice(0, 10);
      const reportLines = [
        `LAPORAN KONDISI MESIN PABRIK - MESIN.KU`,
        `Tanggal Ekspor: ${new Date().toLocaleString('id-ID')}`,
        `Operator: ${user?.displayName || user?.email || 'Operator MESIN.KU'}`,
        `==================================================`,
        ``,
        `RINGKASAN UNIT MESIN (${machines.length} Unit):`,
        ...machines.map(
          (m) =>
            `- [${m.id}] ${m.name} (${m.location}) | Status: ${m.statusLabel} | Suhu: ${m.temperature}°C | Putaran: ${m.speedOrRpm} ${m.speedUnit} | Getaran: ${m.vibration} mm/s`
        ),
        ``,
        `DAFTAR PERINGATAN AKTIF (${alerts.filter((a) => a.status === 'Aktif').length}):`,
        ...alerts
          .filter((a) => a.status === 'Aktif')
          .map(
            (a) =>
              `- [${a.machineId}] ${a.machineName}: ${a.title} (${a.priority.toUpperCase()}) -> ${a.meaning}`
          ),
      ];

      const fileName = `Laporan_Kondisi_Mesin_${dateStamp}.txt`;
      await uploadDriveFile({
        name: fileName,
        content: reportLines.join('\n'),
        mimeType: 'text/plain',
        parentFolderId: currentFolder.id,
      });
      showToast(`Laporan "${fileName}" berhasil disimpan ke Google Drive.`);
      await loadFiles();
    } catch (err: unknown) {
      if (err instanceof DriveAuthExpiredError) {
        onRequireReauth();
      } else {
        setErrorMsg(err instanceof Error ? err.message : 'Gagal menyimpan laporan ke Google Drive.');
      }
    } finally {
      setIsUploading(false);
    }
  };

  const handleRequestRename = (file: DriveFile) => {
    setRenameTarget(file);
    setRenameInput(file.name);
  };

  const handleSubmitRenameInput = (e: React.FormEvent) => {
    e.preventDefault();
    if (!renameTarget || !renameInput.trim() || renameInput.trim() === renameTarget.name) {
      setRenameTarget(null);
      return;
    }
    setConfirmState({
      type: 'rename',
      file: renameTarget,
      newName: renameInput.trim(),
    });
    setRenameTarget(null);
  };

  const handleConfirmMutation = async () => {
    if (!confirmState) return;
    setIsMutating(true);
    setErrorMsg(null);
    try {
      if (confirmState.type === 'delete') {
        await deleteDriveFile(confirmState.file.id);
        showToast(`File "${confirmState.file.name}" telah dihapus dari Google Drive.`);
      } else if (confirmState.type === 'rename' && confirmState.newName) {
        await renameDriveFile(confirmState.file.id, confirmState.newName);
        showToast(
          `Nama file diubah menjadi "${confirmState.newName}" di Google Drive.`
        );
      }
      setConfirmState(null);
      await loadFiles();
    } catch (err: unknown) {
      setConfirmState(null);
      if (err instanceof DriveAuthExpiredError) {
        onRequireReauth();
      } else {
        setErrorMsg(err instanceof Error ? err.message : 'Operasi Google Drive gagal.');
      }
    } finally {
      setIsMutating(false);
    }
  };

  const handlePreviewFile = async (file: DriveFile) => {
    setPreviewFile(file);
    setPreviewText('');
    setIsLoadingPreview(true);
    try {
      const content = await fetchDriveFileTextPreview(file);
      setPreviewText(content || '(File kosong)');
    } catch (err: unknown) {
      if (err instanceof DriveAuthExpiredError) {
        setPreviewFile(null);
        onRequireReauth();
      } else {
        setPreviewText(
          err instanceof Error
            ? err.message
            : 'Pratinjau teks tidak tersedia untuk jenis file ini. Gunakan tombol Buka di Drive.'
        );
      }
    } finally {
      setIsLoadingPreview(false);
    }
  };

  const renderFileIcon = (mimeType: string) => {
    if (mimeType === 'application/vnd.google-apps.folder') {
      return <FolderOpen className="w-5 h-5 text-amber-500" />;
    }
    if (mimeType.includes('spreadsheet') || mimeType.includes('csv')) {
      return <FileSpreadsheet className="w-5 h-5 text-emerald-600" />;
    }
    if (mimeType.startsWith('image/')) {
      return <ImageIcon className="w-5 h-5 text-sky-600" />;
    }
    if (
      mimeType.includes('document') ||
      mimeType.includes('pdf') ||
      mimeType.startsWith('text/')
    ) {
      return <FileText className="w-5 h-5 text-orange-600" />;
    }
    return <FileIcon className="w-5 h-5 text-slate-500" />;
  };

  const formatFileSize = (size?: string) => {
    if (!size) return '—';
    const bytes = Number(size);
    if (Number.isNaN(bytes)) return '—';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const formatDate = (iso?: string) => {
    if (!iso) return '—';
    try {
      return new Date(iso).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });
    } catch {
      return iso;
    }
  };

  const canPreviewText = (mimeType: string) =>
    mimeType.startsWith('text/') ||
    mimeType === 'application/json' ||
    mimeType === 'application/vnd.google-apps.document' ||
    mimeType === 'application/vnd.google-apps.spreadsheet';

  // Unauthenticated View
  if (needsAuth) {
    return (
      <div className="space-y-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-10 shadow-xs max-w-2xl mx-auto text-center">
          <div className="w-14 h-14 rounded-2xl bg-orange-50 border border-orange-200 text-orange-600 flex items-center justify-center mx-auto mb-4">
            <HardDrive className="w-7 h-7" />
          </div>

          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight">
            Hubungkan Google Drive ke MESIN.KU
          </h2>
          <p className="text-xs md:text-sm text-slate-600 mt-2 leading-relaxed max-w-lg mx-auto">
            Masuk dengan akun Google Anda untuk menelusuri dokumen SOP pabrik, mencadangkan laporan kondisi mesin, dan mengelola arsip pemantauan langsung di Google Drive.
          </p>

          {authError && (
            <div className="mt-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 flex items-center justify-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{authError}</span>
            </div>
          )}

          <div className="mt-6 flex justify-center">
            <GoogleSignInButton
              onClick={onLogin}
              disabled={isLoggingIn}
              label={isLoggingIn ? 'Menghubungkan...' : 'Sign in with Google'}
            />
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-xs font-bold text-slate-900">1. Akses SOP & Manual</div>
              <p className="text-[11px] text-slate-500 mt-1">
                Cari dan baca dokumen panduan mesin yang tersimpan di Drive Anda.
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-xs font-bold text-slate-900">2. Simpan Laporan</div>
              <p className="text-[11px] text-slate-500 mt-1">
                Cadangkan kondisi suhu, getaran, dan peringatan mesin sekali klik.
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-xs font-bold text-slate-900">3. Kendali Aman</div>
              <p className="text-[11px] text-slate-500 mt-1">
                Setiap perubahan atau penghapusan file selalu meminta konfirmasi Anda.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Connected Account & Quick Actions Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          {user?.photoURL ? (
            <img
              src={user.photoURL}
              alt={user.displayName || 'Profil Google'}
              className="w-10 h-10 rounded-full border border-slate-200 shrink-0"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-700 font-bold flex items-center justify-center shrink-0">
              {(user?.email || 'G')[0].toUpperCase()}
            </div>
          )}
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm font-bold text-slate-900 truncate">
                {user?.displayName || 'Akun Google Terhubung'}
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                <CheckCircle2 className="w-3 h-3" />
                Google Drive Aktif
              </span>
            </div>
            <p className="text-xs text-slate-500 truncate">{user?.email}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleSaveMachineReport}
            disabled={isUploading}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold rounded-xl shadow-xs transition-colors cursor-pointer disabled:opacity-50"
          >
            <FileText className="w-4 h-4 shrink-0" />
            <span>Simpan Laporan Mesin ke Drive</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
            className="inline-flex items-center gap-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-xl transition-colors cursor-pointer disabled:opacity-50"
          >
            <Upload className="w-4 h-4 shrink-0" />
            <span>Unggah File</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            onChange={handleUploadLocalFile}
            className="hidden"
          />

          <button
            type="button"
            onClick={() => setShowNewFolderForm((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
          >
            <FolderPlus className="w-4 h-4 shrink-0" />
            <span>Folder Baru</span>
          </button>

          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center gap-1.5 px-3 py-2 bg-white hover:bg-rose-50 text-slate-600 hover:text-rose-700 border border-slate-200 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span>Putuskan</span>
          </button>
        </div>
      </div>

      {/* Status / Error Notifications */}
      {statusMsg && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-medium flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{statusMsg}</span>
          </div>
          <button
            type="button"
            onClick={() => setStatusMsg(null)}
            className="text-emerald-700 hover:text-emerald-900"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {errorMsg && (
        <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs sm:text-sm font-medium flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{errorMsg}</span>
          </div>
          <button
            type="button"
            onClick={() => setErrorMsg(null)}
            className="text-rose-700 hover:text-rose-900"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* New Folder Inline Form */}
      {showNewFolderForm && (
        <form
          onSubmit={handleCreateFolder}
          className="bg-white border border-orange-200 rounded-2xl p-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shadow-xs"
        >
          <input
            type="text"
            value={newFolderName}
            onChange={(e) => setNewFolderName(e.target.value)}
            placeholder="Nama folder baru di Google Drive..."
            className="flex-1 px-3.5 py-2 text-xs sm:text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
            required
          />
          <div className="flex items-center gap-2">
            <button
              type="submit"
              disabled={isUploading}
              className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold rounded-xl cursor-pointer disabled:opacity-50"
            >
              Buat Folder
            </button>
            <button
              type="button"
              onClick={() => setShowNewFolderForm(false)}
              className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl cursor-pointer"
            >
              Batal
            </button>
          </div>
        </form>
      )}

      {/* Search, Filter & Breadcrumb Toolbar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-1.5 flex-wrap text-xs">
            {breadcrumbs.length > 1 && (
              <button
                type="button"
                onClick={() => handleBreadcrumbClick(breadcrumbs.length - 2)}
                className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 mr-1 cursor-pointer"
                title="Kembali ke folder sebelumnya"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
            )}
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={crumb.id}>
                {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-400" />}
                <button
                  type="button"
                  onClick={() => handleBreadcrumbClick(idx)}
                  className={`px-2 py-1 rounded-lg font-semibold transition-colors cursor-pointer ${
                    idx === breadcrumbs.length - 1
                      ? 'bg-orange-50 text-orange-700 border border-orange-200'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {crumb.name}
                </button>
              </React.Fragment>
            ))}
          </div>

          {/* Search + Refresh */}
          <div className="flex items-center gap-2">
            <div className="relative flex-1 md:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari file atau folder Drive..."
                className="w-full pl-9 pr-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <button
              type="button"
              onClick={loadFiles}
              disabled={isLoading}
              className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              title="Muat ulang daftar file"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-slate-100">
          {(
            [
              { id: 'all', label: 'Semua File' },
              { id: 'folder', label: 'Folder' },
              { id: 'document', label: 'Dokumen & Laporan' },
              { id: 'image', label: 'Foto & Gambar' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMimeFilter(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                mimeFilter === tab.id
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* File List */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
        {isLoading ? (
          <div className="p-10 text-center text-xs text-slate-500">
            <RefreshCw className="w-6 h-6 animate-spin text-orange-600 mx-auto mb-2" />
            Memuat daftar file dari Google Drive...
          </div>
        ) : files.length === 0 ? (
          <div className="p-10 text-center">
            <FolderOpen className="w-9 h-9 text-slate-300 mx-auto mb-2" />
            <p className="text-sm font-bold text-slate-700">Tidak ada file ditemukan</p>
            <p className="text-xs text-slate-500 mt-1">
              Coba ubah kata kunci pencarian atau simpan laporan mesin MESIN.KU ke folder ini.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {files.map((file) => {
              const isFolder = file.mimeType === 'application/vnd.google-apps.folder';
              const isRenamingThis = renameTarget?.id === file.id;

              return (
                <div
                  key={file.id}
                  className="p-3.5 sm:p-4 hover:bg-slate-50/80 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-start sm:items-center gap-3 min-w-0 flex-1">
                    <div className="p-2 rounded-xl bg-slate-100 shrink-0">
                      {renderFileIcon(file.mimeType)}
                    </div>

                    <div className="min-w-0 flex-1">
                      {isRenamingThis ? (
                        <form
                          onSubmit={handleSubmitRenameInput}
                          className="flex flex-wrap items-center gap-2"
                        >
                          <input
                            type="text"
                            value={renameInput}
                            onChange={(e) => setRenameInput(e.target.value)}
                            className="px-2.5 py-1 text-xs sm:text-sm border border-orange-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 min-w-[180px]"
                            autoFocus
                          />
                          <button
                            type="submit"
                            className="px-2.5 py-1 bg-orange-600 text-white text-xs font-bold rounded-lg cursor-pointer"
                          >
                            Lanjut
                          </button>
                          <button
                            type="button"
                            onClick={() => setRenameTarget(null)}
                            className="px-2.5 py-1 bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg cursor-pointer"
                          >
                            Batal
                          </button>
                        </form>
                      ) : (
                        <>
                          {isFolder ? (
                            <button
                              type="button"
                              onClick={() => handleOpenFolder(file)}
                              className="text-sm font-bold text-slate-900 hover:text-orange-600 text-left truncate block max-w-full cursor-pointer"
                            >
                              {file.name}
                            </button>
                          ) : (
                            <div className="text-sm font-bold text-slate-900 truncate">
                              {file.name}
                            </div>
                          )}
                          <div className="text-[11px] text-slate-500 flex flex-wrap items-center gap-2 mt-0.5">
                            <span>Diubah {formatDate(file.modifiedTime)}</span>
                            <span>&middot;</span>
                            <span>{isFolder ? 'Folder' : formatFileSize(file.size)}</span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Row Actions */}
                  {!isRenamingThis && (
                    <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-center">
                      {isFolder && (
                        <button
                          type="button"
                          onClick={() => handleOpenFolder(file)}
                          className="px-2.5 py-1.5 text-xs font-semibold text-orange-700 bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors cursor-pointer"
                        >
                          Buka Folder
                        </button>
                      )}

                      {!isFolder && canPreviewText(file.mimeType) && (
                        <button
                          type="button"
                          onClick={() => handlePreviewFile(file)}
                          className="p-2 text-slate-600 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-colors cursor-pointer"
                          title="Pratinjau isi file"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      )}

                      {file.webViewLink && (
                        <a
                          href={file.webViewLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
                          title="Buka di Google Drive"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => handleRequestRename(file)}
                        className="p-2 text-slate-600 hover:text-amber-700 hover:bg-amber-50 rounded-lg transition-colors cursor-pointer"
                        title="Ubah nama"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => setConfirmState({ type: 'delete', file })}
                        className="p-2 text-slate-600 hover:text-rose-700 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                        title="Hapus file"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Text Preview Modal */}
      {previewFile && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white border border-slate-200 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[85vh] flex flex-col overflow-hidden">
            <div className="p-4 border-b border-slate-200 flex items-center justify-between gap-3 bg-slate-50">
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-slate-900 truncate">
                  {previewFile.name}
                </h3>
                <p className="text-[11px] text-slate-500">Pratinjau Dokumen Google Drive</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {previewFile.webViewLink && (
                  <a
                    href={previewFile.webViewLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-orange-700 bg-orange-50 hover:bg-orange-100 rounded-lg"
                  >
                    <span>Buka di Drive</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setPreviewFile(null)}
                  className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-200/70 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-4 overflow-y-auto flex-1 bg-slate-950 text-slate-100 font-mono text-xs leading-relaxed whitespace-pre-wrap">
              {isLoadingPreview ? 'Memuat isi dokumen...' : previewText}
            </div>
          </div>
        </div>
      )}

      {/* Explicit Confirmation Modal for Rename or Delete */}
      <ConfirmActionModal
        isOpen={Boolean(confirmState)}
        title={
          confirmState?.type === 'delete'
            ? 'Hapus File dari Google Drive?'
            : 'Ubah Nama File di Google Drive?'
        }
        description={
          confirmState?.type === 'delete'
            ? 'Tindakan ini akan menghapus file berikut secara permanen dari Google Drive Anda dan tidak dapat dibatalkan.'
            : `Nama file di Google Drive akan diubah menjadi "${confirmState?.newName ?? ''}". Pastikan perubahan ini sesuai.`
        }
        targetItemName={confirmState?.file.name}
        confirmLabel={
          confirmState?.type === 'delete' ? 'Ya, Hapus Permanen' : 'Ya, Ubah Nama'
        }
        variant={confirmState?.type === 'delete' ? 'danger' : 'warning'}
        isProcessing={isMutating}
        onConfirm={handleConfirmMutation}
        onCancel={() => setConfirmState(null)}
      />
    </div>
  );
};
