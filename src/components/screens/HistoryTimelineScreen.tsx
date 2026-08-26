import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { TrustBadge } from '../common/TrustBadge';
import {
  Clock,
  ShieldCheck,
  FileText,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  CheckCircle2,
  Lock,
  ArrowRight,
  Hash,
} from 'lucide-react';
import { mockBlockchainEvents, mockLandRecords } from '../../data/mockData';

export const HistoryTimelineScreen: React.FC = () => {
  const { selectedRecord, navigateTo, t } = useApp();
  const [expandedEventId, setExpandedEventId] = useState<string | null>('EVT-01');

  const record = selectedRecord || mockLandRecords[0];

  return (
    <div id="history-timeline-desktop" className="space-y-6 w-full pb-10">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 font-medium">
            <span>Cadastral Records</span>
            <span>/</span>
            <span>Mutation Audit</span>
            <span>/</span>
            <span className="text-emerald-700 dark:text-emerald-400 font-bold">{record.id}</span>
          </div>
          <h1 className="text-2xl font-extrabold text-zinc-900 dark:text-white mt-1">
            Mutation History & Blockchain Block Chain
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Chronological mutation history, registered sale deeds, resurvey adjustments, and PoA block hashes for Survey {record.surveyNumber || record.surveyNo}.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <TrustBadge status="integrity_verified" customText="MERKLE TIME-SERIES" size="md" />
        </div>
      </div>

      {/* Target Record Info Box */}
      <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">
            Active Parcel Target
          </span>
          <h3 className="font-extrabold text-lg text-zinc-900 dark:text-white font-mono">
            Survey No. {record.surveyNumber || record.surveyNo} • {record.villageName}
          </h3>
          <p className="text-xs text-zinc-500">
            Registered Holder: {record.ownerName || record.ownerMasked} • Area: {record.areaHectares ?? record.areaHa} Ha • Total Blocks: 5
          </p>
        </div>

        <button
          onClick={() => navigateTo('blockchain_verification')}
          className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs"
        >
          <ShieldCheck className="w-4 h-4" />
          <span>Verify State Consensus Hash →</span>
        </button>
      </div>

      {/* Timeline Stream Container */}
      <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-6">
        <h3 className="font-extrabold text-sm text-zinc-900 dark:text-white uppercase tracking-wider border-b border-zinc-100 dark:border-zinc-800 pb-3">
          Chronological Title Mutations & Genesis Ledger
        </h3>

        <div className="relative pl-8 space-y-6 before:absolute before:left-3.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-emerald-700 dark:before:bg-emerald-800">
          {mockBlockchainEvents.map((evt, idx) => {
            const isExpanded = expandedEventId === evt.id;

            return (
              <div key={evt.id} className="relative group">
                {/* Node marker circle */}
                <div
                  className={`absolute -left-8 top-1 w-7 h-7 rounded-full border-2 border-white dark:border-zinc-900 flex items-center justify-center shadow-xs transition-transform ${
                    idx === 0
                      ? 'bg-emerald-700 text-white ring-4 ring-emerald-100 dark:ring-emerald-950'
                      : 'bg-zinc-800 text-zinc-300'
                  }`}
                >
                  <span className="text-[10px] font-mono font-bold">{mockBlockchainEvents.length - idx}</span>
                </div>

                {/* Event Content Card */}
                <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200 dark:border-zinc-700/80 shadow-xs space-y-3">
                  <div
                    onClick={() => setExpandedEventId(isExpanded ? null : evt.id)}
                    className="flex items-center justify-between cursor-pointer"
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400">
                          {evt.blockNumber || `Block #${evt.id}`}
                        </span>
                        <span className="text-[11px] text-zinc-400">• {evt.timestamp || evt.date}</span>
                      </div>
                      <h4 className="font-bold text-sm text-zinc-900 dark:text-white">{evt.action}</h4>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[10px] bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-2 py-0.5 rounded font-mono font-bold">
                        {evt.validator || evt.authority}
                      </span>
                      {isExpanded ? <ChevronUp className="w-4 h-4 text-zinc-400" /> : <ChevronDown className="w-4 h-4 text-zinc-400" />}
                    </div>
                  </div>

                  <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {evt.details}
                  </p>

                  {/* Expanded Cryptographic Hashes */}
                  {isExpanded && (
                    <div className="p-3.5 rounded-xl bg-zinc-900 text-white text-xs font-mono space-y-2 pt-2 border border-zinc-800">
                      <div>
                        <span className="text-[10px] text-zinc-400 uppercase tracking-wider block">
                          Parent State Block Hash
                        </span>
                        <span className="text-[11px] text-zinc-300 break-all">{evt.prevHash || '0x0000...0000'}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-emerald-400 uppercase tracking-wider block">
                          Current Block Root Digest (Merkle Root)
                        </span>
                        <span className="text-[11px] text-emerald-400 break-all">{evt.hash}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
