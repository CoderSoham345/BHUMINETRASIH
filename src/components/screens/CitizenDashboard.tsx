import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { TrustBadge } from '../common/TrustBadge';
import {
  Search,
  FileText,
  ShieldCheck,
  MapPin,
  Clock,
  ChevronRight,
  Download,
  AlertCircle,
  HelpCircle,
  PhoneCall,
  Sparkles,
  ShieldAlert,
  ArrowRight,
  CheckCircle2,
  FileSearch,
} from 'lucide-react';
import { mockLandRecords } from '../../data/mockData';

export const CitizenDashboard: React.FC = () => {
  const { navigateTo, setSelectedRecord, selectedVillage, complaints, t } = useApp();
  const [searchQuery, setSearchQuery] = useState('');

  const myRecord = mockLandRecords[0]; // KA-1273

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigateTo('land_records');
  };

  return (
    <div id="citizen-dashboard-desktop" className="space-y-6 w-full pb-10">
      {/* Top Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-[#0F4A38] via-[#14533F] to-[#1E6B52] text-white shadow-lg border border-emerald-800/60 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] bg-emerald-400 text-zinc-950 font-bold px-2 py-0.5 rounded uppercase tracking-wider">
              Citizen Land Services
            </span>
            <span className="text-xs text-emerald-200">
              Government of Karnataka • Bhoomi Land Portal Linkage
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Public Land Records & Grievance Portal
          </h1>
          <p className="text-sm text-emerald-100 max-w-2xl">
            Direct citizen access to tamper-evident land records, cryptographic RTC verification, and automated grievance resolution.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <TrustBadge status="official_source" customText="DIRECT RTC ACCESS" size="md" />
        </div>
      </div>

      {/* Quick Survey Search Banner */}
      <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-3">
        <h3 className="font-extrabold text-sm text-zinc-900 dark:text-white uppercase tracking-wider">
          Search Your Parcel by Survey Number / Khata
        </h3>
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-zinc-400" />
            <input
              type="text"
              placeholder="Enter Survey Number (e.g. 127/3, 128/1) or Khata Number..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 text-sm rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-sm transition-colors shadow-xs"
          >
            Search Land Records
          </button>
        </form>
      </div>

      {/* 3-Column Citizen Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Column 1: Citizen Land Record Spotlight */}
        <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">
              Your Linked Land Parcel
            </span>
            <span className="text-[10px] bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300 font-bold px-2 py-0.5 rounded-full">
              Attention Required
            </span>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700 space-y-2">
              <div className="flex justify-between">
                <span className="text-zinc-500">Survey No.:</span>
                <span className="font-bold text-zinc-900 dark:text-white font-mono">{myRecord.surveyNumber || myRecord.surveyNo}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Owner:</span>
                <span className="font-bold text-zinc-900 dark:text-white">{myRecord.ownerName || myRecord.ownerMasked}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Area:</span>
                <span className="font-bold text-emerald-700">{myRecord.areaHectares ?? myRecord.areaHa} Ha</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Village:</span>
                <span className="font-semibold text-zinc-800 dark:text-zinc-200">{myRecord.villageName}</span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 space-y-1">
              <span className="font-bold text-red-900 dark:text-red-300 block">
                Integrity Discrepancy Flagged
              </span>
              <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                A recent mutation attempt generated a SHA-256 hash mismatch. Verify your record immediately.
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              setSelectedRecord(myRecord);
              navigateTo('blockchain_verification');
            }}
            className="w-full py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs transition-colors shadow-xs"
          >
            Verify Blockchain Ownership Proof →
          </button>
        </div>

        {/* Column 2: Public Citizen Services */}
        <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
          <h3 className="font-extrabold text-xs text-zinc-800 dark:text-zinc-200 uppercase tracking-wider border-b border-zinc-100 dark:border-zinc-800 pb-3">
            Public Land Services
          </h3>

          <div className="space-y-2.5 text-xs">
            {[
              { title: 'Download Certified RTC (Pahani)', desc: 'Digitally signed copy with QR code verification', action: () => navigateTo('land_records') },
              { title: 'Lodge Land Grievance / Dispute', desc: 'Direct escalation to Tahsildar & Revenue Inspector', action: () => navigateTo('citizen_complaint') },
              { title: 'Mutation Status Tracking', desc: 'Live tracker for title succession and sale deed transfers', action: () => navigateTo('history_timeline') },
              { title: 'View Cadastral Map (Tippani)', desc: 'Official village vector GIS boundary overlay', action: () => navigateTo('gis_map') },
            ].map((srv, i) => (
              <div
                key={i}
                onClick={srv.action}
                className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200 dark:border-zinc-700 hover:border-emerald-500 cursor-pointer transition-all space-y-0.5 group"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-zinc-900 dark:text-white group-hover:text-emerald-700 transition-colors">
                    {srv.title}
                  </span>
                  <ChevronRight className="w-4 h-4 text-zinc-400 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition-all" />
                </div>
                <p className="text-[11px] text-zinc-500">{srv.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Column 3: AI Legal Help & Grievances */}
        <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3">
            <h3 className="font-extrabold text-xs text-zinc-800 dark:text-zinc-200 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-purple-600" />
              AI Legal Assistant
            </h3>
            <span className="text-[10px] bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300 font-bold px-2 py-0.5 rounded">
              Multilingual
            </span>
          </div>

          <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Need help understanding Karnataka Land Revenue Act (1964) clauses, RTC Form 16 columns, or inheritance mutation rules?
          </p>

          <div className="p-3.5 rounded-2xl bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-900/60 text-xs space-y-2">
            <span className="font-bold text-purple-900 dark:text-purple-200 block">
              Suggested Question:
            </span>
            <p className="text-zinc-700 dark:text-zinc-300 italic text-[11px]">
              "What documents do I need for legal heir property succession in Bengaluru North?"
            </p>
          </div>

          <button
            onClick={() => navigateTo('ai_research_assistant')}
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-700 to-indigo-700 hover:from-purple-600 hover:to-indigo-600 text-white font-bold text-xs transition-colors shadow-xs"
          >
            Chat with AI Assistant (ಕನ್ನಡ / English) →
          </button>
        </div>
      </div>
    </div>
  );
};
