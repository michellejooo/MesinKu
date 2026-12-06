import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { 
  Home, 
  Info,
  Activity, 
  Cpu, 
  HelpCircle, 
  AlertOctagon, 
  BookOpen, 
  LifeBuoy, 
  History,
  HardDrive,
  X
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';

export type NavView = 
  | 'home' 
  | 'about'
  | 'monitoring' 
  | 'detail' 
  | 'operation' 
  | 'troubleshooting' 
  | 'learning' 
  | 'technician' 
  | 'history'
  | 'drive';

interface SidebarProps {
  activeView: NavView;
  onSelectView: (view: NavView) => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
  alertCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeView,
  onSelectView,
  isOpenMobile,
  onCloseMobile,
  alertCount
}) => {
  const navItems: { id: NavView; label: string; icon: React.ReactNode; badge?: number | string }[] = [
    { id: 'home', label: 'Home Dashboard', icon: <Home className="w-4 h-4" /> },
    { id: 'about', label: 'Tentang MESIN.KU', icon: <Info className="w-4 h-4" /> },
    { id: 'monitoring', label: 'Pemantauan Mesin', icon: <Activity className="w-4 h-4" /> },
    { id: 'detail', label: 'Detail & Komponen', icon: <Cpu className="w-4 h-4" /> },
    { id: 'operation', label: 'Panduan Operasi (SOP)', icon: <HelpCircle className="w-4 h-4" /> },
    { 
      id: 'troubleshooting', 
      label: 'Gangguan & Peringatan', 
      icon: <AlertOctagon className="w-4 h-4" />,
      badge: alertCount > 0 ? alertCount : undefined 
    },
    { id: 'learning', label: 'Pusat Pembelajaran', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'technician', label: 'Bantuan Teknisi', icon: <LifeBuoy className="w-4 h-4" /> },
    { id: 'history', label: 'Riwayat & Log Mesin', icon: <History className="w-4 h-4" /> },
    { id: 'drive', label: 'Dokumen & Google Drive', icon: <HardDrive className="w-4 h-4" /> }
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      <AnimatePresence>
        {isOpenMobile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onCloseMobile}
            className="fixed inset-0 bg-slate-900/60 z-40 md:hidden backdrop-blur-xs"
          />
        )}
      </AnimatePresence>

      {/* Sidebar Container */}
      <aside className={`
        fixed top-0 bottom-0 left-0 z-50 w-64 bg-slate-900 text-white flex flex-col justify-between border-r border-slate-800 transition-transform duration-200 ease-out
        ${isOpenMobile ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        {/* Brand Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between">
          <div className="cursor-pointer" onClick={() => { onSelectView('home'); onCloseMobile(); }}>
            <BrandLogo size="md" showText={true} />
          </div>

          <button
            onClick={onCloseMobile}
            className="md:hidden p-1.5 text-slate-400 hover:text-white rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation List */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          <div className="px-3 pb-2 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
            Menu Navigasi
          </div>

          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <motion.button
                key={item.id}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  onSelectView(item.id);
                  onCloseMobile();
                }}
                className={`relative w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'text-white font-semibold'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="sidebarActivePill"
                    transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-lg bg-orange-600 shadow-sm shadow-orange-600/30"
                  />
                )}

                <div className="relative z-10 flex items-center gap-3">
                  <span className={isActive ? 'text-white' : 'text-slate-400'}>
                    {item.icon}
                  </span>
                  <span className="whitespace-nowrap">{item.label}</span>
                </div>

                {item.badge !== undefined && (
                  <span className={`relative z-10 text-[10px] font-mono px-1.5 py-0.5 rounded-full ${
                    isActive ? 'bg-orange-800 text-white' : 'bg-rose-500/80 text-white'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Standard Modern Website Sidebar Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/60">
          <div className="flex items-center justify-between text-xs mb-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-slate-300 font-medium text-[11px]">Sistem Berjalan Aktif</span>
            </div>
            <span className="text-[10px] text-slate-500 font-mono">v1.2</span>
          </div>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            MESIN.KU &middot; Asisten Cerdas Pengguna Mesin Industri
          </p>
        </div>
      </aside>
    </>
  );
};
