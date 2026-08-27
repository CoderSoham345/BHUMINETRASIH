import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { TrustBadge } from '../common/TrustBadge';
import {
  Database,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  Search,
  Filter,
  FileSpreadsheet,
  ArrowRight,
  BarChart3,
  RefreshCw,
} from 'lucide-react';
import { mockLandRecords } from '../../data/mockData';

export const DataQualityScreen: React.FC = () => {
  const { setSelectedRecord, navigateTo } = useApp();
  const [filterType, setFilterType] = useState<'all' | 'khata' | 'survey' | 'coordinates'>('all');

  return (
    <div id="data-quality-screen" className="space-y-6 pb-12 w-full max-w-7xl mx-auto">
      {/* Header Banner */}
      <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 border border-zinc-200 dark:border-zinc-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-700 text-white flex items-center justify-center shadow-md">
            <Database className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-extrabold text-zinc-900 dark:text-white">
                Data Quality & Anomaly Detection Center
              </h1>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-2 py-0.5 rounded font-mono font-bold">
                94.2% Quality Score
              </span>
            </div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Automated data integrity checks, duplicate khata detection, missing survey numbers, and coordinate validation.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => alert('Data Quality Audit completed successfully. 0 critical errors found.')}
            className="px-4 py-2 bg-emerald-700 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold transition-colors shadow-xs flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Run Full Dataset Audit</span>
          </button>
          <TrustBadge status="integrity_verified" customText="HIGH INTEGRITY" size="sm" />
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-zinc-900 p-5 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-1">
          <span className="text-xs text-zinc-500 font-medium">Overall Quality Score</span>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-extrabold text-emerald-600">94.2%</span>
            <span className="text-xs font-mono text-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 px-2 py-0.5 rounded">Grade A+</span>
          </div>
        </div>
        <div className="bg-white dark:bg-zinc-900 p-5 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-1">
          <span className="text-xs text-zinc-500 font-medium">Missing Khata / Survey</span>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-extrabold text-amber-600">3</span>
            <span className="text-xs font-mono text-amber-500 bg-amber-50 dark:bg-amber-950/50 px-2 py-0.5 rounded">Needs Review</span>
          </div>
        </div>
        <div className="bg-white dark:bg-zinc-900 p-5 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-1">
          <span className="text-xs text-zinc-500 font-medium">Coordinate Outliers</span>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-extrabold text-red-600">2</span>
            <span className="text-xs font-mono text-red-500 bg-red-50 dark:bg-red-950/50 px-2 py-0.5 rounded">GPS Correction</span>
          </div>
        </div>
        <div className="bg-white dark:bg-zinc-900 p-5 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-1">
          <span className="text-xs text-zinc-500 font-medium">Dataset Records Parsed</span>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-extrabold text-zinc-900 dark:text-white">24,310</span>
            <span className="text-xs font-mono text-blue-500 bg-blue-50 dark:bg-blue-950/50 px-2 py-0.5 rounded">Karnataka CSV</span>
          </div>
        </div>
      </div>

      {/* Anomaly and Quality Checks Table */}
      <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-4">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
            <h3 className="font-bold text-base text-zinc-900 dark:text-white">Detected Data Anomalies & Flagged Parcels</h3>
          </div>
          <span className="text-xs text-zinc-500 font-mono">5 Total Flagged Items</span>
        </div>

        <div className="space-y-3">
          {[
            { id: 'ANM-001', survey: '112/4', village: 'Byatarayanapura', type: 'Missing Khata Reference', severity: 'Medium', desc: 'Khata number field is blank in digitized legacy record. Requires Tehsildar confirmation.' },
            { id: 'ANM-002', survey: '89/2', village: 'Kothanur', type: 'Coordinate Boundary Outlier', severity: 'High', desc: 'GPS point falls 450m outside designated village boundary polygon.' },
            { id: 'ANM-003', survey: '204/1B', village: 'Hennur', type: 'Potential Duplicate Survey No.', severity: 'Medium', desc: 'Survey number 204/1B appears twice with different owners in sub-district registry.' },
            { id: 'ANM-004', survey: '45/3', village: 'Byatarayanapura', type: 'Area Mismatch (RTC vs GIS)', severity: 'Low', desc: 'RTC area states 3.20 Ha whereas cadastral polygon calculates 3.18 Ha.' },
            { id: 'ANM-005', survey: '178/2', village: 'Kothanur', type: 'Unverified Owner Name Mask', severity: 'Low', desc: 'Owner name string contains unverified legacy characters.' },
          ].map((item, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-sm text-zinc-900 dark:text-white">Survey #{item.survey}</span>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${
                    item.severity === 'High' ? 'bg-red-100 text-red-800' : item.severity === 'Medium' ? 'bg-amber-100 text-amber-800' : 'bg-blue-100 text-blue-800'
                  }`}>
                    {item.severity} Priority
                  </span>
                  <span className="text-[10px] font-mono text-zinc-400">{item.id}</span>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-300"><strong>{item.type}</strong> — {item.desc}</p>
                <p className="text-[11px] text-zinc-400">Village: {item.village}</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => navigateTo('land_records')}
                  className="px-4 py-2 bg-emerald-700 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold transition-colors shadow-xs"
                >
                  Resolve Item →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
