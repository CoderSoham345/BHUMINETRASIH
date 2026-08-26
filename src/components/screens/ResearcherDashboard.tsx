import React from 'react';
import { useApp } from '../../context/AppContext';
import { TrustBadge } from '../common/TrustBadge';
import {
  Sparkles,
  Sliders,
  Database,
  BarChart3,
  GitCompare,
  ChevronRight,
  TrendingUp,
  Map,
  BookOpen,
  Layers,
  ArrowUpRight,
  Download,
  Share2,
} from 'lucide-react';
import { mockDatasets } from '../../data/mockData';

export const ResearcherDashboard: React.FC = () => {
  const { navigateTo, selectedVillage, t } = useApp();

  return (
    <div id="researcher-dashboard-desktop" className="space-y-6 w-full pb-10">
      {/* Top Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-purple-950 via-indigo-950 to-[#0F4A38] text-white shadow-lg border border-purple-900/60 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] bg-purple-400 text-zinc-950 font-bold px-2 py-0.5 rounded uppercase tracking-wider">
              SIH26019 Research Hub
            </span>
            <span className="text-xs text-purple-200">
              National Platform for Policy Innovation & Spatial Econometrics
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Evidence-Based Land Policy Intelligence Lab
          </h1>
          <p className="text-sm text-purple-100 max-w-2xl">
            Multi-village econometric modeling, LGD spatial boundaries, satellite time-series analytics, and grounded Gemini AI policy synthesis.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <TrustBadge status="ai_analysis" customText="EVIDENCE DRIVEN" size="md" />
        </div>
      </div>

      {/* 4 Core Research Module Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Module 1: AI Policy Assistant */}
        <div
          onClick={() => navigateTo('ai_research_assistant')}
          className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-purple-200 dark:border-purple-900/60 shadow-xs hover:shadow-md hover:border-purple-500 transition-all cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-950 text-purple-800 dark:text-purple-300 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5" />
          </div>
          <span className="text-[10px] font-bold text-purple-700 dark:text-purple-400 uppercase tracking-wider">
            Grounded Gemini
          </span>
          <h3 className="font-extrabold text-sm text-zinc-900 dark:text-white mt-1">
            AI Policy Assistant
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
            Query land laws, draft policy memos, and analyze spatial anomalies.
          </p>
          <span className="text-xs font-bold text-purple-700 dark:text-purple-400 mt-3 inline-block">
            Launch Assistant →
          </span>
        </div>

        {/* Module 2: Policy Simulation */}
        <div
          onClick={() => navigateTo('policy_innovation')}
          className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs hover:shadow-md hover:border-emerald-500 transition-all cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
            <Sliders className="w-5 h-5" />
          </div>
          <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
            Interactive Model
          </span>
          <h3 className="font-extrabold text-sm text-zinc-900 dark:text-white mt-1">
            Policy Simulation
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
            Model zoning changes, buffer adjustments, and revenue yields.
          </p>
          <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 mt-3 inline-block">
            Open Sandbox →
          </span>
        </div>

        {/* Module 3: Research Analytics */}
        <div
          onClick={() => navigateTo('research_analytics')}
          className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs hover:shadow-md hover:border-blue-500 transition-all cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
            <BarChart3 className="w-5 h-5" />
          </div>
          <span className="text-[10px] font-bold text-blue-700 dark:text-blue-400 uppercase tracking-wider">
            Multi-Dimensional
          </span>
          <h3 className="font-extrabold text-sm text-zinc-900 dark:text-white mt-1">
            Spatial Analytics
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
            Longitudinal crop shifts, urban expansion rates, and dispute trends.
          </p>
          <span className="text-xs font-bold text-blue-700 dark:text-blue-400 mt-3 inline-block">
            View Analytics →
          </span>
        </div>

        {/* Module 4: Village Benchmarking */}
        <div
          onClick={() => navigateTo('village_comparison')}
          className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs hover:shadow-md hover:border-amber-500 transition-all cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
            <GitCompare className="w-5 h-5" />
          </div>
          <span className="text-[10px] font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider">
            Comparative Matrix
          </span>
          <h3 className="font-extrabold text-sm text-zinc-900 dark:text-white mt-1">
            Village Benchmarking
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
            Side-by-side indicator analysis across 28 pilot Karnataka villages.
          </p>
          <span className="text-xs font-bold text-amber-700 dark:text-amber-400 mt-3 inline-block">
            Compare Villages →
          </span>
        </div>
      </div>

      {/* Open Research Data Lakes Section */}
      <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
          <div>
            <h3 className="font-extrabold text-sm text-zinc-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <Database className="w-4 h-4 text-emerald-700" />
              Open Research Datasets & APIs
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Cleaned, sanitized geospatial and administrative vectors for academic & policy research.
            </p>
          </div>
          <span className="text-xs font-mono text-emerald-700 dark:text-emerald-400 font-bold">
            Data.gov.in / LGD Linked
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {mockDatasets.map((ds) => (
            <div
              key={ds.id}
              className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 flex flex-col justify-between space-y-3"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase bg-zinc-200 dark:bg-zinc-700 px-2 py-0.5 rounded font-mono">
                    {ds.format}
                  </span>
                  <span className="text-[11px] text-zinc-400 font-mono">{ds.recordsCount} Records</span>
                </div>
                <h4 className="font-bold text-xs text-zinc-900 dark:text-white mt-2">{ds.title || ds.name}</h4>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">{ds.description}</p>
              </div>

              <div className="pt-2 border-t border-zinc-200 dark:border-zinc-700 flex items-center justify-between">
                <span className="text-[10px] text-zinc-400">Updated: {ds.lastUpdated}</span>
                <button
                  onClick={() => navigateTo('village_explorer')}
                  className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
                >
                  Explore →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
