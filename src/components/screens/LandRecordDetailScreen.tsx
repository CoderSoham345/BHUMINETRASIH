import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { TrustBadge } from '../common/TrustBadge';
import {
  FileText,
  ShieldCheck,
  ShieldAlert,
  MapPin,
  Clock,
  Map,
  Sparkles,
  Download,
  Share2,
  AlertTriangle,
  History,
  CheckCircle2,
  ExternalLink,
  ChevronRight,
  User,
  Building,
} from 'lucide-react';
import { mockLandRecords } from '../../data/mockData';

export const LandRecordDetailScreen: React.FC = () => {
  const { selectedRecord, setSelectedRecord, navigateTo, t } = useApp();

  const record = selectedRecord || mockLandRecords[0];
  const [activeTab, setActiveTab] = useState<'overview' | 'documents' | 'history' | 'gis' | 'integrity'>('overview');

  return (
    <div id="land-record-detail-desktop" className="space-y-6 w-full pb-10">
      {/* Top Breadcrumb & Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 font-medium">
            <button onClick={() => navigateTo('land_records')} className="hover:underline">
              Land Records
            </button>
            <span>/</span>
            <span className="text-emerald-700 dark:text-emerald-400 font-bold">{record.id}</span>
          </div>
          <h1 className="text-2xl font-extrabold text-zinc-900 dark:text-white mt-1">
            Cadastral Title Deed: Survey No. {record.surveyNumber || record.surveyNo}
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            {record.villageName} • {record.areaHectares ?? record.areaHa} Ha • Record of Rights, Tenancy and Crops (RTC Form No. 16)
          </p>
        </div>

        <div className="flex items-center gap-2">
          {record.id === 'KA-1273' ? (
            <TrustBadge status="integrity_mismatch" customText="⚠ INTEGRITY MISMATCH" size="md" />
          ) : (
            <TrustBadge status="integrity_verified" customText="✓ INTEGRITY VERIFIED" size="md" />
          )}
          <TrustBadge status="prototype_data" customText="PROTOTYPE DATA" size="md" />
        </div>
      </div>

      {/* Action Toolbar */}
      <div className="p-3 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => {
              setSelectedRecord(record);
              navigateTo('blockchain_verification');
            }}
            className="px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Verify Blockchain Hash</span>
          </button>

          <button
            onClick={() => {
              setSelectedRecord(record);
              navigateTo('history_timeline');
            }}
            className="px-3.5 py-2 rounded-xl bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 text-xs font-bold flex items-center gap-1.5 transition-colors"
          >
            <History className="w-4 h-4 text-blue-600" />
            <span>View Mutation History</span>
          </button>

          <button
            onClick={() => navigateTo('document_intelligence')}
            className="px-3.5 py-2 rounded-xl bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 text-xs font-bold flex items-center gap-1.5 transition-colors"
          >
            <FileText className="w-4 h-4 text-emerald-600" />
            <span>View Statutory Documents</span>
          </button>
        </div>

        <button
          onClick={() => navigateTo('citizen_complaint')}
          className="px-3.5 py-2 rounded-xl bg-red-50 hover:bg-red-100 dark:bg-red-950/40 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-900/60 text-xs font-bold flex items-center gap-1.5 transition-colors"
        >
          <AlertTriangle className="w-4 h-4 text-red-600" />
          <span>Report Title Discrepancy</span>
        </button>
      </div>

      {/* Tabs Navigation */}
      <div className="flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-2">
        {[
          { id: 'overview', label: '1. Title Overview', icon: FileText },
          { id: 'documents', label: '2. Registered Documents', icon: Download },
          { id: 'history', label: '3. Mutation Chain', icon: History },
          { id: 'gis', label: '4. Cadastral Boundary (GIS)', icon: Map },
          { id: 'integrity', label: '5. Cryptographic State', icon: ShieldCheck },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-colors ${
                isActive
                  ? 'bg-emerald-800 text-white shadow-xs'
                  : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content Display */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {/* Left: Statutory Title Details */}
          <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
            <h3 className="font-extrabold text-sm text-zinc-900 dark:text-white uppercase tracking-wider flex items-center gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
              <FileText className="w-4 h-4 text-emerald-700" />
              Statutory RTC Information (Form 16)
            </h3>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between py-1.5 border-b border-zinc-100 dark:border-zinc-800">
                <span className="text-zinc-500">Cadastral Record ID:</span>
                <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">{record.id}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-zinc-100 dark:border-zinc-800">
                <span className="text-zinc-500">Survey & Hissa Number:</span>
                <span className="font-mono font-bold text-zinc-900 dark:text-white">{record.surveyNumber || record.surveyNo}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-zinc-100 dark:border-zinc-800">
                <span className="text-zinc-500">Village Name:</span>
                <span className="font-semibold text-zinc-800 dark:text-zinc-200">{record.villageName}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-zinc-100 dark:border-zinc-800">
                <span className="text-zinc-500">Total Extent / Area:</span>
                <span className="font-bold text-zinc-900 dark:text-white">{record.areaHectares ?? record.areaHa} Hectares ({record.areaAcres} Acres)</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-zinc-100 dark:border-zinc-800">
                <span className="text-zinc-500">Land Tenancy Type:</span>
                <span className="font-semibold text-zinc-800 dark:text-zinc-200">{record.landType}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-zinc-100 dark:border-zinc-800">
                <span className="text-zinc-500">Classification / Soil:</span>
                <span className="font-semibold text-emerald-700 dark:text-emerald-400">{record.classification || record.soilClassification}</span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-zinc-500">Last Revenue Audit:</span>
                <span className="font-mono text-zinc-700 dark:text-zinc-300">{record.lastUpdated}</span>
              </div>
            </div>
          </div>

          {/* Right: Ownership & Cryptographic Fingerprint */}
          <div className="space-y-6">
            {/* Primary Khata Holder */}
            <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
              <h3 className="font-extrabold text-sm text-zinc-900 dark:text-white uppercase tracking-wider flex items-center gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
                <User className="w-4 h-4 text-emerald-700" />
                Registered Khata Title Holder
              </h3>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 flex items-center justify-center font-bold text-lg">
                  {(record.ownerName || record.ownerMasked || 'U').charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-sm text-zinc-900 dark:text-white">
                    {record.ownerName || record.ownerMasked}
                  </h4>
                  <p className="text-xs text-zinc-500 font-mono">
                    Khata No: KT-849201 • Joint Tenants: 0
                  </p>
                </div>
              </div>
            </div>

            {/* Cryptographic SHA-256 State Root */}
            <div className="p-6 rounded-3xl bg-zinc-900 text-white shadow-md space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider">
                  Consortium SHA-256 State Hash
                </span>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-400 font-mono px-2 py-0.5 rounded border border-emerald-500/30">
                  Block #1049281
                </span>
              </div>

              <div className="p-3 rounded-xl bg-zinc-950 border border-zinc-800 font-mono text-[11px] text-emerald-400 break-all select-all">
                {record.currentHash}
              </div>

              <div className="flex items-center justify-between text-xs text-zinc-400 pt-1">
                <span>Consensus: Proof-of-Authority</span>
                <button
                  onClick={() => {
                    setSelectedRecord(record);
                    navigateTo('blockchain_verification');
                  }}
                  className="text-emerald-400 hover:underline font-semibold"
                >
                  Verify Proof →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'documents' && (
        <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
          <h3 className="font-extrabold text-sm text-zinc-900 dark:text-white uppercase tracking-wider">
            Registered Documents for {record.id}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            {[
              { title: 'Sale Deed (Form No. 1)', date: '12 May 2018', hash: 'e8f1...92a1' },
              { title: 'Tippani Resurvey Extract', date: '04 Oct 2021', hash: '4b7a...33cd' },
              { title: 'Tax Clearance Certificate', date: '19 Jan 2026', hash: '09d2...11ff' },
            ].map((doc, i) => (
              <div key={i} className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200 dark:border-zinc-700 space-y-2">
                <span className="font-bold text-zinc-900 dark:text-white block">{doc.title}</span>
                <span className="text-zinc-500 block text-[11px]">{doc.date}</span>
                <span className="font-mono text-[10px] text-zinc-400 block break-all">Hash: {doc.hash}</span>
                <button
                  onClick={() => navigateTo('document_intelligence')}
                  className="mt-2 text-xs text-emerald-700 dark:text-emerald-400 font-bold hover:underline"
                >
                  Analyze with OCR AI →
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'history' && (
        <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
          <h3 className="font-extrabold text-sm text-zinc-900 dark:text-white uppercase tracking-wider">
            Mutation History Chain
          </h3>
          <div className="space-y-3 text-xs">
            {[
              { year: '2024', event: 'Boundary Verification', desc: 'Resurvey recorded 2.48 Hectares after NH-44 highway buffer adjustment.' },
              { year: '2018', event: 'Primary Title Transfer (Sale Deed)', desc: 'Purchased by Ramesh Kumar Gowda from ancestral partition holder.' },
              { year: '2005', event: 'Genesis Digital Registration', desc: 'First computerization under Karnataka Bhoomi Pilot project.' },
            ].map((ev, i) => (
              <div key={i} className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200 dark:border-zinc-700 flex items-start gap-3">
                <span className="font-mono font-bold text-emerald-700 text-sm">{ev.year}</span>
                <div>
                  <h4 className="font-bold text-zinc-900 dark:text-white">{ev.event}</h4>
                  <p className="text-zinc-600 dark:text-zinc-400 mt-0.5">{ev.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'gis' && (
        <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-sm text-zinc-900 dark:text-white uppercase tracking-wider">
              Cadastral Boundary Map Preview
            </h3>
            <button
              onClick={() => navigateTo('gis_map')}
              className="text-xs text-emerald-700 font-bold hover:underline"
            >
              Open Full GIS Command Center →
            </button>
          </div>
          <div className="h-64 rounded-2xl bg-zinc-100 dark:bg-zinc-950 flex items-center justify-center border border-zinc-200 dark:border-zinc-800">
            <span className="text-xs text-zinc-400 font-mono">
              Survey No. {record.surveyNumber || record.surveyNo} Polygon Boundary Rendered (EPSG:4326)
            </span>
          </div>
        </div>
      )}

      {activeTab === 'integrity' && (
        <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
          <h3 className="font-extrabold text-sm text-zinc-900 dark:text-white uppercase tracking-wider">
            Consortium PoA Consensus Verification
          </h3>
          <p className="text-xs text-zinc-500">
            Cryptographic SHA-256 Merkle root verification against the National Rural Development Consortium.
          </p>
          <button
            onClick={() => {
              setSelectedRecord(record);
              navigateTo('blockchain_verification');
            }}
            className="px-4 py-2 rounded-xl bg-emerald-700 text-white text-xs font-bold hover:bg-emerald-600"
          >
            Launch Blockchain Verification Center
          </button>
        </div>
      )}
    </div>
  );
};
