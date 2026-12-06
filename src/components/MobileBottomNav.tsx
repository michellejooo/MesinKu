import React from 'react';
import { motion } from 'motion/react';
import {
  Home,
  Activity,
  HelpCircle,
  AlertOctagon,
  LayoutGrid,
} from 'lucide-react';
import { NavView } from './Sidebar';

interface MobileBottomNavProps {
  activeView: NavView;
  onSelectView: (view: NavView) => void;
  onOpenMenu: () => void;
  alertCount: number;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeView,
  onSelectView,
  onOpenMenu,
  alertCount,
}) => {
  const primaryViews: NavView[] = ['home', 'monitoring', 'operation', 'troubleshooting'];
  const isSecondaryViewActive = !primaryViews.includes(activeView);

  const tabs: {
    id: NavView | 'menu';
    label: string;
    icon: React.ReactNode;
    isActive: boolean;
    badge?: number;
    onClick: () => void;
  }[] = [
    {
      id: 'home',
      label: 'Home',
      icon: <Home className="w-5 h-5" />,
      isActive: activeView === 'home',
      onClick: () => onSelectView('home'),
    },
    {
      id: 'monitoring',
      label: 'Pantau',
      icon: <Activity className="w-5 h-5" />,
      isActive: activeView === 'monitoring',
      onClick: () => onSelectView('monitoring'),
    },
    {
      id: 'operation',
      label: 'Panduan',
      icon: <HelpCircle className="w-5 h-5" />,
      isActive: activeView === 'operation',
      onClick: () => onSelectView('operation'),
    },
    {
      id: 'troubleshooting',
      label: 'Kendala',
      icon: <AlertOctagon className="w-5 h-5" />,
      isActive: activeView === 'troubleshooting',
      badge: alertCount > 0 ? alertCount : undefined,
      onClick: () => onSelectView('troubleshooting'),
    },
    {
      id: 'menu',
      label: 'Lainnya',
      icon: <LayoutGrid className="w-5 h-5" />,
      isActive: isSecondaryViewActive,
      onClick: onOpenMenu,
    },
  ];

  return (
    <motion.nav
      initial={{ y: 24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      aria-label="Navigasi Cepat Mobile"
      className="fixed bottom-0 left-0 right-0 z-30 md:hidden bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-[0_-4px_16px_rgba(15,23,42,0.06)]"
    >
      <div className="grid grid-cols-5 items-center h-16 px-1">
        {tabs.map((tab) => (
          <motion.button
            key={tab.id}
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={tab.onClick}
            className={`relative min-h-[44px] w-full flex flex-col items-center justify-center rounded-xl transition-colors cursor-pointer ${
              tab.isActive
                ? 'text-orange-600'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            {/* Gliding active top indicator */}
            {tab.isActive && (
              <motion.span
                layoutId="mobileBottomActiveBar"
                transition={{ type: 'spring', stiffness: 480, damping: 34 }}
                aria-hidden="true"
                className="absolute top-0.5 w-7 h-0.5 rounded-full bg-orange-600"
              />
            )}

            <motion.div
              animate={{
                scale: tab.isActive ? 1.08 : 1,
                y: tab.isActive ? -1 : 0,
              }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex items-center justify-center"
            >
              {tab.icon}
              {tab.badge !== undefined && (
                <span className="absolute -top-1.5 -right-2.5 flex h-4 min-w-[16px] items-center justify-center px-1 rounded-full bg-rose-600 text-[9px] font-bold text-white leading-none">
                  {tab.badge}
                </span>
              )}
            </motion.div>

            <span
              className={`text-[10px] leading-none mt-1 whitespace-nowrap tracking-tight ${
                tab.isActive ? 'font-bold' : 'font-medium'
              }`}
            >
              {tab.label}
            </span>
          </motion.button>
        ))}
      </div>
    </motion.nav>
  );
};
