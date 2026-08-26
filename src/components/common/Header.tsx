import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  ArrowLeft,
  Bell,
  Languages,
  Wifi,
  WifiOff,
  User,
  Settings,
  HelpCircle,
  Shield,
  Layers,
  Sparkles,
} from 'lucide-react';
import { Language, UserRole } from '../../types';

interface HeaderProps {
  title?: string;
  subtitle?: string;
  showBack?: boolean;
  showSearch?: boolean;
  actions?: React.ReactNode;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  subtitle,
  showBack = false,
  actions,
}) => {
  const {
    currentScreen,
    goBack,
    canGoBack,
    language,
    setLanguage,
    role,
    setRole,
    isOffline,
    setIsOffline,
    navigateTo,
    t,
  } = useApp();

  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [showNotifMenu, setShowNotifMenu] = useState(false);

  const roleLabels: Record<UserRole, { name: string; color: string; icon: any }> = {
    citizen: { name: t.citizenRole, color: 'bg-emerald-700 text-white', icon: User },
    officer: { name: t.officerRole, color: 'bg-blue-800 text-white', icon: Shield },
    researcher: { name: t.researcherRole, color: 'bg-purple-800 text-white', icon: Sparkles },
  };

  const languagesList: { code: Language; label: string; native: string }[] = [
    { code: 'en', label: 'English', native: 'English' },
    { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
    { code: 'mr', label: 'Marathi', native: 'मराठी' },
    { code: 'kn', label: 'Kannada', native: 'ಕನ್ನಡ' },
  ];

  return (
    <header
      id="app-header"
      className="sticky top-0 z-40 bg-[#0F4A38] text-white shadow-md select-none transition-colors"
    >
      {/* Top micro bar for government identity & status */}
      <div className="px-4 py-1.5 bg-[#0A382A] flex items-center justify-between text-[11px] font-medium border-b border-emerald-900/40">
        <div className="flex items-center gap-1.5 opacity-90">
          <div className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block animate-pulse" />
          <span className="font-semibold tracking-wide">
            {t.govOfIndia} • {t.ministryName}
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          {/* Offline simulator toggle button */}
          <button
            id="header-toggle-offline-btn"
            onClick={() => setIsOffline(!isOffline)}
            title={isOffline ? 'Offline Cache Active' : 'Connected to Server'}
            className={`flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] transition-colors ${
              isOffline
                ? 'bg-amber-500/30 text-amber-200 border border-amber-400/40'
                : 'text-emerald-200 hover:bg-emerald-800/60'
            }`}
          >
            {isOffline ? <WifiOff className="w-3 h-3 text-amber-300" /> : <Wifi className="w-3 h-3 text-emerald-300" />}
            <span>{isOffline ? 'Offline' : 'Online'}</span>
          </button>

          {/* Pilot State Pill */}
          <span className="hidden sm:inline-block bg-emerald-800/80 text-emerald-100 px-1.5 py-0.2 rounded text-[10px] border border-emerald-700/60">
            Karnataka Pilot
          </span>
        </div>
      </div>

      {/* Main App Bar */}
      <div className="px-4 py-2.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          {showBack || canGoBack ? (
            <button
              id="header-back-button"
              onClick={goBack}
              className="p-1.5 -ml-1 rounded-full hover:bg-emerald-800 active:bg-emerald-900 transition-colors"
              aria-label="Back"
            >
              <ArrowLeft className="w-5 h-5 text-white" />
            </button>
          ) : (
            <button
              id="header-logo-button"
              onClick={() => navigateTo('village_explorer')}
              className="flex items-center gap-2 group text-left"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-600 border border-emerald-400/40 flex items-center justify-center shadow-inner group-hover:scale-105 transition-transform">
                <Layers className="w-4 h-4 text-emerald-100" />
              </div>
            </button>
          )}

          <div className="min-w-0 flex-1">
            <h1 className="text-base sm:text-lg font-bold leading-tight truncate text-white">
              {title || t.appName}
            </h1>
            {subtitle ? (
              <p className="text-[11px] text-emerald-200/90 truncate">{subtitle}</p>
            ) : (
              <p className="text-[10px] text-emerald-300/80 truncate font-mono">
                {t.tagline}
              </p>
            )}
          </div>
        </div>

        {/* Right Action Icons */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          {actions}

          {/* Role selector badge */}
          <div className="relative">
            <button
              id="header-role-badge-btn"
              onClick={() => {
                setShowRoleMenu(!showRoleMenu);
                setShowLangMenu(false);
                setShowNotifMenu(false);
              }}
              className={`px-2 py-1 rounded-full text-[11px] font-semibold flex items-center gap-1 border border-white/20 hover:opacity-90 transition-opacity ${roleLabels[role].color}`}
            >
              {React.createElement(roleLabels[role].icon, { className: 'w-3 h-3' })}
              <span className="hidden xs:inline">{roleLabels[role].name}</span>
            </button>

            {showRoleMenu && (
              <div
                id="header-role-dropdown"
                className="absolute right-0 mt-2 w-56 bg-white dark:bg-zinc-900 rounded-xl shadow-xl border border-zinc-200 dark:border-zinc-800 p-1.5 z-50 text-zinc-900 dark:text-zinc-100"
              >
                <div className="px-2.5 py-1.5 text-[11px] font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                  Switch Active Role
                </div>
                {(['citizen', 'officer', 'researcher'] as UserRole[]).map((r) => (
                  <button
                    key={r}
                    onClick={() => {
                      setRole(r);
                      setShowRoleMenu(false);
                    }}
                    className={`w-full text-left px-2.5 py-2 rounded-lg text-xs flex items-center justify-between transition-colors ${
                      role === r
                        ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 font-semibold'
                        : 'hover:bg-zinc-100 dark:hover:bg-zinc-800'
                    }`}
                  >
                    <span className="capitalize">{r === 'officer' ? 'Govt Officer' : r}</span>
                    {role === r && <span className="text-emerald-600 text-xs">✓ Active</span>}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Language selector toggle */}
          <div className="relative">
            <button
              id="header-lang-btn"
              onClick={() => {
                setShowLangMenu(!showLangMenu);
                setShowRoleMenu(false);
                setShowNotifMenu(false);
              }}
              className="p-1.5 rounded-full hover:bg-emerald-800/80 active:bg-emerald-900 transition-colors flex items-center text-xs text-white"
              aria-label="Language Selector"
            >
              <Languages className="w-4 h-4" />
            </button>

            {showLangMenu && (
              <div
                id="header-lang-dropdown"
                className="absolute right-0 mt-2 w-44 bg-white dark:bg-zinc-900 rounded-xl shadow-xl border border-zinc-200 dark:border-zinc-800 p-1.5 z-50 text-zinc-900 dark:text-zinc-100"
              >
                <div className="px-2.5 py-1 text-[10px] font-bold text-zinc-500 uppercase tracking-wider">
                  {t.chooseLanguage}
                </div>
                {languagesList.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => {
                      setLanguage(l.code);
                      setShowLangMenu(false);
                    }}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between transition-colors ${
                      language === l.code
                        ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 font-semibold'
                        : 'hover:bg-zinc-100 dark:hover:bg-zinc-800'
                    }`}
                  >
                    <span>{l.native}</span>
                    <span className="text-[10px] text-zinc-400 uppercase">{l.code}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Notification icon */}
          <div className="relative">
            <button
              id="header-notif-btn"
              onClick={() => {
                setShowNotifMenu(!showNotifMenu);
                setShowLangMenu(false);
                setShowRoleMenu(false);
              }}
              className="p-1.5 rounded-full hover:bg-emerald-800/80 active:bg-emerald-900 transition-colors relative text-white"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-amber-400 ring-2 ring-emerald-900" />
            </button>

            {showNotifMenu && (
              <div
                id="header-notif-dropdown"
                className="absolute right-0 mt-2 w-72 bg-white dark:bg-zinc-900 rounded-xl shadow-xl border border-zinc-200 dark:border-zinc-800 p-2.5 z-50 text-zinc-900 dark:text-zinc-100"
              >
                <div className="flex items-center justify-between pb-1.5 border-b border-zinc-100 dark:border-zinc-800 text-xs font-bold text-zinc-700 dark:text-zinc-300">
                  <span>Integrity & Governance Alerts</span>
                  <span className="text-[10px] bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300 px-1.5 py-0.2 rounded-full">
                    3 New
                  </span>
                </div>
                <div className="space-y-2 pt-2">
                  <div
                    onClick={() => {
                      navigateTo('blockchain_verification');
                      setShowNotifMenu(false);
                    }}
                    className="p-2 rounded-lg bg-red-50/70 dark:bg-red-950/30 border border-red-200/60 dark:border-red-900/40 text-xs cursor-pointer hover:bg-red-100/60 transition-colors"
                  >
                    <p className="font-semibold text-red-900 dark:text-red-200">
                      ⚠ Blockchain Hash Mismatch
                    </p>
                    <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                      Record KA-1273 (Byatarayanapura) differs from block root.
                    </p>
                  </div>
                  <div
                    onClick={() => {
                      navigateTo('anomaly_center');
                      setShowNotifMenu(false);
                    }}
                    className="p-2 rounded-lg bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/60 dark:border-amber-900/40 text-xs cursor-pointer hover:bg-amber-100/60 transition-colors"
                  >
                    <p className="font-semibold text-amber-900 dark:text-amber-200">
                      ⚠ Unusual Area Modification
                    </p>
                    <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                      Record KA-8291 flagged for +1.80 Ha expansion.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Settings / Info button */}
          <button
            id="header-settings-btn"
            onClick={() => navigateTo('settings')}
            className="p-1.5 rounded-full hover:bg-emerald-800/80 active:bg-emerald-900 transition-colors text-white"
            aria-label="Settings"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
