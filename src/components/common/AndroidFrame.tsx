import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Smartphone,
  Maximize2,
  Minimize2,
  Play,
  Sun,
  Moon,
  Compass,
  Layers,
  ChevronDown,
  Shield,
  User,
  Sparkles,
  Info,
} from 'lucide-react';
import { ScreenId, UserRole } from '../../types';
import { SihDemoTour } from './SihDemoTour';

export const AndroidFrame: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    currentScreen,
    navigateTo,
    role,
    setRole,
    isDarkMode,
    setIsDarkMode,
    isDeviceFrame,
    setIsDeviceFrame,
    startSihTour,
    sihTourStep,
    t,
  } = useApp();

  const [showScreenDropdown, setShowScreenDropdown] = useState(false);

  const screensList: { id: ScreenId; label: string; category: string }[] = [
    { id: 'splash', label: '1. Splash Screen', category: 'Auth & Onboarding' },
    { id: 'onboarding', label: '2. Onboarding (3 Slides)', category: 'Auth & Onboarding' },
    { id: 'language_select', label: '3. Language Selection', category: 'Auth & Onboarding' },
    { id: 'login', label: '4. Login & Demo Auth', category: 'Auth & Onboarding' },
    { id: 'role_select', label: '5. Role Selection', category: 'Auth & Onboarding' },
    { id: 'citizen_dashboard', label: '6. Citizen Dashboard', category: 'Dashboards' },
    { id: 'officer_dashboard', label: '7. Officer Dashboard', category: 'Dashboards' },
    { id: 'researcher_dashboard', label: '8. Researcher Dashboard', category: 'Dashboards' },
    { id: 'village_explorer', label: '9. Village Explorer (Cascading LGD)', category: 'Land & GIS' },
    { id: 'village_profile', label: '10. Village Profile (Byatarayanapura)', category: 'Land & GIS' },
    { id: 'gis_map', label: '11. GIS Cadastral Map (Layer Controls)', category: 'Land & GIS' },
    { id: 'land_records', label: '12. Land Records Ledger', category: 'Land & GIS' },
    { id: 'record_details', label: '13. Record Details (KA-1273)', category: 'Blockchain & Verification' },
    { id: 'blockchain_verification', label: '14. Blockchain Verification (Match/Mismatch)', category: 'Blockchain & Verification' },
    { id: 'history_timeline', label: '15. Land History Timeline', category: 'Blockchain & Verification' },
    { id: 'anomaly_center', label: '16. Anomaly Detection Center', category: 'Cybersecurity & Governance' },
    { id: 'audit_log', label: '17. System Audit Log', category: 'Cybersecurity & Governance' },
    { id: 'citizen_complaint', label: '18. Citizen Grievance & Tracking', category: 'Citizen Services' },
    { id: 'document_intelligence', label: '19. Document Intelligence & OCR', category: 'AI & Research' },
    { id: 'ai_research_assistant', label: '20. AI Research Assistant (Grounded)', category: 'AI & Research' },
    { id: 'policy_lab', label: '21. Policy Innovation Lab (Simulation)', category: 'AI & Research' },
    { id: 'research_analytics', label: '22. Research Analytics & Trends', category: 'AI & Research' },
    { id: 'village_comparison', label: '23. Village Comparison Matrix', category: 'AI & Research' },
    { id: 'settings', label: '24. Settings & Caching', category: 'System & Legal' },
    { id: 'methodology', label: '25. Methodology & Disclaimers', category: 'System & Legal' },
  ];

  return (
    <div
      id="app-root-wrapper"
      className={`min-h-screen transition-colors duration-200 ${
        isDarkMode ? 'bg-zinc-950 text-zinc-100 dark' : 'bg-stone-100 text-zinc-900'
      }`}
    >
      {/* Top Professional Control Bar for SIH Evaluation */}
      <nav
        id="sih-evaluator-toolbar"
        className="w-full bg-[#0A382A] text-white px-3 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2 shadow-md border-b border-emerald-900/60 select-none z-50 sticky top-0"
      >
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="w-7 h-7 rounded-md bg-emerald-600 flex items-center justify-center font-bold text-white text-xs shadow-inner ring-1 ring-emerald-400/40">
            BN
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-xs sm:text-sm tracking-wide">BHUMI-NETRA</span>
              <span className="text-[10px] bg-amber-400/20 text-amber-300 px-1.5 py-0.2 rounded font-mono border border-amber-400/30">
                SIH26019
              </span>
            </div>
            <p className="text-[10px] text-emerald-300 hidden md:block">
              Ministry of Rural Development • Blockchain & Cybersecurity Theme
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {/* Quick SIH Demo Tour Button */}
          <button
            id="sih-start-tour-button"
            onClick={startSihTour}
            className={`px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all ${
              sihTourStep !== null
                ? 'bg-amber-400 text-zinc-950 animate-pulse ring-2 ring-amber-300'
                : 'bg-emerald-600 hover:bg-emerald-500 text-white active:scale-95'
            }`}
          >
            <Play className="w-3 h-3 fill-current" />
            <span className="hidden xs:inline">
              {sihTourStep !== null ? `Tour Step ${sihTourStep}/16` : 'SIH Demo Tour'}
            </span>
          </button>

          {/* Quick Screen Switcher Dropdown */}
          <div className="relative">
            <button
              id="screen-selector-btn"
              onClick={() => setShowScreenDropdown(!showScreenDropdown)}
              className="px-2.5 py-1 rounded-lg bg-emerald-900/80 hover:bg-emerald-800 text-emerald-100 text-xs font-medium flex items-center gap-1 border border-emerald-700/50"
            >
              <Compass className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Screen Jump</span>
              <ChevronDown className="w-3 h-3 opacity-70" />
            </button>

            {showScreenDropdown && (
              <div
                id="screen-selector-dropdown"
                className="absolute right-0 mt-1 w-72 max-h-[75vh] overflow-y-auto bg-white dark:bg-zinc-900 rounded-xl shadow-2xl border border-zinc-200 dark:border-zinc-800 p-2 z-50 text-zinc-900 dark:text-zinc-100"
              >
                <div className="px-2 py-1 text-[11px] font-bold text-zinc-500 uppercase tracking-wider border-b border-zinc-100 dark:border-zinc-800">
                  Select Screen to Preview
                </div>
                <div className="py-1 space-y-0.5">
                  {screensList.map((sc) => (
                    <button
                      key={sc.id}
                      onClick={() => {
                        navigateTo(sc.id);
                        setShowScreenDropdown(false);
                      }}
                      className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors flex items-center justify-between ${
                        currentScreen === sc.id
                          ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200 font-bold'
                          : 'hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
                      }`}
                    >
                      <span className="truncate">{sc.label}</span>
                      {currentScreen === sc.id && (
                        <span className="text-[10px] text-emerald-600 dark:text-emerald-400">●</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Quick Role Switch Buttons */}
          <div className="hidden lg:flex items-center bg-emerald-950/60 rounded-lg p-0.5 border border-emerald-800/40 text-xs">
            {(['citizen', 'officer', 'researcher'] as UserRole[]).map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={`px-2 py-0.5 rounded-md font-medium text-[11px] capitalize transition-colors ${
                  role === r
                    ? 'bg-emerald-600 text-white font-bold shadow-xs'
                    : 'text-emerald-300 hover:text-white'
                }`}
              >
                {r === 'officer' ? 'Officer' : r}
              </button>
            ))}
          </div>

          {/* Device Frame Toggle */}
          <button
            id="toggle-device-frame-btn"
            onClick={() => setIsDeviceFrame(!isDeviceFrame)}
            title={isDeviceFrame ? 'Switch to Full-bleed view' : 'Switch to Android Frame'}
            className="p-1.5 rounded-lg bg-emerald-900/60 hover:bg-emerald-800 text-emerald-200 border border-emerald-700/40 text-xs flex items-center gap-1"
          >
            {isDeviceFrame ? <Maximize2 className="w-3.5 h-3.5" /> : <Smartphone className="w-3.5 h-3.5" />}
            <span className="hidden xl:inline">{isDeviceFrame ? 'Full' : 'Mobile'}</span>
          </button>

          {/* Dark / Light Toggle */}
          <button
            id="toggle-theme-btn"
            onClick={() => setIsDarkMode(!isDarkMode)}
            title="Toggle theme"
            className="p-1.5 rounded-lg bg-emerald-900/60 hover:bg-emerald-800 text-emerald-200 border border-emerald-700/40"
          >
            {isDarkMode ? <Sun className="w-3.5 h-3.5 text-amber-300" /> : <Moon className="w-3.5 h-3.5" />}
          </button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="w-full flex justify-center items-start py-2 sm:py-6 px-0 sm:px-4">
        {isDeviceFrame ? (
          /* Realistic Native Android Device Mockup */
          <div
            id="android-phone-frame"
            className="relative w-full max-w-[430px] h-[92vh] max-h-[880px] bg-zinc-950 rounded-[42px] p-3 shadow-2xl ring-1 ring-zinc-800/80 ring-offset-4 ring-offset-stone-200 dark:ring-offset-zinc-900 flex flex-col transition-all duration-300"
          >
            {/* Camera Punch Hole & Top Bezel */}
            <div className="relative w-full flex items-center justify-between px-6 pt-1 pb-1 z-50 bg-[#0A382A] text-white rounded-t-[32px] text-[11px] font-mono">
              <span className="font-semibold text-emerald-100">9:41</span>
              {/* Front Camera Pill */}
              <div className="w-4 h-4 rounded-full bg-zinc-950 ring-2 ring-zinc-800 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-zinc-900" />
              </div>
              <div className="flex items-center gap-1.5 text-emerald-100">
                <span className="text-[10px] font-bold">5G</span>
                {/* Battery Icon */}
                <div className="w-5 h-2.5 rounded-xs border border-white/80 p-0.5 flex items-center">
                  <div className="w-full h-full bg-emerald-400 rounded-xs" />
                </div>
              </div>
            </div>

            {/* Android Screen Display Container */}
            <div
              id="android-screen-viewport"
              className="flex-1 w-full overflow-y-auto overflow-x-hidden rounded-b-[32px] bg-[#F4F8F5] dark:bg-zinc-900 flex flex-col scroll-smooth relative"
            >
              {children}
            </div>

            {/* Android Bottom Gesture Navigation Pill */}
            <div className="w-full pt-2 pb-0.5 flex justify-center items-center bg-zinc-950 rounded-b-[42px]">
              <div className="w-32 h-1 rounded-full bg-zinc-600/80 hover:bg-zinc-400 transition-colors" />
            </div>
          </div>
        ) : (
          /* Fullscreen Responsive Mode */
          <div
            id="fullscreen-app-container"
            className="w-full max-w-4xl min-h-[85vh] bg-[#F4F8F5] dark:bg-zinc-900 rounded-2xl shadow-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden flex flex-col"
          >
            {children}
          </div>
        )}
      </main>

      {/* SIH Tour Floating Presentation Banner */}
      <SihDemoTour />
    </div>
  );
};
