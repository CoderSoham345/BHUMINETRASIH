import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Home,
  Compass,
  FileText,
  User,
  Shield,
  Map as MapIcon,
  AlertTriangle,
  FileCheck2,
  Database,
  Sparkles,
  Sliders,
} from 'lucide-react';
import { ScreenId } from '../../types';

export const BottomNav: React.FC = () => {
  const { currentScreen, navigateTo, role, t } = useApp();

  // Don't render bottom nav on splash, onboarding, login, language select
  if (['splash', 'onboarding', 'language_select', 'login', 'role_select'].includes(currentScreen)) {
    return null;
  }

  interface NavItem {
    id: ScreenId;
    label: string;
    icon: any;
    badge?: number | string;
  }

  let navItems: NavItem[] = [];

  if (role === 'citizen') {
    navItems = [
      { id: 'citizen_dashboard', label: t.navHome, icon: Home },
      { id: 'village_explorer', label: t.navExplore, icon: Compass },
      { id: 'land_records', label: t.navRecords, icon: FileText },
      { id: 'settings', label: t.navProfile, icon: User },
    ];
  } else if (role === 'officer') {
    navItems = [
      { id: 'officer_dashboard', label: t.navHome, icon: Shield },
      { id: 'gis_map', label: t.navGIS, icon: MapIcon },
      { id: 'land_records', label: t.navLand, icon: FileText },
      { id: 'anomaly_center', label: t.navAlerts, icon: AlertTriangle, badge: 3 },
      { id: 'audit_log', label: t.navAudit, icon: FileCheck2 },
    ];
  } else {
    // researcher
    navItems = [
      { id: 'researcher_dashboard', label: t.navHome, icon: Home },
      { id: 'research_analytics', label: t.navDatasets, icon: Database },
      { id: 'ai_research_assistant', label: t.navResearch, icon: Sparkles },
      { id: 'policy_lab', label: t.navPolicy, icon: Sliders },
      { id: 'settings', label: t.navProfile, icon: User },
    ];
  }

  const isItemActive = (itemId: ScreenId): boolean => {
    if (currentScreen === itemId) return true;
    if (itemId === 'village_explorer' && currentScreen === 'village_profile') return true;
    if (itemId === 'land_records' && ['record_details', 'blockchain_verification', 'history_timeline'].includes(currentScreen)) return true;
    if (itemId === 'research_analytics' && currentScreen === 'village_comparison') return true;
    return false;
  };

  return (
    <nav
      id="bottom-navigation-bar"
      className="sticky bottom-0 z-40 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md border-t border-zinc-200 dark:border-zinc-800 shadow-lg px-2 py-1.5 transition-colors"
    >
      <div className="max-w-md mx-auto flex items-center justify-around">
        {navItems.map((item) => {
          const active = isItemActive(item.id);
          const Icon = item.icon;

          return (
            <button
              key={item.id}
              id={`bottom-nav-${item.id}`}
              onClick={() => navigateTo(item.id)}
              className={`relative flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all duration-200 min-w-[56px] ${
                active
                  ? 'text-emerald-800 dark:text-emerald-400 font-bold scale-105'
                  : 'text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200 font-medium'
              }`}
            >
              {active && (
                <span className="absolute -top-1 w-6 h-1 rounded-full bg-emerald-600 dark:bg-emerald-400" />
              )}

              <div className="relative">
                <Icon className={`w-5 h-5 transition-transform ${active ? 'stroke-[2.5px]' : 'stroke-2'}`} />
                {item.badge !== undefined && (
                  <span className="absolute -top-1 -right-2 bg-red-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center ring-2 ring-white dark:ring-zinc-950">
                    {item.badge}
                  </span>
                )}
              </div>

              <span className="text-[10px] mt-0.5 tracking-tight text-center truncate max-w-[64px]">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
