import React, { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, LifeBuoy, Bell, AlertTriangle, AlertOctagon, CheckCircle2, ArrowRight, X } from 'lucide-react';
import { MachineAlert } from '../types';

interface HeaderProps {
  currentViewTitle: string;
  onOpenMobileMenu: () => void;
  onNavigateHelp: () => void;
  alerts?: MachineAlert[];
  onSelectAlert?: (alert: MachineAlert) => void;
  onNavigateTroubleshoot?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentViewTitle,
  onOpenMobileMenu,
  onNavigateHelp,
  alerts = [],
  onSelectAlert,
  onNavigateTroubleshoot
}) => {
  const [isOpenNotification, setIsOpenNotification] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Active alerts that represent machines with issues (kritis or sedang)
  const activeAlerts = alerts.filter(a => a.status === 'Aktif');

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpenNotification(false);
      }
    };

    if (isOpenNotification) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpenNotification]);

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 px-3 sm:px-4 md:px-8 py-2.5 sm:py-3.5 flex items-center justify-between gap-2 sm:gap-4">
      {/* Zone 1: Mobile toggle + Breadcrumb / Title */}
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        <button
          onClick={onOpenMobileMenu}
          className="md:hidden p-1.5 sm:p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors shrink-0"
          aria-label="Buka Menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
          <span className="text-xs font-semibold text-orange-600 bg-orange-50 px-2 py-0.5 rounded border border-orange-200 hidden sm:inline-block shrink-0">
            MESIN.KU
          </span>
          <span className="text-slate-300 hidden sm:inline-block shrink-0">/</span>
          <h1 className="text-sm sm:text-base md:text-lg font-bold text-slate-900 tracking-tight truncate max-w-[140px] xs:max-w-[200px] sm:max-w-none">
            {currentViewTitle}
          </h1>
        </div>
      </div>

      {/* Zone 2: Actions (Notification Bell + Bantuan Teknisi) */}
      <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
        {/* Lonceng Notifikasi Kendala Mesin */}
        <div className="relative" ref={dropdownRef}>
          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={() => setIsOpenNotification(!isOpenNotification)}
            className={`relative p-2 rounded-xl transition-colors cursor-pointer ${
              isOpenNotification
                ? 'bg-orange-100 text-orange-700'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
            title="Notifikasi Kendala Mesin"
            aria-label="Notifikasi Kendala Mesin"
          >
            <Bell className="w-5 h-5" />

            {/* Notification Badge if machines have issues */}
            {activeAlerts.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-4.5 min-w-[18px] items-center justify-center px-1 rounded-full bg-rose-600 text-[10px] font-bold text-white shadow-xs">
                {activeAlerts.length}
              </span>
            )}
          </motion.button>

          {/* Interactive Notification Popover (Full fit on mobile, dropdown on desktop) */}
          <AnimatePresence>
            {isOpenNotification && (
              <>
                {/* Mobile backdrop */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="fixed inset-0 bg-slate-900/50 z-40 md:hidden backdrop-blur-xs"
                  onClick={() => setIsOpenNotification(false)}
                />

                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: -6 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -4 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="fixed inset-x-3 top-16 md:absolute md:inset-auto md:right-0 md:top-full md:mt-2 w-auto md:w-96 max-w-full md:max-w-md bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden z-50 text-xs flex flex-col max-h-[80vh] origin-top-right"
                >
                {/* Popover Header */}
                <div className="p-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between shrink-0">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-orange-100 text-orange-700 flex items-center justify-center font-bold shrink-0">
                      <Bell className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm leading-tight">
                        Pemberitahuan Mesin
                      </h3>
                      <p className="text-[11px] text-slate-500">
                        {activeAlerts.length} mesin memerlukan penanganan
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setIsOpenNotification(false)}
                    className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200/60 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Alert Items List */}
                <div className="overflow-y-auto divide-y divide-slate-100 flex-1">
                  {activeAlerts.length > 0 ? (
                    activeAlerts.map((alert) => {
                      const isKritis = alert.priority === 'kritis';

                      return (
                        <div
                          key={alert.id}
                          onClick={() => {
                            if (onSelectAlert) onSelectAlert(alert);
                            else if (onNavigateTroubleshoot) onNavigateTroubleshoot();
                            setIsOpenNotification(false);
                          }}
                          className="p-3.5 hover:bg-orange-50/50 transition-colors cursor-pointer group"
                        >
                          <div className="flex items-start gap-2.5">
                            <div className={`p-1.5 rounded-lg shrink-0 mt-0.5 ${
                              isKritis ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'
                            }`}>
                              {isKritis ? (
                                <AlertOctagon className="w-4 h-4" />
                              ) : (
                                <AlertTriangle className="w-4 h-4" />
                              )}
                            </div>

                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-1 mb-0.5">
                                <span className="font-bold text-slate-900 group-hover:text-orange-600 transition-colors truncate">
                                  {alert.machineName}
                                </span>
                                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0 ${
                                  isKritis ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'
                                }`}>
                                  {isKritis ? 'Gangguan' : 'Perhatian'}
                                </span>
                              </div>

                              <p className="text-slate-700 text-xs font-semibold">
                                {alert.title}
                              </p>

                              <p className="text-[11px] text-slate-500 mt-1 line-clamp-2">
                                {alert.meaning}
                              </p>

                              <div className="mt-2 flex items-center justify-between text-[10px] text-slate-400">
                                <span className="font-mono">{alert.timestamp}</span>
                                <span className="text-orange-600 font-semibold group-hover:underline flex items-center gap-0.5">
                                  Cek Masalah →
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <div className="p-6 text-center text-slate-400">
                      <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-1.5" />
                      <p className="font-bold text-slate-700">Semua Mesin Aman</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">Tidak ada kendala aktif saat ini.</p>
                    </div>
                  )}
                </div>

                {/* Popover Footer */}
                <div className="p-3 bg-slate-50 border-t border-slate-200 shrink-0">
                  <button
                    onClick={() => {
                      if (onNavigateTroubleshoot) onNavigateTroubleshoot();
                      setIsOpenNotification(false);
                    }}
                    className="w-full py-2 px-3 bg-white hover:bg-slate-100 text-slate-800 font-bold rounded-lg border border-slate-200 flex items-center justify-center gap-1.5 text-xs transition-colors cursor-pointer"
                  >
                    <span>Buka Semua Peringatan (Troubleshooting)</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            </>
            )}
          </AnimatePresence>
        </div>

        {/* Primary Help Button (Clean and responsive) */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={onNavigateHelp}
          className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-2 text-xs sm:text-xs md:text-sm font-semibold text-white bg-orange-600 hover:bg-orange-700 active:bg-orange-800 rounded-lg shadow-sm shadow-orange-500/20 transition-colors whitespace-nowrap cursor-pointer shrink-0"
        >
          <LifeBuoy className="w-4 h-4 shrink-0" />
          <span className="hidden sm:inline">Bantuan Teknisi</span>
          <span className="sm:hidden">Bantuan</span>
        </motion.button>
      </div>
    </header>
  );
};
