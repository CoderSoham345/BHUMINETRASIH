import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  LayoutDashboard,
  MapPin,
  Map,
  FileText,
  ShieldCheck,
  AlertOctagon,
  AlertTriangle,
  History,
  FileSearch,
  Sparkles,
  Sliders,
  TrendingUp,
  GitCompare,
  Database,
  AlertCircle,
  FileSpreadsheet,
  Settings,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Shield,
  User,
  ExternalLink,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { ScreenId, UserRole } from '../../types';

interface SidebarProps {
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isCollapsed,
  onToggleCollapse,
}) => {
  const { currentScreen, navigateTo, role, setRole, isOffline, t } = useApp();

  interface NavItem {
    id: ScreenId;
    label: string;
    icon: React.ElementType;
    badge?: string;
    badgeColor?: string;
    roles?: UserRole[];
  }

  interface NavSection {
    title: string;
    items: NavItem[];
  }

  const navSections: NavSection[] = [
    {
      title: 'Operations & Hub',
      items: [
        {
          id: role === 'officer' ? 'officer_dashboard' : role === 'citizen' ? 'citizen_dashboard' : 'researcher_dashboard',
          label: role === 'officer' ? t.officerDashboard : role === 'citizen' ? t.citizenDashboard : t.researcherDashboard,
          icon: LayoutDashboard,
        },
        {
          id: 'village_explorer',
          label: 'Village Intelligence',
          icon: MapPin,
          badge: 'LGD',
          badgeColor: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300',
        },
        {
          id: 'gis_map',
          label: 'Live Land Map',
          icon: Map,
          badge: 'GIS',
          badgeColor: 'bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300',
        },
        {
          id: 'land_records',
          label: 'Land Records',
          icon: FileText,
        },
        {
          id: 'add_record',
          label: '+ Add Land / Khata',
          icon: FileSpreadsheet,
        },
      ],
    },
    {
      title: 'Survey, Dispute & History',
      items: [
        {
          id: 'survey_dimensions',
          label: 'Survey & Dimensions',
          icon: Sliders,
        },
        {
          id: 'dispute_center',
          label: 'Dispute Center',
          icon: AlertTriangle,
          badge: '42 Active',
          badgeColor: 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300',
        },
        {
          id: 'land_history',
          label: 'Land History & Versions',
          icon: History,
        },
      ],
    },
    {
      title: 'Trust & Verification',
      items: [
        {
          id: 'document_center',
          label: 'Document Center & OCR',
          icon: FileSearch,
        },
        {
          id: 'blockchain_verification',
          label: 'Blockchain & Tamper Seal',
          icon: ShieldCheck,
          badge: 'SHA-256',
          badgeColor: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300',
        },
        {
          id: 'data_quality',
          label: 'Data Quality Center',
          icon: Database,
          badge: '94.2%',
          badgeColor: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300',
        },
        {
          id: 'anomaly_center',
          label: 'Anomaly Detection',
          icon: AlertOctagon,
          badge: '7 Alerts',
          badgeColor: 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300',
        },
        {
          id: 'audit_logs',
          label: 'Audit Trail',
          icon: FileSpreadsheet,
          roles: ['officer'],
        },
      ],
    },
    {
      title: 'Research & Intelligence',
      items: [
        {
          id: 'ai_research_assistant',
          label: t.aiAssistant,
          icon: Sparkles,
          badge: 'AI',
          badgeColor: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300',
        },
        {
          id: 'policy_lab',
          label: t.policyLab,
          icon: Sliders,
        },
        {
          id: 'research_analytics',
          label: t.spatialAnalytics,
          icon: TrendingUp,
        },
        {
          id: 'village_comparison',
          label: t.villageComparison,
          icon: GitCompare,
        },
      ],
    },
    {
      title: 'Citizen & Help',
      items: [
        {
          id: 'help_authorities',
          label: 'Helpline & Authorities',
          icon: BookOpen,
          badge: 'Official',
          badgeColor: 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300',
        },
        {
          id: 'citizen_complaint',
          label: t.fileGrievance,
          icon: AlertCircle,
        },
        {
          id: 'methodology',
          label: t.methodology,
          icon: BookOpen,
        },
        {
          id: 'settings',
          label: t.settings,
          icon: Settings,
        },
      ],
    },
  ];

  return (
    <aside
      id="desktop-app-sidebar"
      className={`relative flex flex-col bg-white dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800 transition-all duration-300 z-30 select-none ${
        isCollapsed ? 'w-18' : 'w-64'
      }`}
    >
      {/* Role Header Badge inside sidebar */}
      <div className="p-3 border-b border-zinc-100 dark:border-zinc-800/80 bg-zinc-50/70 dark:bg-zinc-800/40 flex items-center justify-between">
        {!isCollapsed ? (
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-emerald-700 text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-xs">
              {role === 'officer' ? <Shield className="w-4 h-4" /> : role === 'citizen' ? <User className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
            </div>
            <div className="min-w-0 flex-1">
              <span className="text-[10px] uppercase tracking-wider font-bold text-zinc-400 block truncate">
                Active Perspective
              </span>
              <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200 capitalize truncate block">
                {role === 'officer' ? 'Govt Officer' : role}
              </span>
            </div>
          </div>
        ) : (
          <div className="mx-auto w-8 h-8 rounded-lg bg-emerald-700 text-white flex items-center justify-center font-bold text-xs shadow-xs">
            {role === 'officer' ? <Shield className="w-4 h-4" /> : role === 'citizen' ? <User className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
          </div>
        )}

        {/* Collapse toggle button */}
        <button
          id="sidebar-collapse-btn"
          onClick={onToggleCollapse}
          className="p-1 rounded-md text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-200/60 dark:hover:bg-zinc-800 transition-colors"
          title={isCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
        >
          {isCollapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <ChevronLeft className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* Nav List */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden p-2 space-y-4">
        {navSections.map((section, idx) => (
          <div key={idx} className="space-y-1">
            {!isCollapsed && (
              <h4 className="px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                {section.title}
              </h4>
            )}

            <div className="space-y-0.5">
              {section.items
                .filter((item) => !item.roles || item.roles.includes(role))
                .map((item) => {
                  const isActive = currentScreen === item.id;
                  const Icon = item.icon;

                  return (
                    <button
                      key={item.id}
                      id={`sidebar-nav-${item.id}`}
                      onClick={() => navigateTo(item.id)}
                      title={isCollapsed ? item.label : undefined}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-all group ${
                        isActive
                          ? 'bg-emerald-800 text-white shadow-xs font-semibold'
                          : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800/80 hover:text-zinc-900 dark:hover:text-white'
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 shrink-0 transition-colors ${
                          isActive
                            ? 'text-white'
                            : 'text-zinc-500 dark:text-zinc-400 group-hover:text-emerald-700 dark:group-hover:text-emerald-400'
                        }`}
                      />

                      {!isCollapsed && (
                        <div className="flex-1 flex items-center justify-between min-w-0">
                          <span className="truncate">{item.label}</span>
                          {item.badge && (
                            <span
                              className={`text-[9px] px-1.5 py-0.2 rounded-md font-bold tracking-tight shrink-0 ${
                                isActive ? 'bg-white/20 text-white' : item.badgeColor
                              }`}
                            >
                              {item.badge}
                            </span>
                          )}
                        </div>
                      )}
                    </button>
                  );
                })}
            </div>
          </div>
        ))}
      </div>

      {/* Sidebar Footer: Connectivity & SIH Status */}
      <div className="p-3 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/80 text-xs">
        {!isCollapsed ? (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
                {isOffline ? (
                  <WifiOff className="w-3.5 h-3.5 text-amber-600" />
                ) : (
                  <Wifi className="w-3.5 h-3.5 text-emerald-600" />
                )}
                <span>{isOffline ? 'Offline Cache' : 'Consortium Live'}</span>
              </span>
              <span className="font-mono text-[10px] text-zinc-400">Node #KA-01</span>
            </div>

            <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60">
              <span className="text-[10px] font-bold text-emerald-900 dark:text-emerald-300 block">
                SIH26019 Platform
              </span>
              <span className="text-[10px] text-emerald-700/80 dark:text-emerald-400/80 block leading-tight">
                National Digital Platform for Land Governance
              </span>
            </div>
          </div>
        ) : (
          <div className="flex justify-center" title="Consortium Status: Online">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          </div>
        )}
      </div>
    </aside>
  );
};
