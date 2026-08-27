import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { TrustBadge } from '../common/TrustBadge';
import {
  Shield,
  MapPin,
  FileText,
  AlertTriangle,
  FileCheck2,
  Compass,
  ChevronRight,
  TrendingUp,
  Layers,
  Sparkles,
  CheckCircle2,
  ArrowUpRight,
  AlertOctagon,
  Eye,
  Search,
  Maximize2,
  ZoomIn,
  ZoomOut,
  Crosshair,
  SlidersHorizontal,
  RefreshCw,
  Clock,
  ExternalLink,
  Lock,
} from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  Legend,
} from 'recharts';
import { mockVillages, mockLandRecords } from '../../data/mockData';

export const OfficerDashboard: React.FC = () => {
  const { navigateTo, setSelectedVillage, setSelectedRecord, t } = useApp();

  const [activeLayer, setActiveLayer] = useState<string>('all');
  const [mapSearch, setMapSearch] = useState<string>('');
  const [zoomLevel, setZoomLevel] = useState<number>(14);

  // Recharts demo datasets
  const statusPieData = [
    { name: 'Verified (Clean)', value: 2317, color: '#166534' },
    { name: 'Pending Review', value: 72, color: '#0284c7' },
    { name: 'Disputed', value: 42, color: '#d97706' },
  ];

  const blockchainStatusData = [
    { category: 'State Verified', count: 2317, fill: '#166534' },
    { category: 'PoA Consensus', count: 2280, fill: '#15803d' },
    { category: 'Under Field Audit', count: 72, fill: '#0284c7' },
    { category: 'Hash Mismatch', count: 1, fill: '#dc2626' },
  ];

  const anomalySeverityData = [
    { severity: 'Critical', count: 1, color: '#dc2626' },
    { severity: 'High', count: 3, color: '#ea580c' },
    { severity: 'Medium', count: 2, color: '#d97706' },
    { severity: 'Low', count: 1, color: '#2563eb' },
  ];

  const landUseTrendsData = [
    { year: '2020', agriculture: 62.4, urban: 18.2, forest: 12.1, water: 7.3 },
    { year: '2021', agriculture: 59.8, urban: 21.5, forest: 11.8, water: 6.9 },
    { year: '2022', agriculture: 57.1, urban: 24.8, forest: 11.5, water: 6.6 },
    { year: '2023', agriculture: 54.3, urban: 28.2, forest: 11.2, water: 6.3 },
    { year: '2024', agriculture: 52.0, urban: 31.1, forest: 10.9, water: 6.0 },
    { year: '2025', agriculture: 49.5, urban: 34.2, forest: 10.5, water: 5.8 },
    { year: '2026', agriculture: 47.2, urban: 37.1, forest: 10.1, water: 5.6 },
  ];

  const criticalAlerts = [
    {
      id: 'ALT-KA-001',
      severity: 'CRITICAL',
      type: 'Blockchain Hash Mismatch',
      recordId: 'KA-1273',
      village: 'Byatarayanapura',
      taluk: 'Bengaluru North',
      desc: 'Current RTC SHA-256 state tree digest differs from registered consortium block #1049281.',
      action: 'Investigate',
      screen: 'blockchain_verification' as const,
    },
    {
      id: 'ALT-KA-002',
      severity: 'HIGH',
      type: 'Unusual Area Modification',
      recordId: 'KA-8291',
      village: 'Jakkur',
      taluk: 'Bengaluru North',
      desc: 'Area expanded by +1.80 Hectares during routine mutation without secondary surveyor signoff.',
      action: 'Review Survey',
      screen: 'anomaly_center' as const,
    },
    {
      id: 'ALT-KA-003',
      severity: 'HIGH',
      type: 'Rapid Record Changes',
      recordId: 'KA-3914',
      village: 'Yelahanka',
      taluk: 'Bengaluru North',
      desc: '4 successive ownership transfer filings lodged within 48 hours.',
      action: 'Audit Trail',
      screen: 'audit_logs' as const,
    },
    {
      id: 'ALT-KA-004',
      severity: 'MEDIUM',
      type: 'Missing Supporting Deed',
      recordId: 'KA-7712',
      village: 'Devanahalli',
      taluk: 'Devanahalli',
      desc: 'Inheritance mutation missing certified death certificate PDF.',
      action: 'View Doc AI',
      screen: 'document_intelligence' as const,
    },
  ];

  return (
    <div id="officer-dashboard-desktop" className="space-y-6 w-full pb-10">
      {/* Top Banner: Land Governance Intelligence */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-[#0F4A38] via-[#14533F] to-[#1E6B52] text-white shadow-lg border border-emerald-800/60 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] bg-emerald-400 text-zinc-950 font-bold px-2 py-0.5 rounded uppercase tracking-wider">
              Tahsildar Command Center
            </span>
            <span className="text-xs text-emerald-200 font-mono">
              Bengaluru North Division • Karnataka Pilot
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Land Governance Intelligence
          </h1>
          <p className="text-sm text-emerald-100 max-w-2xl">
            Trusted, auditable and evidence-based rural land governance powered by PoA Blockchain and Cadastral GIS.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <TrustBadge status="prototype_data" customText="PROTOTYPE DATA" size="md" />
          <TrustBadge status="official_source" customText="LGD VERIFIED" size="md" />
        </div>
      </div>

      {/* Prominent Explore Live Land Map Action Banner */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-700 rounded-3xl p-6 text-white shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4 border border-emerald-500/30">
        <div className="space-y-1 text-center sm:text-left">
          <h2 className="text-xl font-bold">Cadastral Intelligence & GIS Mapping</h2>
          <p className="text-emerald-100 text-xs">
            Inspect live Karnataka village polygons, survey parcel boundaries, acquisition overlays, and tamper hashes on MapTiler.
          </p>
        </div>
        <button
          onClick={() => navigateTo('gis_map')}
          className="bg-white text-emerald-900 hover:bg-emerald-50 px-6 py-3 rounded-2xl font-bold text-sm shadow-md transition-all flex items-center gap-2 shrink-0"
        >
          <span>EXPLORE LIVE LAND MAP →</span>
        </button>
      </div>

      {/* Row of 5 Large KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* TOTAL VILLAGES */}
        <div
          onClick={() => navigateTo('village_explorer')}
          className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs hover:shadow-md hover:border-emerald-500 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Total Villages
            </span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center justify-center group-hover:scale-110 transition-transform">
              <MapPin className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-3xl font-extrabold text-zinc-900 dark:text-white font-mono">
              28
            </span>
          </div>
          <div className="mt-2 flex items-center justify-between text-xs">
            <span className="text-emerald-700 dark:text-emerald-400 font-semibold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> 100% LGD Linked
            </span>
            <span className="text-zinc-400 group-hover:text-emerald-600 transition-colors">
              Explore →
            </span>
          </div>
        </div>

        {/* VERIFIED RECORDS */}
        <div
          onClick={() => navigateTo('land_records')}
          className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs hover:shadow-md hover:border-emerald-500 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Verified Records
            </span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Shield className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-3xl font-extrabold text-emerald-700 dark:text-emerald-400 font-mono">
              2,317
            </span>
          </div>
          <div className="mt-2 flex items-center justify-between text-xs">
            <span className="text-emerald-700 dark:text-emerald-400 font-semibold flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" /> 92.4% Integrity Rate
            </span>
            <span className="text-zinc-400 group-hover:text-emerald-600 transition-colors">
              View RTC →
            </span>
          </div>
        </div>

        {/* PENDING VERIFICATION */}
        <div
          onClick={() => navigateTo('land_records')}
          className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs hover:shadow-md hover:border-blue-500 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Pending Verification
            </span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-3xl font-extrabold text-blue-700 dark:text-blue-400 font-mono">
              72
            </span>
          </div>
          <div className="mt-2 flex items-center justify-between text-xs">
            <span className="text-blue-700 dark:text-blue-400 font-semibold">
              In Field Audit
            </span>
            <span className="text-zinc-400 group-hover:text-blue-600 transition-colors">
              Review →
            </span>
          </div>
        </div>

        {/* DISPUTED RECORDS */}
        <div
          onClick={() => navigateTo('land_records')}
          className="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xs hover:shadow-md hover:border-amber-500 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Disputed Records
            </span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-300 flex items-center justify-center group-hover:scale-110 transition-transform">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-3xl font-extrabold text-amber-700 dark:text-amber-400 font-mono">
              42
            </span>
          </div>
          <div className="mt-2 flex items-center justify-between text-xs">
            <span className="text-amber-700 dark:text-amber-400 font-semibold">
              1.7% of Parcels (Sub-judice)
            </span>
            <span className="text-zinc-400 group-hover:text-amber-600 transition-colors">
              Details →
            </span>
          </div>
        </div>

        {/* INTEGRITY ALERTS */}
        <div
          onClick={() => navigateTo('anomaly_center')}
          className="p-5 rounded-2xl bg-red-50/70 dark:bg-red-950/30 border border-red-200 dark:border-red-900/60 shadow-xs hover:shadow-md hover:border-red-500 transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-red-800 dark:text-red-300">
              Integrity Alerts
            </span>
            <div className="w-8 h-8 rounded-xl bg-red-600 text-white flex items-center justify-center group-hover:scale-110 transition-transform animate-pulse">
              <AlertOctagon className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-3xl font-extrabold text-red-700 dark:text-red-300 font-mono">
              7
            </span>
          </div>
          <div className="mt-2 flex items-center justify-between text-xs">
            <span className="text-red-700 dark:text-red-300 font-bold">
              Action Required (1 Critical)
            </span>
            <span className="text-red-800 dark:text-red-300 font-bold group-hover:translate-x-0.5 transition-transform">
              Resolve →
            </span>
          </div>
        </div>
      </div>

      {/* Large GIS Intelligence Area (65%) + Critical Alerts (35%) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: GIS Intelligence Map Container (approx 65-70%) */}
        <div className="lg:col-span-8 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden flex flex-col">
          {/* GIS Header & Toolbar */}
          <div className="p-4 border-b border-zinc-100 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3 bg-zinc-50/70 dark:bg-zinc-800/40">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-emerald-700 text-white flex items-center justify-center shadow-xs">
                <Compass className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-zinc-900 dark:text-white flex items-center gap-2">
                  GIS INTELLIGENCE COMMAND
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-2 py-0.2 rounded font-semibold">
                    Bhuvan Cadastral Ready
                  </span>
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Byatarayanapura (LGD: 293847) • Lat: 13.0624° N, Lon: 77.5912° E
                </p>
              </div>
            </div>

            {/* Quick Map Controls */}
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-zinc-400" />
                <input
                  type="text"
                  placeholder="Search Survey No / Parcel..."
                  value={mapSearch}
                  onChange={(e) => setMapSearch(e.target.value)}
                  className="pl-8 pr-3 py-1.5 text-xs rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-emerald-600 w-48"
                />
              </div>

              <button
                onClick={() => navigateTo('gis_map')}
                className="px-3 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-colors"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Fullscreen GIS</span>
              </button>
            </div>
          </div>

          {/* Interactive GIS Interactive Canvas */}
          <div className="relative w-full h-[400px] bg-[#E8F1EB] dark:bg-zinc-950 overflow-hidden select-none">
            {/* SVG Map Canvas */}
            <svg
              className="w-full h-full"
              viewBox="0 0 800 480"
              preserveAspectRatio="xMidYMid slice"
            >
              <defs>
                <pattern id="grid-bg" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" className="text-emerald-950/5 dark:text-emerald-50/5" strokeWidth="1" />
                </pattern>
              </defs>

              <rect width="100%" height="100%" fill="url(#grid-bg)" />

              {/* Village Cadastral Boundary Line */}
              <polygon
                points="120,60 480,40 720,120 760,380 520,440 220,410 80,260"
                fill="#166534"
                fillOpacity="0.06"
                stroke="#166534"
                strokeWidth="2.5"
                strokeDasharray="6,4"
              />

              {/* Water Body (Lake / Kere) */}
              <path
                d="M 520,180 C 580,160 660,190 640,260 C 620,310 540,290 510,250 Z"
                fill="#0284c7"
                fillOpacity="0.3"
                stroke="#0284c7"
                strokeWidth="2"
              />
              <text x="545" y="235" fill="#0369a1" fontSize="11" fontWeight="bold" fontFamily="sans-serif">
                Jakkur Lake Buffer
              </text>

              {/* Agriculture Zone */}
              <polygon
                points="140,90 320,80 340,240 160,230"
                fill="#15803d"
                fillOpacity="0.25"
                stroke="#166534"
                strokeWidth="1.5"
              />
              <text x="200" y="160" fill="#14532d" fontSize="12" fontWeight="bold">
                Survey 127 (Agri)
              </text>

              {/* Survey Parcel 127/3 (FLAGGED FOR HASH MISMATCH) */}
              <polygon
                points="210,130 300,120 310,210 220,200"
                fill="#dc2626"
                fillOpacity="0.35"
                stroke="#dc2626"
                strokeWidth="2.5"
                className="animate-pulse cursor-pointer"
                onClick={() => {
                  setSelectedRecord(mockLandRecords[0]);
                  navigateTo('blockchain_verification');
                }}
              />
              <text x="225" y="170" fill="#991b1b" fontSize="11" fontWeight="bold">
                127/3 (ALERT!)
              </text>

              {/* Residential Zone */}
              <polygon
                points="360,90 500,80 490,220 370,230"
                fill="#d97706"
                fillOpacity="0.25"
                stroke="#b45309"
                strokeWidth="1.5"
              />
              <text x="390" y="160" fill="#92400e" fontSize="12" fontWeight="bold">
                Survey 128 (Res)
              </text>

              {/* Commercial & Infrastructure Zone */}
              <polygon
                points="240,270 480,260 460,400 230,380"
                fill="#6366f1"
                fillOpacity="0.2"
                stroke="#4338ca"
                strokeWidth="1.5"
              />
              <text x="310" y="340" fill="#3730a3" fontSize="12" fontWeight="bold">
                Survey 129 (Govt Assets)
              </text>

              {/* Road / NH-44 Overlay */}
              <path
                d="M 100,260 Q 360,250 740,270"
                fill="none"
                stroke="#64748b"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <text x="440" y="285" fill="#475569" fontSize="10" fontWeight="bold">
                Bellary Road (NH-44 Corridor)
              </text>
            </svg>

            {/* Floating Layer Selector Bar */}
            <div className="absolute top-3 left-3 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md rounded-xl p-1.5 border border-zinc-200 dark:border-zinc-800 shadow-md flex items-center gap-1 z-10">
              {[
                { id: 'all', label: 'All Layers' },
                { id: 'boundary', label: 'Boundaries' },
                { id: 'land_use', label: 'Land Use' },
                { id: 'water', label: 'Water' },
                { id: 'risk', label: 'Risk Zones' },
              ].map((l) => (
                <button
                  key={l.id}
                  onClick={() => setActiveLayer(l.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${
                    activeLayer === l.id
                      ? 'bg-emerald-700 text-white shadow-xs'
                      : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>

            {/* Map GPS HUD */}
            <div className="absolute bottom-3 right-3 bg-zinc-900/80 backdrop-blur-md text-white px-3 py-1.5 rounded-xl text-[11px] font-mono flex items-center gap-3 border border-white/10">
              <span>Zoom: {zoomLevel}x</span>
              <span>•</span>
              <span>EPSG: 4326 (WGS84)</span>
              <span>•</span>
              <span className="text-emerald-300">GeoJSON Valid</span>
            </div>
          </div>

          {/* GIS Legend & Metrics Bar */}
          <div className="p-3 bg-zinc-50 dark:bg-zinc-800/40 border-t border-zinc-100 dark:border-zinc-800 flex flex-wrap items-center justify-between text-xs gap-3">
            <div className="flex flex-wrap items-center gap-4 text-zinc-600 dark:text-zinc-400">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-emerald-600 inline-block" /> Agriculture (48%)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-amber-600 inline-block" /> Residential (34%)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-indigo-600 inline-block" /> Govt Infrastructure (12%)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-sky-600 inline-block" /> Water Bodies (6%)
              </span>
            </div>

            <div className="text-[11px] text-zinc-500 dark:text-zinc-400 font-mono">
              Total Cadastral Area: 342.50 Hectares
            </div>
          </div>
        </div>

        {/* Right: Critical Security Alerts Panel (approx 35%) */}
        <div className="lg:col-span-4 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300 flex items-center justify-center">
                <AlertOctagon className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-sm text-zinc-900 dark:text-white">
                CRITICAL SECURITY ALERTS
              </h3>
            </div>
            <span className="text-xs font-bold text-red-600 bg-red-50 dark:bg-red-950/60 px-2 py-0.5 rounded-full">
              4 Active
            </span>
          </div>

          {/* List of Critical & High Security Alerts */}
          <div className="space-y-3">
            {criticalAlerts.map((alt) => (
              <div
                key={alt.id}
                className={`p-3.5 rounded-2xl border transition-all ${
                  alt.severity === 'CRITICAL'
                    ? 'bg-red-50/80 dark:bg-red-950/30 border-red-200 dark:border-red-900/50'
                    : 'bg-amber-50/70 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900/40'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md ${
                      alt.severity === 'CRITICAL'
                        ? 'bg-red-600 text-white animate-pulse'
                        : 'bg-amber-600 text-white'
                    }`}
                  >
                    {alt.severity}
                  </span>
                  <span className="text-[11px] font-mono text-zinc-500 font-bold">
                    {alt.recordId}
                  </span>
                </div>

                <h4 className="font-bold text-xs text-zinc-900 dark:text-white mt-2">
                  {alt.type}
                </h4>

                <p className="text-[11px] text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">
                  {alt.desc}
                </p>

                <div className="mt-3 flex items-center justify-between pt-2 border-t border-zinc-200/50 dark:border-zinc-800">
                  <span className="text-[10px] text-zinc-500 font-medium">
                    {alt.village}, {alt.taluk}
                  </span>

                  <button
                    onClick={() => {
                      if (alt.recordId === 'KA-1273') {
                        setSelectedRecord(mockLandRecords[0]);
                      }
                      navigateTo(alt.screen);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors ${
                      alt.severity === 'CRITICAL'
                        ? 'bg-red-700 hover:bg-red-600 text-white'
                        : 'bg-amber-700 hover:bg-amber-600 text-white'
                    }`}
                  >
                    {alt.action} →
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => navigateTo('anomaly_center')}
            className="w-full py-2.5 rounded-xl bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-200 text-xs font-bold transition-colors text-center block"
          >
            Open Sentinel Anomaly Center (All 7 Flags)
          </button>
        </div>
      </div>

      {/* Full-Width Analytics Section */}
      <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-4">
          <div>
            <h3 className="font-extrabold text-lg text-zinc-900 dark:text-white">
              Land Records & Cadastral Intelligence Analytics
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Multi-dimensional charts connected to Karnataka LGD data lake & PoA Blockchain node telemetry.
            </p>
          </div>
          <TrustBadge status="prototype_data" customText="TELEMETRY PROTOTYPE" size="sm" />
        </div>

        {/* Analytics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Chart 1: Land Records by Status */}
          <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200/80 dark:border-zinc-800 space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
              Land Records by Verification Status
            </h4>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusPieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {statusPieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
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
                </PieChart>
              </ResponsiveContainer>
            </div>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 text-center">
              Total 2,431 Parcels in Bengaluru North pilot division.
            </p>
          </div>

          {/* Chart 2: Blockchain Verification Status */}
          <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200/80 dark:border-zinc-800 space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
              Consortium PoA Consensus Status
            </h4>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={blockchainStatusData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                  <XAxis type="number" tick={{ fontSize: 10 }} />
                  <YAxis dataKey="category" type="category" width={95} tick={{ fontSize: 10 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#18181b',
                      borderColor: '#27272a',
                      borderRadius: '12px',
                      color: '#fff',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="count" radius={[0, 8, 8, 0]}>
                    {blockchainStatusData.map((entry, index) => (
                      <Cell key={`bar-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 text-center">
              1 Hash Mismatch detected in Block #1049281.
            </p>
          </div>

          {/* Chart 3: Anomalies by Severity */}
          <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200/80 dark:border-zinc-800 space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
              Sentinel Anomaly Severities
            </h4>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={anomalySeverityData}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                  <XAxis dataKey="severity" tick={{ fontSize: 10 }} />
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
                  <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                    {anomalySeverityData.map((entry, index) => (
                      <Cell key={`sev-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 text-center">
              Continuous watchdog scanning across 8 revenue circles.
            </p>
          </div>
        </div>

        {/* Full-width Area Chart: Land-Use Shift Trends 2020-2026 */}
        <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200/80 dark:border-zinc-800 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h4 className="font-bold text-xs uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
                Land-Use Transformation Trends (2020 – 2026)
              </h4>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Percentage shift from agricultural holdings to urban corridor development along NH-44.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300 px-2 py-0.5 rounded font-bold">
                Urban Expansion: +18.9%
              </span>
            </div>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={landUseTrendsData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="year" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} unit="%" />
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
                <Area type="monotone" dataKey="agriculture" stackId="1" stroke="#166534" fill="#166534" fillOpacity={0.6} name="Agriculture" />
                <Area type="monotone" dataKey="urban" stackId="1" stroke="#d97706" fill="#d97706" fillOpacity={0.6} name="Urban/Built-up" />
                <Area type="monotone" dataKey="forest" stackId="1" stroke="#059669" fill="#059669" fillOpacity={0.5} name="Forest/Green" />
                <Area type="monotone" dataKey="water" stackId="1" stroke="#0284c7" fill="#0284c7" fillOpacity={0.5} name="Water Bodies" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
