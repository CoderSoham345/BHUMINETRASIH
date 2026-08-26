import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Layers,
  Bell,
  Languages,
  Wifi,
  WifiOff,
  User,
  Settings,
  Shield,
  Sparkles,
  Play,
  Compass,
  ChevronDown,
  Sun,
  Moon,
  HelpCircle,
  Menu,
  Check,
} from 'lucide-react';
import { Language, ScreenId, UserRole } from '../../types';

interface TopHeaderProps {
  onToggleSidebar?: () => void;
}

export const TopHeader: React.FC<TopHeaderProps> = ({ onToggleSidebar }) => {
  const {
    currentScreen,
    navigateTo,
    language,
    setLanguage,
    role,
    setRole,
    isOffline,
    setIsOffline,
    isDarkMode,
    setIsDarkMode,
    startSihTour,
    sihTourStep,
    t,
  } = useApp();

  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [showNotifMenu, setShowNotifMenu] = useState(false);
  const [showScreenDropdown, setShowScreenDropdown] = useState(false);

  const roleLabels: Record<UserRole, { name: string; color: string; icon: any }> = {
    citizen: { name: t.citizenRole, color: 'bg-emerald-700 text-white', icon: User },
    officer: { name: 'Govt Officer', color: 'bg-blue-800 text-white', icon: Shield },
    researcher: { name: t.researcherRole, color: 'bg-purple-800 text-white', icon: Sparkles },
  };

  const languagesList: { code: Language; label: string; native: string }[] = [
    { code: 'en', label: 'English', native: 'English' },
    { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
    { code: 'mr', label: 'Marathi', native: 'मराठी' },
    { code: 'kn', label: 'Kannada', native: 'ಕನ್ನಡ' },
  ];

  const screensList: { id: ScreenId; label: string; category: string }[] = [
    { id: 'officer_dashboard', label: '1. Officer Dashboard (Hub)', category: 'Dashboards' },
    { id: 'village_explorer', label: '2. Village Explorer (LGD Hierarchy)', category: 'Land & GIS' },
    { id: 'village_profile', label: '3. Village Profile (Byatarayanapura)', category: 'Land & GIS' },
    { id: 'gis_map', label: '4. GIS Cadastral Map (Layer Controls)', category: 'Land & GIS' },
    { id: 'land_records', label: '5. Land Records Master Ledger', category: 'Land & GIS' },
    { id: 'record_details', label: '6. Record Details (KA-1273)', category: 'Blockchain & Verification' },
    { id: 'blockchain_verification', label: '7. Blockchain Verification (Match/Mismatch)', category: 'Blockchain & Verification' },
    { id: 'history_timeline', label: '8. Land History Timeline', category: 'Blockchain & Verification' },
    { id: 'anomaly_center', label: '9. Sentinel Anomaly Center', category: 'Cybersecurity & Governance' },
    { id: 'audit_logs', label: '10. System Audit Log', category: 'Cybersecurity & Governance' },
    { id: 'citizen_complaint', label: '11. Citizen Grievance & Tracking', category: 'Citizen Services' },
    { id: 'citizen_dashboard', label: '12. Citizen Dashboard', category: 'Dashboards' },
    { id: 'researcher_dashboard', label: '13. Researcher Dashboard', category: 'Dashboards' },
    { id: 'document_intelligence', label: '14. Document Intelligence & OCR', category: 'AI & Research' },
    { id: 'ai_research_assistant', label: '15. AI Research Assistant (Grounded)', category: 'AI & Research' },
    { id: 'policy_lab', label: '16. Policy Innovation Lab (Simulation)', category: 'AI & Research' },
    { id: 'research_analytics', label: '17. Research Analytics & Trends', category: 'AI & Research' },
    { id: 'village_comparison', label: '18. Village Comparison Matrix', category: 'AI & Research' },
    { id: 'settings', label: '19. Settings & Caching', category: 'System & Legal' },
    { id: 'methodology', label: '20. Methodology & Trust Framework', category: 'System & Legal' },
  ];

  return (
    <header
      id="desktop-top-header"
      className="w-full bg-[#0F4A38] text-white select-none z-40 sticky top-0 shadow-md border-b border-emerald-900/60"
    >
      {/* Top micro bar for national authority */}
      <div className="px-4 sm:px-6 py-1 bg-[#0A382A] flex items-center justify-between text-[11px] font-medium border-b border-emerald-900/50">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          <span className="font-semibold tracking-wide text-emerald-100">
            {t.govOfIndia} • {t.ministryName}
          </span>
          <span className="hidden md:inline-block text-emerald-300/60">•</span>
          <span className="hidden md:inline-block text-emerald-300">
            Theme: Blockchain & Cybersecurity
          </span>
        </div>

        <div className="flex items-center gap-3">
          {/* Offline simulator */}
          <button
            id="header-toggle-offline-btn"
            onClick={() => setIsOffline(!isOffline)}
            title={isOffline ? 'Offline Cache Active' : 'Connected to Server'}
            className={`flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-medium transition-colors ${
              isOffline
                ? 'bg-amber-500/30 text-amber-200 border border-amber-400/40'
                : 'text-emerald-200 hover:bg-emerald-800/60'
            }`}
          >
            {isOffline ? <WifiOff className="w-3 h-3 text-amber-300" /> : <Wifi className="w-3 h-3 text-emerald-300" />}
            <span>{isOffline ? 'Offline Cache' : 'Consortium Active'}</span>
          </button>

          {/* Pilot State Pill */}
          <span className="bg-emerald-800 text-emerald-100 px-2 py-0.5 rounded text-[10px] font-semibold border border-emerald-700/60">
            Karnataka Pilot (LGD)
          </span>
        </div>
      </div>

      {/* Main Command Bar */}
      <div className="px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3">
        {/* Left: Brand & Sidebar toggle */}
        <div className="flex items-center gap-3 min-w-0">
          {onToggleSidebar && (
            <button
              id="header-sidebar-toggle-btn"
              onClick={onToggleSidebar}
              className="lg:hidden p-1.5 rounded-lg bg-emerald-800/80 hover:bg-emerald-800 text-white"
              aria-label="Toggle navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          )}

          <div
            onClick={() => navigateTo(role === 'officer' ? 'officer_dashboard' : role === 'citizen' ? 'citizen_dashboard' : 'researcher_dashboard')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-xl bg-emerald-600 border border-emerald-400/40 flex items-center justify-center shadow-inner group-hover:scale-105 transition-transform">
              <Layers className="w-5 h-5 text-emerald-100" />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-base sm:text-lg tracking-tight leading-none text-white">
                  BHUMI-NETRA
                </span>
                <span className="text-[10px] bg-amber-400/20 text-amber-300 px-1.5 py-0.2 rounded font-mono font-bold border border-amber-400/30">
                  SIH26019
                </span>
              </div>
              <p className="text-[11px] text-emerald-200/90 leading-tight hidden sm:block font-medium">
                Trusted Digital Intelligence for Land Governance
              </p>
            </div>
          </div>
        </div>

        {/* Right: Actions, Tour, Role, Language, Notifications */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* SIH 16-Step Guided Tour Button */}
          <button
            id="sih-start-tour-button"
            onClick={startSihTour}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all ${
              sihTourStep !== null
                ? 'bg-amber-400 text-zinc-950 animate-pulse ring-2 ring-amber-300'
                : 'bg-emerald-600 hover:bg-emerald-500 text-white active:scale-95'
            }`}
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span className="hidden sm:inline">
              {sihTourStep !== null ? `SIH Tour: Step ${sihTourStep}/16` : 'SIH Evaluator Tour'}
            </span>
          </button>

          {/* Quick Screen Jump Dropdown */}
          <div className="relative hidden md:block">
            <button
              id="screen-selector-btn"
              onClick={() => {
                setShowScreenDropdown(!showScreenDropdown);
                setShowRoleMenu(false);
                setShowLangMenu(false);
                setShowNotifMenu(false);
              }}
              className="px-2.5 py-1.5 rounded-xl bg-emerald-900/80 hover:bg-emerald-800 text-emerald-100 text-xs font-medium flex items-center gap-1.5 border border-emerald-700/50"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Screen Jump</span>
              <ChevronDown className="w-3 h-3 opacity-70" />
            </button>

            {showScreenDropdown && (
              <div
                id="screen-selector-dropdown"
                className="absolute right-0 mt-2 w-80 max-h-[70vh] overflow-y-auto bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl border border-zinc-200 dark:border-zinc-800 p-2 z-50 text-zinc-900 dark:text-zinc-100"
              >
                <div className="px-3 py-1.5 text-[11px] font-bold text-zinc-400 uppercase tracking-wider border-b border-zinc-100 dark:border-zinc-800">
                  SIH26019 Modules
                </div>
                <div className="py-1 space-y-0.5">
                  {screensList.map((sc) => (
                    <button
                      key={sc.id}
                      onClick={() => {
                        navigateTo(sc.id);
                        setShowScreenDropdown(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs transition-colors flex items-center justify-between ${
                        currentScreen === sc.id
                          ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200 font-bold'
                          : 'hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
                      }`}
                    >
                      <span className="truncate">{sc.label}</span>
                      {currentScreen === sc.id && (
                        <span className="text-xs text-emerald-600 dark:text-emerald-400 font-bold">✓</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Active Role Selector */}
          <div className="relative">
            <button
              id="header-role-badge-btn"
              onClick={() => {
                setShowRoleMenu(!showRoleMenu);
                setShowLangMenu(false);
                setShowNotifMenu(false);
                setShowScreenDropdown(false);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 border border-white/20 hover:opacity-90 transition-opacity ${roleLabels[role].color}`}
            >
              {React.createElement(roleLabels[role].icon, { className: 'w-3.5 h-3.5' })}
              <span className="hidden sm:inline">{roleLabels[role].name}</span>
              <ChevronDown className="w-3 h-3 opacity-80" />
            </button>

            {showRoleMenu && (
              <div
                id="header-role-dropdown"
                className="absolute right-0 mt-2 w-56 bg-white dark:bg-zinc-900 rounded-2xl shadow-xl border border-zinc-200 dark:border-zinc-800 p-2 z-50 text-zinc-900 dark:text-zinc-100"
              >
                <div className="px-3 py-1.5 text-[11px] font-bold text-zinc-400 uppercase tracking-wider">
                  Select User Perspective
                </div>
                {(['officer', 'citizen', 'researcher'] as UserRole[]).map((r) => (
                  <button
                    key={r}
                    onClick={() => {
                      setRole(r);
                      setShowRoleMenu(false);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between transition-colors ${
                      role === r
                        ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 font-bold'
                        : 'hover:bg-zinc-100 dark:hover:bg-zinc-800'
                    }`}
                  >
                    <span className="capitalize">{r === 'officer' ? 'Govt Officer' : r}</span>
                    {role === r && <Check className="w-3.5 h-3.5 text-emerald-600" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Multilingual Selector */}
          <div className="relative">
            <button
              id="header-lang-btn"
              onClick={() => {
                setShowLangMenu(!showLangMenu);
                setShowRoleMenu(false);
                setShowNotifMenu(false);
                setShowScreenDropdown(false);
              }}
              className="p-2 rounded-xl bg-emerald-900/80 hover:bg-emerald-800 transition-colors flex items-center gap-1.5 text-xs text-white border border-emerald-700/50"
              aria-label="Language Selector"
            >
              <Languages className="w-4 h-4" />
              <span className="hidden xl:inline uppercase font-bold text-[10px]">{language}</span>
            </button>

            {showLangMenu && (
              <div
                id="header-lang-dropdown"
                className="absolute right-0 mt-2 w-48 bg-white dark:bg-zinc-900 rounded-2xl shadow-xl border border-zinc-200 dark:border-zinc-800 p-2 z-50 text-zinc-900 dark:text-zinc-100"
              >
                <div className="px-3 py-1.5 text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
                  {t.chooseLanguage}
                </div>
                {languagesList.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => {
                      setLanguage(l.code);
                      setShowLangMenu(false);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between transition-colors ${
                      language === l.code
                        ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 font-bold'
                        : 'hover:bg-zinc-100 dark:hover:bg-zinc-800'
                    }`}
                  >
                    <span>{l.native}</span>
                    <span className="text-[10px] text-zinc-400 uppercase font-mono">{l.code}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Notification Center */}
          <div className="relative">
            <button
              id="header-notif-btn"
              onClick={() => {
                setShowNotifMenu(!showNotifMenu);
                setShowLangMenu(false);
                setShowRoleMenu(false);
                setShowScreenDropdown(false);
              }}
              className="p-2 rounded-xl bg-emerald-900/80 hover:bg-emerald-800 transition-colors relative text-white border border-emerald-700/50"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-amber-400 ring-2 ring-emerald-900" />
            </button>

            {showNotifMenu && (
              <div
                id="header-notif-dropdown"
                className="absolute right-0 mt-2 w-80 bg-white dark:bg-zinc-900 rounded-2xl shadow-xl border border-zinc-200 dark:border-zinc-800 p-3 z-50 text-zinc-900 dark:text-zinc-100"
              >
                <div className="flex items-center justify-between pb-2 border-b border-zinc-100 dark:border-zinc-800 text-xs font-bold text-zinc-700 dark:text-zinc-300">
                  <span>Security & Integrity Alerts</span>
                  <span className="text-[10px] bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300 px-2 py-0.5 rounded-full font-bold">
                    3 New
                  </span>
                </div>
                <div className="space-y-2 pt-2">
                  <div
                    onClick={() => {
                      navigateTo('blockchain_verification');
                      setShowNotifMenu(false);
                    }}
                    className="p-2.5 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/40 text-xs cursor-pointer hover:bg-red-100 transition-colors"
                  >
                    <p className="font-bold text-red-900 dark:text-red-200 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-red-600 inline-block" />
                      CRITICAL: Blockchain Hash Mismatch
                    </p>
                    <p className="text-[11px] text-zinc-600 dark:text-zinc-400 mt-1">
                      Record KA-1273 (Byatarayanapura) differs from block root.
                    </p>
                  </div>
                  <div
                    onClick={() => {
                      navigateTo('anomaly_center');
                      setShowNotifMenu(false);
                    }}
                    className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/40 text-xs cursor-pointer hover:bg-amber-100 transition-colors"
                  >
                    <p className="font-bold text-amber-900 dark:text-amber-200 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-amber-500 inline-block" />
                      HIGH: Unusual Area Modification
                    </p>
                    <p className="text-[11px] text-zinc-600 dark:text-zinc-400 mt-1">
                      Record KA-8291 flagged for +1.80 Ha expansion.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Theme switcher */}
          <button
            id="header-theme-toggle-btn"
            onClick={() => setIsDarkMode(!isDarkMode)}
            title="Toggle theme"
            className="p-2 rounded-xl bg-emerald-900/80 hover:bg-emerald-800 text-emerald-200 border border-emerald-700/50"
          >
            {isDarkMode ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Settings button */}
          <button
            id="header-settings-btn"
            onClick={() => navigateTo('settings')}
            className="p-2 rounded-xl bg-emerald-900/80 hover:bg-emerald-800 text-emerald-200 border border-emerald-700/50"
            title="Settings & System Config"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
