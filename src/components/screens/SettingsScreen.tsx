import React from 'react';
import { useApp } from '../../context/AppContext';
import { TrustBadge } from '../common/TrustBadge';
import {
  Globe,
  Users,
  Wifi,
  WifiOff,
  Moon,
  Sun,
  ShieldCheck,
  BookOpen,
  Info,
  Sparkles,
  ChevronRight,
  Database,
  RefreshCw,
  Play,
  RotateCcw,
} from 'lucide-react';
import { Language, UserRole } from '../../types';

export const SettingsScreen: React.FC = () => {
  const {
    language,
    setLanguage,
    userRole,
    setUserRole,
    isOffline,
    setIsOffline,
    isDarkMode,
    setIsDarkMode,
    startSihTour,
    navigateTo,
    t,
  } = useApp();

  return (
    <div id="settings-desktop" className="space-y-6 w-full pb-10">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 font-medium">
            <span>System</span>
            <span>/</span>
            <span>Platform Configuration</span>
            <span>/</span>
            <span className="text-emerald-700 dark:text-emerald-400 font-bold">Preferences</span>
          </div>
          <h1 className="text-2xl font-extrabold text-zinc-900 dark:text-white mt-1">
            Platform Settings & SIH 2026 Evaluation Hub
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Configure system language, user role simulation, network resilience mode, and judge demonstration flow.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <TrustBadge status="prototype_data" customText="SIH 2026 EVALUATION READY" size="md" />
        </div>
      </div>

      {/* SIH Hackathon Demo Card */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-[#0F4A38] via-[#155A44] to-[#1E6B52] text-white shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="text-[10px] bg-emerald-400 text-zinc-950 font-bold px-2 py-0.5 rounded uppercase tracking-wider">
              Hackathon Evaluation
            </span>
            <span className="text-xs text-emerald-200">SIH26019 Prototype Demonstration</span>
          </div>
          <h3 className="text-xl font-extrabold text-white">
            16-Step Guided SIH Judge Walkthrough Tour
          </h3>
          <p className="text-xs text-emerald-100 max-w-xl">
            Automatically guides the evaluator across all 4 pillars: LGD spatial hierarchy, blockchain verification, sentinel anomalies, and grounded Gemini research.
          </p>
        </div>

        <button
          onClick={startSihTour}
          className="px-6 py-3 rounded-2xl bg-white hover:bg-emerald-50 text-emerald-950 font-bold text-xs flex items-center gap-2 shadow-md transition-all shrink-0"
        >
          <Play className="w-4 h-4 fill-emerald-900 text-emerald-900" />
          <span>Launch 16-Step Guided Tour</span>
        </button>
      </div>

      {/* 2-Column Grid of Settings Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Card 1: User Role Simulator */}
        <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
          <div className="flex items-center gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
            <Users className="w-4 h-4 text-emerald-700" />
            <h3 className="font-extrabold text-sm text-zinc-900 dark:text-white uppercase tracking-wider">
              Active User Persona
            </h3>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'officer', label: 'Revenue Officer', role: 'officer' },
              { id: 'citizen', label: 'Citizen (Farmer)', role: 'citizen' },
              { id: 'researcher', label: 'Policy Researcher', role: 'researcher' },
            ].map((r) => (
              <button
                key={r.id}
                onClick={() => setUserRole(r.role as UserRole)}
                className={`p-3 rounded-2xl text-xs font-bold transition-all ${
                  userRole === r.role
                    ? 'bg-emerald-700 text-white shadow-xs'
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>

        {/* Card 2: Language Localization */}
        <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
          <div className="flex items-center gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
            <Globe className="w-4 h-4 text-emerald-700" />
            <h3 className="font-extrabold text-sm text-zinc-900 dark:text-white uppercase tracking-wider">
              System Language
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setLanguage('en')}
              className={`p-3 rounded-2xl text-xs font-bold transition-all ${
                language === 'en'
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200'
              }`}
            >
              English (Government Standard)
            </button>
            <button
              onClick={() => setLanguage('kn')}
              className={`p-3 rounded-2xl text-xs font-bold transition-all ${
                language === 'kn'
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200'
              }`}
            >
              ಕನ್ನಡ (Karnataka State)
            </button>
          </div>
        </div>

        {/* Card 3: Network & Simulation Toggles */}
        <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
          <div className="flex items-center gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
            <Wifi className="w-4 h-4 text-emerald-700" />
            <h3 className="font-extrabold text-sm text-zinc-900 dark:text-white uppercase tracking-wider">
              Network Resilience Simulation
            </h3>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-xs text-zinc-600 dark:text-zinc-400">
              Offline Field Mode (IndexedDB caching for rural field surveyors)
            </span>
            <button
              onClick={() => setIsOffline(!isOffline)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                isOffline ? 'bg-amber-600 text-white' : 'bg-zinc-200 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-300'
              }`}
            >
              {isOffline ? 'Offline Active' : 'Online'}
            </button>
          </div>
        </div>

        {/* Card 4: Theme Mode */}
        <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
          <div className="flex items-center gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
            <Moon className="w-4 h-4 text-emerald-700" />
            <h3 className="font-extrabold text-sm text-zinc-900 dark:text-white uppercase tracking-wider">
              Display Theme
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setIsDarkMode(false)}
              className={`p-3 rounded-2xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                !isDarkMode
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
              }`}
            >
              <Sun className="w-4 h-4" />
              <span>Gov Light Theme</span>
            </button>
            <button
              onClick={() => setIsDarkMode(true)}
              className={`p-3 rounded-2xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                isDarkMode
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
              }`}
            >
              <Moon className="w-4 h-4" />
              <span>Dark Command Center</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
