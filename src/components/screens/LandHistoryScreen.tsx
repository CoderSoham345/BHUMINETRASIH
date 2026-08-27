import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { TrustBadge } from '../common/TrustBadge';
import {
  History,
  GitCompare,
  FileText,
  Clock,
  CheckCircle2,
  ArrowRight,
  Database,
  Layers,
} from 'lucide-react';
import { mockLandRecords } from '../../data/mockData';

export const LandHistoryScreen: React.FC = () => {
  const { selectedRecord, setSelectedRecord, navigateTo } = useApp();
  const [activeTab, setActiveTab] = useState<'timeline' | 'versions'>('timeline');
  const [selectedVersion, setSelectedVersion] = useState<'v3' | 'v2' | 'v1'>('v3');

  return (
    <div id="land-history-screen" className="space-y-6 pb-12 w-full max-w-7xl mx-auto">
      {/* Header Banner */}
      <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 border border-zinc-200 dark:border-zinc-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-700 text-white flex items-center justify-center shadow-md">
            <History className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-extrabold text-zinc-900 dark:text-white">
                Land History & Dataset Version Comparison
              </h1>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-2 py-0.5 rounded font-mono font-bold">
                Chronological Ledger
              </span>
            </div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Inspect complete chronological evolution of parcels and compare state dataset versions (Karnataka CSV v1, v2, v3).
            </p>
          </div>
        </div>

        <div className="flex bg-zinc-100 dark:bg-zinc-800 p-1 rounded-xl">
          <button
            onClick={() => setActiveTab('timeline')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
              activeTab === 'timeline' ? 'bg-emerald-700 text-white shadow-xs' : 'text-zinc-600 dark:text-zinc-400'
            }`}
          >
            Parcel Timeline
          </button>
          <button
            onClick={() => setActiveTab('versions')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
              activeTab === 'versions' ? 'bg-emerald-700 text-white shadow-xs' : 'text-zinc-600 dark:text-zinc-400'
            }`}
          >
            Dataset Version Diff
          </button>
        </div>
      </div>

      {activeTab === 'timeline' && (
        <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm p-6 space-y-6">
          <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-4">
            <div>
              <h3 className="font-bold text-base text-zinc-900 dark:text-white">
                Chronological Lifecycle — Survey No. 142/3A (Land ID: KA-LND-000124)
              </h3>
              <p className="text-xs text-zinc-500">Every mutation, survey, tax payment, and verification event immutably recorded.</p>
            </div>
            <TrustBadge status="integrity_verified" customText="IMMUTABLE LEDGER" size="sm" />
          </div>

          <div className="relative pl-6 space-y-8 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-emerald-200 dark:before:bg-emerald-900">
            {[
              {
                date: '15 Aug 2026',
                action: 'Officer Verification Completed',
                author: 'K. Shivakumar, Tahsildar (Bengaluru North)',
                details: 'Annual revenue inspection completed. Cadastral boundary verified with GPS ground coordinates.',
                status: 'Verified',
              },
              {
                date: '10 Jan 2026',
                action: 'Survey Measurement Updated',
                author: 'Director of Survey & Settlement',
                details: 'Sub-division measurement recorded for Survey No. 142/3A (Area: 4.25 Ha).',
                status: 'Updated',
              },
              {
                date: '14 Aug 2025',
                action: 'Mutation & Sale Deed Linked',
                author: 'Sub-Registrar Office Bengaluru North',
                details: 'Title transfer registered under Sale Deed No. BN-4892-2025. Khata updated to KH-88321.',
                status: 'Completed',
              },
              {
                date: '02 Mar 2023',
                action: 'Khata Number Assigned',
                author: 'Village Accountant Byatarayanapura',
                details: 'Initial digital khata assigned and sealed with SHA-256 cryptographic hash.',
                status: 'Created',
              },
            ].map((event, idx) => (
              <div key={idx} className="relative space-y-2">
                <span className="absolute -left-6 top-1.5 w-4 h-4 rounded-full bg-emerald-600 border-2 border-white dark:border-zinc-900 shadow-xs" />
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-zinc-900 dark:text-white">{event.action}</span>
                  <span className="font-mono text-xs text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-2.5 py-0.5 rounded">
                    {event.date}
                  </span>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-300">{event.details}</p>
                <p className="text-[11px] text-zinc-400 font-medium">Authority: {event.author}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'versions' && (
        <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800 pb-4">
            <div>
              <h3 className="font-bold text-base text-zinc-900 dark:text-white">Karnataka Dataset Version Comparison (CSV Diff)</h3>
              <p className="text-xs text-zinc-500">Compare state land records across ingested dataset versions.</p>
            </div>

            <div className="flex bg-zinc-100 dark:bg-zinc-800 p-1 rounded-xl">
              <button
                onClick={() => setSelectedVersion('v3')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${selectedVersion === 'v3' ? 'bg-emerald-700 text-white' : 'text-zinc-600'}`}
              >
                Version 3 (Current)
              </button>
              <button
                onClick={() => setSelectedVersion('v2')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${selectedVersion === 'v2' ? 'bg-emerald-700 text-white' : 'text-zinc-600'}`}
              >
                Version 2
              </button>
              <button
                onClick={() => setSelectedVersion('v1')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${selectedVersion === 'v1' ? 'bg-emerald-700 text-white' : 'text-zinc-600'}`}
              >
                Version 1 (Initial)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-800 space-y-1">
              <span className="text-xs text-zinc-500">Total Records in {selectedVersion.toUpperCase()}</span>
              <span className="text-xl font-extrabold text-zinc-900 dark:text-white font-mono">
                {selectedVersion === 'v3' ? '24,310' : selectedVersion === 'v2' ? '24,285' : '23,900'}
              </span>
              <span className="text-[10px] text-emerald-600 block">+25 new parcels added in v3</span>
            </div>
            <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-800 space-y-1">
              <span className="text-xs text-zinc-500">Verified Rate</span>
              <span className="text-xl font-extrabold text-zinc-900 dark:text-white font-mono">
                {selectedVersion === 'v3' ? '95.4%' : selectedVersion === 'v2' ? '93.1%' : '88.5%'}
              </span>
              <span className="text-[10px] text-emerald-600 block">+2.3% verification improvement</span>
            </div>
            <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-800 space-y-1">
              <span className="text-xs text-zinc-500">Dispute Flagged Count</span>
              <span className="text-xl font-extrabold text-red-600 font-mono">
                {selectedVersion === 'v3' ? '42' : selectedVersion === 'v2' ? '45' : '52'}
              </span>
              <span className="text-[10px] text-emerald-600 block">-3 disputes resolved</span>
            </div>
          </div>

          <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-2xl border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-900 dark:text-emerald-200">
            <span className="font-bold block mb-1">Dataset Diff Summary ({selectedVersion.toUpperCase()} vs Previous):</span>
            <p>All schema fields match Karnataka LGD standards. No unauthorized modifications or missing survey indexes found.</p>
          </div>
        </div>
      )}
    </div>
  );
};
