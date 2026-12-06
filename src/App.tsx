import React, { useState, useEffect } from 'react';
import { User } from 'firebase/auth';
import { MotionConfig, AnimatePresence, motion } from 'motion/react';
import { WelcomeScreen } from './components/WelcomeScreen';
import { Header } from './components/Header';
import { Sidebar, NavView } from './components/Sidebar';
import { MobileBottomNav } from './components/MobileBottomNav';
import { DashboardView } from './views/DashboardView';
import { AboutView } from './views/AboutView';
import { MonitoringView } from './views/MonitoringView';
import { MachineDetailView } from './views/MachineDetailView';
import { OperationGuideView } from './views/OperationGuideView';
import { TroubleshootingView } from './views/TroubleshootingView';
import { LearningCenterView } from './views/LearningCenterView';
import { TechnicianHelpView } from './views/TechnicianHelpView';
import { MachineHistoryView } from './views/MachineHistoryView';
import { GoogleDriveView } from './views/GoogleDriveView';
import { initAuth, googleSignIn, logout } from './services/googleAuth';
import { 
  INITIAL_MACHINES, 
  INITIAL_ALERTS 
} from './data/mockData';
import { Machine, MachineAlert } from './types';

export default function App() {
  // Navigation state
  const [showWelcome, setShowWelcome] = useState<boolean>(true);
  const [currentView, setCurrentView] = useState<NavView>('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  // Google Drive Auth state
  const [needsDriveAuth, setNeedsDriveAuth] = useState<boolean>(true);
  const [driveUser, setDriveUser] = useState<User | null>(null);
  const [isLoggingInDrive, setIsLoggingInDrive] = useState<boolean>(false);
  const [driveAuthError, setDriveAuthError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = initAuth(
      (authUser) => {
        setDriveUser(authUser);
        setNeedsDriveAuth(false);
      },
      () => {
        setDriveUser(null);
        setNeedsDriveAuth(true);
      }
    );
    return () => unsubscribe();
  }, []);

  const handleGoogleLogin = async () => {
    setIsLoggingInDrive(true);
    setDriveAuthError(null);
    try {
      const result = await googleSignIn();
      if (result) {
        setDriveUser(result.user);
        setNeedsDriveAuth(false);
      }
    } catch (err: unknown) {
      setDriveAuthError(
        err instanceof Error
          ? err.message
          : 'Login Google dibatalkan atau gagal. Silakan coba lagi.'
      );
    } finally {
      setIsLoggingInDrive(false);
    }
  };

  const handleGoogleLogout = async () => {
    await logout();
    setDriveUser(null);
    setNeedsDriveAuth(true);
  };

  // Application Data State
  const [machines, setMachines] = useState<Machine[]>(INITIAL_MACHINES);
  const [alerts, setAlerts] = useState<MachineAlert[]>(INITIAL_ALERTS);
  
  // Selected machine context
  const [selectedMachineId, setSelectedMachineId] = useState<string>('PMP-02');
  
  // Pre-fill state for Technician Help when referred from Troubleshooting
  const [techHelpPrefill, setTechHelpPrefill] = useState<{
    machineId?: string;
    description?: string;
    category?: string;
  }>({});

  const selectedMachine = machines.find(m => m.id === selectedMachineId) || machines[0];

  const handleSelectMachine = (id: string) => {
    setSelectedMachineId(id);
  };

  const handleNavigateDetail = (id?: string) => {
    if (id) setSelectedMachineId(id);
    setCurrentView('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateOperation = (id?: string) => {
    if (id) setSelectedMachineId(id);
    setCurrentView('operation');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateTroubleshoot = (id?: string) => {
    if (id) setSelectedMachineId(id);
    setCurrentView('troubleshooting');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleContactTechnicianForAlert = (alert: MachineAlert) => {
    setTechHelpPrefill({
      machineId: alert.machineId,
      description: `[Eskalasi Gangguan: ${alert.title}] - ${alert.meaning}. Tindakan awal telah diperiksa. Mohon penanganan teknisi.`,
      category: alert.machineId === 'PKG-04' ? 'Sensor & Kelistrikan' : 'Suhu & Pelumasan'
    });
    setCurrentView('technician');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const viewTitles: Record<NavView, string> = {
    home: 'Home Dashboard',
    about: 'Tentang MESIN.KU',
    monitoring: 'Pemantauan Mesin Industri',
    detail: `Detail Mesin: ${selectedMachine.name} (${selectedMachine.id})`,
    operation: 'Panduan Pengoperasian (SOP)',
    troubleshooting: 'Gangguan & Peringatan Mesin',
    learning: 'Pusat Pembelajaran Otomasi',
    technician: 'Bantuan Teknisi & Penanganan Kendala',
    history: 'Riwayat & Log Peristiwa Mesin',
    drive: 'Dokumen & Google Drive'
  };

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait">
        {showWelcome ? (
          <motion.div
            key="welcome-screen"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <WelcomeScreen
              onStart={() => {
                setShowWelcome(false);
                setCurrentView('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          </motion.div>
        ) : (
          <motion.div
            key="main-workspace"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="min-h-screen bg-slate-50 text-slate-900 flex flex-col md:flex-row antialiased overflow-x-hidden"
          >
            {/* Sidebar Navigation */}
            <Sidebar
              activeView={currentView}
              onSelectView={(view) => {
                setCurrentView(view);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              isOpenMobile={isMobileMenuOpen}
              onCloseMobile={() => setIsMobileMenuOpen(false)}
              alertCount={alerts.filter(a => a.status === 'Aktif').length}
            />

      {/* Main Workspace Frame */}
      <div className="flex-1 flex flex-col min-w-0 md:pl-64 pb-16 md:pb-0">
        {/* Top Header */}
        <Header
          currentViewTitle={viewTitles[currentView]}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
          onNavigateHelp={() => {
            setCurrentView('technician');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          alerts={alerts}
          onSelectAlert={(alert) => {
            setSelectedMachineId(alert.machineId);
            setCurrentView('troubleshooting');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onNavigateTroubleshoot={() => {
            setCurrentView('troubleshooting');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />

        {/* View Viewport */}
        <main className="flex-1 p-4 md:p-8 max-w-7xl w-full mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            >
              {currentView === 'home' && (
            <DashboardView
              machines={machines}
              alerts={alerts}
              onSelectMachine={handleSelectMachine}
              onNavigate={(view) => {
                setCurrentView(view);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}

          {currentView === 'about' && (
            <AboutView
              onNavigate={(view) => {
                setCurrentView(view);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}

          {currentView === 'monitoring' && (
            <MonitoringView
              machines={machines}
              onSelectMachine={handleSelectMachine}
              onNavigateDetail={() => handleNavigateDetail(selectedMachineId)}
            />
          )}

          {currentView === 'detail' && (
            <MachineDetailView
              machine={selectedMachine}
              allMachines={machines}
              alerts={alerts}
              onSelectMachine={handleSelectMachine}
              onNavigateOperation={handleNavigateOperation}
              onNavigateTroubleshoot={handleNavigateTroubleshoot}
              onBackToMonitoring={() => setCurrentView('monitoring')}
            />
          )}

          {currentView === 'operation' && (
            <OperationGuideView
              initialMachineId={selectedMachineId}
              allMachines={machines}
              onNavigateTechnician={() => {
                setCurrentView('technician');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}

          {currentView === 'troubleshooting' && (
            <TroubleshootingView
              alerts={alerts}
              allMachines={machines}
              initialFilterMachineId={selectedMachineId}
              onNavigateOperation={handleNavigateOperation}
              onContactTechnicianForAlert={handleContactTechnicianForAlert}
            />
          )}

          {currentView === 'learning' && (
            <LearningCenterView />
          )}

          {currentView === 'technician' && (
            <TechnicianHelpView
              allMachines={machines}
              initialMachineId={techHelpPrefill.machineId || selectedMachineId}
              initialDescription={techHelpPrefill.description}
              initialCategory={techHelpPrefill.category}
            />
          )}

          {currentView === 'history' && (
            <MachineHistoryView
              allMachines={machines}
              needsDriveAuth={needsDriveAuth}
              onOpenDrive={() => {
                setCurrentView('drive');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onRequireDriveReauth={() => setNeedsDriveAuth(true)}
            />
          )}

          {currentView === 'drive' && (
            <GoogleDriveView
              user={driveUser}
              needsAuth={needsDriveAuth}
              isLoggingIn={isLoggingInDrive}
              authError={driveAuthError}
              onLogin={handleGoogleLogin}
              onLogout={handleGoogleLogout}
              onRequireReauth={() => setNeedsDriveAuth(true)}
              machines={machines}
              alerts={alerts}
            />
          )}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Clean Footer */}
        <footer className="mt-auto border-t border-slate-200 bg-white px-6 py-4 text-center text-xs text-slate-500">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-700">MESIN.KU</span>
              <span>— Asisten Cerdas Pengguna Mesin Industri</span>
            </div>
            <div className="text-slate-400">
              Platform Edukasi & Panduan Praktis Mesin Pabrik
            </div>
          </div>
        </footer>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <MobileBottomNav
        activeView={currentView}
        onSelectView={(view) => {
          setCurrentView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenMenu={() => setIsMobileMenuOpen(true)}
        alertCount={alerts.filter(a => a.status === 'Aktif').length}
      />
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
