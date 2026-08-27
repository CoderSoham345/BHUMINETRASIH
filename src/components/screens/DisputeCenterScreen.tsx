import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { TrustBadge } from '../common/TrustBadge';
import {
  AlertTriangle,
  ShieldAlert,
  Search,
  Filter,
  MapPin,
  FileText,
  ArrowRight,
  CheckCircle2,
  Clock,
  Scale,
} from 'lucide-react';
import { mockLandRecords } from '../../data/mockData';

export const DisputeCenterScreen: React.FC = () => {
  const { setSelectedRecord, navigateTo } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState<'all' | 'high' | 'pending' | 'resolved'>('all');

  const disputedRecords = mockLandRecords.filter(
    (rec) => rec.status === 'Disputed' || rec.status === 'disputed' || rec.disputeNotes
  );

  const filteredDisputes = disputedRecords.filter((rec) => {
    const matchesSearch =
      rec.surveyNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.villageName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  return (
    <div id="dispute-center-screen" className="space-y-6 pb-12 w-full max-w-7xl mx-auto">
      {/* Header Banner */}
      <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 border border-zinc-200 dark:border-zinc-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-red-600 text-white flex items-center justify-center shadow-md">
            <Scale className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-extrabold text-zinc-900 dark:text-white">
                Dispute & Litigation Center
              </h1>
              <span className="text-[10px] bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300 px-2 py-0.5 rounded font-mono font-bold">
                42 Active Cases
              </span>
            </div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Monitor active litigation, title conflicts, boundary disputes, and revenue court resolutions.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-zinc-400" />
            <input
              type="text"
              placeholder="Search Survey No. or ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2 text-xs rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 focus:ring-2 focus:ring-red-500 w-60"
            />
          </div>
          <button
            onClick={() => navigateTo('gis_map')}
            className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white rounded-xl text-xs font-bold transition-colors shadow-xs flex items-center gap-1.5"
          >
            <span>Show on Red GIS Map</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-zinc-900 p-5 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-1">
          <span className="text-xs text-zinc-500 font-medium">Total Disputed Parcels</span>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-extrabold text-red-600">42</span>
            <span className="text-xs font-mono text-red-500 bg-red-50 dark:bg-red-950/50 px-2 py-0.5 rounded">+3 this month</span>
          </div>
        </div>
        <div className="bg-white dark:bg-zinc-900 p-5 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-1">
          <span className="text-xs text-zinc-500 font-medium">High Priority Litigation</span>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-extrabold text-amber-600">12</span>
            <span className="text-xs font-mono text-amber-500 bg-amber-50 dark:bg-amber-950/50 px-2 py-0.5 rounded">Court Stay Active</span>
          </div>
        </div>
        <div className="bg-white dark:bg-zinc-900 p-5 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-1">
          <span className="text-xs text-zinc-500 font-medium">Pending Officer Review</span>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-extrabold text-zinc-900 dark:text-white">18</span>
            <span className="text-xs font-mono text-blue-500 bg-blue-50 dark:bg-blue-950/50 px-2 py-0.5 rounded">In Progress</span>
          </div>
        </div>
        <div className="bg-white dark:bg-zinc-900 p-5 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-1">
          <span className="text-xs text-zinc-500 font-medium">Resolved & Cleared</span>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-extrabold text-emerald-600">128</span>
            <span className="text-xs font-mono text-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 px-2 py-0.5 rounded">Archived</span>
          </div>
        </div>
      </div>

      {/* Disputed Cases Table / Cards */}
      <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-4">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            <h3 className="font-bold text-base text-zinc-900 dark:text-white">Active Dispute Flagged Parcels</h3>
          </div>
          <span className="text-xs text-zinc-500 font-mono">Showing {filteredDisputes.length} records</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredDisputes.map((rec) => (
            <div
              key={rec.id}
              className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/40 border border-red-200 dark:border-red-900/50 space-y-3 relative overflow-hidden flex flex-col justify-between"
            >
              <div className="absolute top-0 right-0 w-2 h-full bg-red-600" />
              
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-extrabold text-sm text-red-700 dark:text-red-400">Survey No. {rec.surveyNo}</span>
                    <span className="text-[10px] font-mono bg-red-100 dark:bg-red-950 text-red-800 dark:text-red-300 px-2 py-0.5 rounded">
                      {rec.id}
                    </span>
                  </div>
                  <span className="text-xs font-bold text-red-600 bg-red-50 dark:bg-red-900/40 px-2.5 py-1 rounded-full">
                    Disputed / Litigation
                  </span>
                </div>

                <div className="text-xs text-zinc-600 dark:text-zinc-300 space-y-1">
                  <p className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-zinc-400" />
                    <span>Village: <strong>{rec.villageName}</strong>, Taluk: {rec.taluk}</span>
                  </p>
                  <p className="flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-zinc-400" />
                    <span>Area: {rec.areaHa} Ha | Khata: KH-88321</span>
                  </p>
                </div>

                <div className="p-3 bg-red-50/80 dark:bg-red-950/30 rounded-xl border border-red-200 dark:border-red-900/40 text-xs text-red-900 dark:text-red-200">
                  <span className="font-bold block mb-0.5">Dispute Reason / Notes:</span>
                  <p>{rec.disputeNotes || 'Title conflicting claim filed under Karnataka Land Revenue Act Section 136(3).'}</p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-zinc-200 dark:border-zinc-700 text-xs">
                <span className="text-zinc-400 font-mono">Hash: {rec.currentHash.substring(0, 12)}...</span>
                <button
                  onClick={() => {
                    setSelectedRecord(rec);
                    navigateTo('record_details');
                  }}
                  className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white rounded-xl font-bold transition-colors shadow-xs flex items-center gap-1.5"
                >
                  <span>Review Case File →</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
