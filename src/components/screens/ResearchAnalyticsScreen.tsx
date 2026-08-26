import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { TrustBadge } from '../common/TrustBadge';
import {
  TrendingUp,
  BarChart3,
  PieChart as PieChartIcon,
  Layers,
  Sparkles,
  Sliders,
  FileSpreadsheet,
  Download,
  Share2,
  TreePine,
  Building,
  Droplets,
  Building2,
  CheckCircle2,
  ArrowUpRight,
  Info,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

export const ResearchAnalyticsScreen: React.FC = () => {
  const { navigateTo, t } = useApp();

  // Policy Simulation state
  const [infraBuffer, setInfraBuffer] = useState<number>(50); // meters
  const [greenBeltProtection, setGreenBeltProtection] = useState<number>(80); // percent
  const [commercialZoningCap, setCommercialZoningCap] = useState<number>(25); // percent

  // Simulated metrics based on sliders
  const estimatedAgriculturalPreservation = Math.round(
    48 + (greenBeltProtection - 50) * 0.3 - (commercialZoningCap - 20) * 0.4
  );
  const estimatedRevenueGainCr = (
    14.2 +
    (commercialZoningCap - 15) * 0.8 +
    (infraBuffer / 10) * 0.3
  ).toFixed(1);

  // Recharts Data
  const landUseComparisonData = [
    { village: 'Byatarayanapura', Agriculture: 48, Residential: 32, Commercial: 14, Water: 6 },
    { village: 'Jakkur', Agriculture: 38, Residential: 42, Commercial: 12, Water: 8 },
    { village: 'Yelahanka', Agriculture: 30, Residential: 48, Commercial: 18, Water: 4 },
    { village: 'Devanahalli', Agriculture: 62, Residential: 18, Commercial: 12, Water: 8 },
    { village: 'Nelamangala', Agriculture: 68, Residential: 16, Commercial: 10, Water: 6 },
  ];

  const agriculturalProductionTrends = [
    { year: '2021', Ragi: 1200, Paddy: 850, Horticulture: 420 },
    { year: '2022', Ragi: 1150, Paddy: 810, Horticulture: 460 },
    { year: '2023', Ragi: 1080, Paddy: 760, Horticulture: 510 },
    { year: '2024', Ragi: 1020, Paddy: 720, Horticulture: 580 },
    { year: '2025', Ragi: 960, Paddy: 680, Horticulture: 640 },
    { year: '2026 (Est)', Ragi: 910, Paddy: 640, Horticulture: 710 },
  ];

  const disputeResolutionData = [
    { stage: 'Boundary Discrepancy', cases: 48, fill: '#dc2626' },
    { stage: 'Inheritance Succession', cases: 32, fill: '#d97706' },
    { stage: 'Road Expansion Buffer', cases: 18, fill: '#0284c7' },
    { stage: 'Lake Catchment Encroachment', cases: 9, fill: '#6366f1' },
  ];

  return (
    <div id="research-analytics-desktop" className="space-y-6 w-full pb-10">
      {/* Top Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-[#0F4A38] to-[#1E6B52] text-white shadow-lg border border-emerald-800/60 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] bg-emerald-400 text-zinc-950 font-bold px-2 py-0.5 rounded uppercase tracking-wider">
              SIH26019 Research Intelligence
            </span>
            <span className="text-xs text-emerald-200">
              National Digital Platform for Policy Innovation & Evidence-Based Land Governance
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Research & Policy Analytics Command
          </h1>
          <p className="text-sm text-emerald-100 max-w-2xl">
            Simulate land-use policies, assess agricultural footprint impacts, and evaluate multi-village governance indicators.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <TrustBadge status="research_model" customText="RESEARCH SIMULATOR" size="md" />
        </div>
      </div>

      {/* Interactive Policy Innovation Sandbox (Interactive Sliders) */}
      <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
          <div>
            <h3 className="font-extrabold text-sm text-zinc-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <Sliders className="w-4 h-4 text-emerald-700" />
              Interactive Rural Land Policy Sandbox
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Adjust master plan constraints to simulate real-time agricultural preservation & revenue impacts.
            </p>
          </div>
          <span className="text-xs font-mono text-emerald-700 dark:text-emerald-400 font-bold">
            Sim Engine: v2.4 (Markovian Model)
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          {/* Slider 1: Infrastructure Buffer Width */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-zinc-700 dark:text-zinc-300">NH Corridor Buffer:</span>
              <span className="font-mono text-emerald-700 font-bold">{infraBuffer} meters</span>
            </div>
            <input
              type="range"
              min="20"
              max="150"
              value={infraBuffer}
              onChange={(e) => setInfraBuffer(Number(e.target.value))}
              className="w-full accent-emerald-700"
            />
            <span className="text-[11px] text-zinc-400 block">
              Right-of-way buffer along Bellary Road (NH-44).
            </span>
          </div>

          {/* Slider 2: Green Belt Preservation Target */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-zinc-700 dark:text-zinc-300">Green Belt Conservation:</span>
              <span className="font-mono text-emerald-700 font-bold">{greenBeltProtection}%</span>
            </div>
            <input
              type="range"
              min="40"
              max="100"
              value={greenBeltProtection}
              onChange={(e) => setGreenBeltProtection(Number(e.target.value))}
              className="w-full accent-emerald-700"
            />
            <span className="text-[11px] text-zinc-400 block">
              Strict conversion prohibition on agricultural fertile zones.
            </span>
          </div>

          {/* Slider 3: Commercial Zoning Cap */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-zinc-700 dark:text-zinc-300">Commercial Zoning Ceiling:</span>
              <span className="font-mono text-emerald-700 font-bold">{commercialZoningCap}%</span>
            </div>
            <input
              type="range"
              min="5"
              max="45"
              value={commercialZoningCap}
              onChange={(e) => setCommercialZoningCap(Number(e.target.value))}
              className="w-full accent-emerald-700"
            />
            <span className="text-[11px] text-zinc-400 block">
              Maximum allowable commercial mutation approval cap.
            </span>
          </div>
        </div>

        {/* Live Simulation Projections Banner */}
        <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 flex flex-wrap items-center justify-between gap-4 mt-4">
          <div className="flex items-center gap-6">
            <div>
              <span className="text-[10px] font-bold text-zinc-500 uppercase">
                Projected Agri Land Retention (2030)
              </span>
              <p className="text-xl font-extrabold text-emerald-700 dark:text-emerald-400 font-mono">
                {estimatedAgriculturalPreservation}%
              </p>
            </div>

            <div className="h-8 w-px bg-zinc-300 dark:bg-zinc-700" />

            <div>
              <span className="text-[10px] font-bold text-zinc-500 uppercase">
                Estimated GP Revenue Generation
              </span>
              <p className="text-xl font-extrabold text-blue-700 dark:text-blue-400 font-mono">
                ₹{estimatedRevenueGainCr} Cr / yr
              </p>
            </div>
          </div>

          <button
            onClick={() => navigateTo('ai_research_assistant')}
            className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs"
          >
            <Sparkles className="w-4 h-4" />
            <span>Generate Policy Whitepaper with AI →</span>
          </button>
        </div>
      </div>

      {/* Multi-Village Land-Use Comparison (Recharts BarChart) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Cross-Village Land-Use Composition */}
        <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3">
            <div>
              <h3 className="font-extrabold text-xs text-zinc-800 dark:text-zinc-200 uppercase tracking-wider">
                Cross-Village Land-Use Composition (%)
              </h3>
              <p className="text-[11px] text-zinc-400">
                Comparative breakdown across Bengaluru North & Devanahalli taluks.
              </p>
            </div>
            <span className="text-[10px] font-mono bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded">
              LGD Aggregated
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={landUseComparisonData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis dataKey="village" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10 }} unit="%" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#18181b',
                    borderColor: '#27272a',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Bar dataKey="Agriculture" fill="#166534" stackId="a" />
                <Bar dataKey="Residential" fill="#d97706" stackId="a" />
                <Bar dataKey="Commercial" fill="#6366f1" stackId="a" />
                <Bar dataKey="Water" fill="#0284c7" stackId="a" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Agricultural Production & Crop Trends */}
        <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3">
            <div>
              <h3 className="font-extrabold text-xs text-zinc-800 dark:text-zinc-200 uppercase tracking-wider">
                Crop Production Shifts (Metric Tonnes)
              </h3>
              <p className="text-[11px] text-zinc-400">
                Shift toward peri-urban horticulture and protected vegetables.
              </p>
            </div>
            <span className="text-[10px] font-mono bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-2 py-0.5 rounded font-bold">
              Agronomy AI
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={agriculturalProductionTrends}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis dataKey="year" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#18181b',
                    borderColor: '#27272a',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Line type="monotone" dataKey="Ragi" stroke="#d97706" strokeWidth={2} />
                <Line type="monotone" dataKey="Paddy" stroke="#166534" strokeWidth={2} />
                <Line type="monotone" dataKey="Horticulture" stroke="#0284c7" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
