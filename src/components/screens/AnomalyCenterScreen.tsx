import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { TrustBadge } from '../common/TrustBadge';
import {
  AlertOctagon,
  AlertTriangle,
  ShieldAlert,
  CheckCircle2,
  ChevronRight,
  Filter,
  Lock,
  Compass,
  FileText,
  Search,
  Eye,
  Check,
  RotateCcw,
} from 'lucide-react';
import { mockAnomalies, mockLandRecords } from '../../data/mockData';
import { Anomaly } from '../../types';

export const AnomalyCenterScreen: React.FC = () => {
  const { setSelectedRecord, navigateTo, t } = useApp();

  const [severityFilter, setSeverityFilter] = useState<'all' | 'critical' | 'high' | 'medium'>('all');
  const [resolvedIds, setResolvedIds] = useState<string[]>([]);
  const [selectedAnomaly, setSelectedAnomaly] = useState<Anomaly | null>(mockAnomalies[0]);

  const filteredAnomalies = mockAnomalies.filter((anm) => {
    if (severityFilter !== 'all' && anm.severity !== severityFilter) return false;
    return true;
  });

  const handleInspect = (anomaly: Anomaly) => {
    const rec = mockLandRecords.find((r) => r.id === anomaly.recordId) || mockLandRecords[0];
    setSelectedRecord(rec);
    if (anomaly.severity === 'critical') {
      navigateTo('blockchain_verification');
    } else {
      navigateTo('record_details');
    }
  };

  const handleResolve = (id: string) => {
    setResolvedIds((prev) => [...prev, id]);
  };

  return (
    <div id="anomaly-center-desktop" className="space-y-6 w-full pb-10">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 font-medium">
            <span>Security & Integrity</span>
            <span>/</span>
            <span>Sentinel Intelligence Engine</span>
            <span>/</span>
            <span className="text-red-600 dark:text-red-400 font-bold">Live Anomaly Center</span>
          </div>
          <h1 className="text-2xl font-extrabold text-zinc-900 dark:text-white mt-1">
            Sentinel Anomaly & Integrity Alert Feed
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Real-time rule-based & ML watchdog scanning RTC mutations, geospatial encroachment, and hash divergences.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <TrustBadge status="prototype_data" customText="SENTINEL WATCHDOG ACTIVE" size="md" />
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="p-4 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-zinc-500 dark:text-zinc-400 mr-2 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" /> Severity Filter:
          </span>
          {[
            { id: 'all', label: 'All Alerts (7)' },
            { id: 'critical', label: 'Critical (1)' },
            { id: 'high', label: 'High (3)' },
            { id: 'medium', label: 'Medium (2)' },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setSeverityFilter(f.id as any)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                severityFilter === f.id
                  ? 'bg-red-700 text-white shadow-xs'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="text-xs text-zinc-500 dark:text-zinc-400 font-mono">
          {resolvedIds.length} Flagged Items Resolved in Session
        </div>
      </div>

      {/* 2-Column Desktop Grid: List of Anomalies (7 cols) + Anomaly Details Inspector (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Anomalies Feed */}
        <div className="lg:col-span-7 space-y-3">
          {filteredAnomalies.map((anm) => {
            const isResolved = resolvedIds.includes(anm.id);
            const isSelected = selectedAnomaly?.id === anm.id;

            return (
              <div
                key={anm.id}
                onClick={() => setSelectedAnomaly(anm)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                  isSelected
                    ? 'border-red-500 dark:border-red-500 bg-red-50/50 dark:bg-red-950/30 shadow-sm'
                    : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-zinc-300'
                } ${isResolved ? 'opacity-50' : ''}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md ${
                        anm.severity === 'critical'
                          ? 'bg-red-600 text-white animate-pulse'
                          : anm.severity === 'high'
                          ? 'bg-amber-600 text-white'
                          : 'bg-blue-600 text-white'
                      }`}
                    >
                      {anm.severity}
                    </span>
                    <span className="text-xs font-mono font-bold text-zinc-700 dark:text-zinc-300">
                      {anm.recordId}
                    </span>
                  </div>

                  <span className="text-[11px] text-zinc-400 font-mono">{anm.timestamp}</span>
                </div>

                <h4 className="font-bold text-sm text-zinc-900 dark:text-white mt-2">
                  {anm.title}
                </h4>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">
                  {anm.description}
                </p>

                <div className="mt-3 flex items-center justify-between pt-2 border-t border-zinc-100 dark:border-zinc-800/60 text-xs">
                  <span className="text-[11px] text-zinc-500 font-medium">
                    Village: {anm.village}
                  </span>
                  <span className="font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
                    Select to Inspect →
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: Selected Anomaly Resolution Panel */}
        <div className="lg:col-span-5 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm p-6 space-y-4 sticky top-20">
          {selectedAnomaly ? (
            <>
              <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                  Anomaly Investigation
                </span>
                <span
                  className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-md ${
                    selectedAnomaly.severity === 'critical'
                      ? 'bg-red-600 text-white'
                      : 'bg-amber-600 text-white'
                  }`}
                >
                  {selectedAnomaly.severity}
                </span>
              </div>

              <div className="space-y-3">
                <h3 className="text-base font-extrabold text-zinc-900 dark:text-white">
                  {selectedAnomaly.title}
                </h3>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {selectedAnomaly.description}
                </p>

                <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700 space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Target Record:</span>
                    <span className="font-bold text-emerald-700 dark:text-emerald-400 font-mono">
                      {selectedAnomaly.recordId}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Village:</span>
                    <span className="font-semibold text-zinc-800 dark:text-zinc-200">
                      {selectedAnomaly.village}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Trigger Module:</span>
                    <span className="font-mono text-zinc-700 dark:text-zinc-300">
                      {selectedAnomaly.type}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-2 pt-3 border-t border-zinc-100 dark:border-zinc-800">
                <button
                  onClick={() => handleInspect(selectedAnomaly)}
                  className="w-full py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold transition-colors shadow-xs"
                >
                  Open Dedicated Verification View →
                </button>

                <button
                  onClick={() => handleResolve(selectedAnomaly.id)}
                  disabled={resolvedIds.includes(selectedAnomaly.id)}
                  className="w-full py-2.5 rounded-xl bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 text-xs font-semibold transition-colors disabled:opacity-50"
                >
                  {resolvedIds.includes(selectedAnomaly.id)
                    ? '✓ Marked as Under Field Survey'
                    : 'Dispatch Field Surveyor & Resolve Flag'}
                </button>
              </div>
            </>
          ) : (
            <div className="text-center py-12 text-zinc-400 text-xs">
              Select an alert from the left feed to investigate.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
