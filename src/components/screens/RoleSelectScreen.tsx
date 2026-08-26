import React from 'react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';
import { User, Shield, Sparkles, Check, ChevronRight, FileText, Database, Map } from 'lucide-react';
import { TrustBadge } from '../common/TrustBadge';

export const RoleSelectScreen: React.FC = () => {
  const { role, setRole, navigateTo, t } = useApp();

  const roles: {
    id: UserRole;
    title: string;
    badge: string;
    description: string;
    capabilities: string[];
    icon: any;
    accent: string;
    border: string;
    bg: string;
  }[] = [
    {
      id: 'citizen',
      title: t.citizenRole,
      badge: 'Public Portal',
      description: 'Search land parcels by survey number, verify ownership status, and file grievances.',
      capabilities: ['View Cadastral Records', 'Verify Blockchain Hash', 'Track Mutation Complaints', 'Download Certified RTC'],
      icon: User,
      accent: 'text-emerald-700 dark:text-emerald-300',
      border: 'border-emerald-600 ring-2 ring-emerald-600/20',
      bg: 'bg-emerald-50/70 dark:bg-emerald-950/40',
    },
    {
      id: 'officer',
      title: t.officerRole,
      badge: 'Revenue Administration',
      description: 'Review cadastral boundaries, investigate anomaly alerts, inspect hash mismatches, and audit mutations.',
      capabilities: ['Anomaly Sentinel & Alerts', 'Cadastral GIS Overlays', 'Cryptographic State Verification', 'Audit Trail Ledger'],
      icon: Shield,
      accent: 'text-blue-700 dark:text-blue-300',
      border: 'border-blue-600 ring-2 ring-blue-600/20',
      bg: 'bg-blue-50/70 dark:bg-blue-950/40',
    },
    {
      id: 'researcher',
      title: t.researcherRole,
      badge: 'Policy & Spatial Lab',
      description: 'Analyze longitudinal land-use trends, simulate policy impacts, and query grounded Gemini AI models.',
      capabilities: ['Policy Innovation Sandbox', 'Grounded Gemini AI Research', 'Multi-Village Comparison', 'LGD & Satellite Datasets'],
      icon: Sparkles,
      accent: 'text-purple-700 dark:text-purple-300',
      border: 'border-purple-600 ring-2 ring-purple-600/20',
      bg: 'bg-purple-50/70 dark:bg-purple-950/40',
    },
  ];

  const handleContinue = () => {
    if (role === 'citizen') navigateTo('citizen_dashboard');
    else if (role === 'officer') navigateTo('officer_dashboard');
    else navigateTo('researcher_dashboard');
  };

  return (
    <div
      id="role-select-screen"
      className="flex-1 flex flex-col justify-between bg-white dark:bg-zinc-950 p-6 select-none"
    >
      {/* Header */}
      <div className="pt-2 text-center">
        <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white">
          {t.selectRole}
        </h2>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
          {t.roleDescription}
        </p>
      </div>

      {/* Role Cards List */}
      <div className="space-y-3 my-auto max-w-md mx-auto w-full">
        {roles.map((r) => {
          const isSelected = role === r.id;
          const Icon = r.icon;

          return (
            <button
              key={r.id}
              id={`role-card-${r.id}`}
              onClick={() => setRole(r.id)}
              className={`w-full p-4 rounded-2xl border text-left transition-all duration-200 ${
                isSelected
                  ? `${r.border} ${r.bg} shadow-md`
                  : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/30 hover:bg-zinc-100 dark:hover:bg-zinc-800/60'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white shadow-xs ${
                      r.id === 'citizen'
                        ? 'bg-emerald-700'
                        : r.id === 'officer'
                        ? 'bg-blue-800'
                        : 'bg-purple-800'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-sm text-zinc-900 dark:text-white">
                        {r.title}
                      </h3>
                      <span className="text-[10px] font-semibold px-2 py-0.2 rounded-full bg-zinc-200/80 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                        {r.badge}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 leading-snug">
                      {r.description}
                    </p>
                  </div>
                </div>

                <div
                  className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 border mt-1 ${
                    isSelected
                      ? 'bg-emerald-700 border-emerald-700 text-white'
                      : 'border-zinc-300 dark:border-zinc-700'
                  }`}
                >
                  {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                </div>
              </div>

              {/* Capabilities pills */}
              <div className="flex flex-wrap gap-1.5 mt-3 pt-2.5 border-t border-zinc-200/60 dark:border-zinc-800/60">
                {r.capabilities.map((cap, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] bg-white/80 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 px-2 py-0.5 rounded-md border border-zinc-200/60 dark:border-zinc-800"
                  >
                    • {cap}
                  </span>
                ))}
              </div>
            </button>
          );
        })}
      </div>

      {/* Continue */}
      <div className="pb-4">
        <button
          id="role-continue-btn"
          onClick={handleContinue}
          className="w-full py-3 px-4 bg-emerald-800 hover:bg-emerald-700 active:scale-98 text-white font-bold rounded-xl text-sm flex items-center justify-center gap-2 shadow-md transition-all"
        >
          <span>{t.continueBtn}</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
