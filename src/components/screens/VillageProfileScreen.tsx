import React from 'react';
import { useApp } from '../../context/AppContext';
import { TrustBadge } from '../common/TrustBadge';
import {
  MapPin,
  Building2,
  FileText,
  ShieldCheck,
  AlertTriangle,
  Layers,
  Sparkles,
  TrendingUp,
  Map,
  Compass,
  ArrowRight,
  Share2,
  Download,
  CheckCircle2,
  AlertOctagon,
  Clock,
  ExternalLink,
  Users,
  TreePine,
  Droplets,
  Building,
} from 'lucide-react';
import { mockVillages, mockLandRecords } from '../../data/mockData';

export const VillageProfileScreen: React.FC = () => {
  const { selectedVillage, setSelectedRecord, navigateTo, t } = useApp();

  const village = selectedVillage || mockVillages[0];

  return (
    <div id="village-profile-desktop" className="space-y-6 w-full pb-10">
      {/* Top Profile Header */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-[#0F4A38] to-[#1E6B52] text-white shadow-lg border border-emerald-800/60 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] bg-emerald-400 text-zinc-950 font-bold px-2 py-0.5 rounded font-mono">
              LGD CODE: {village.lgdCode}
            </span>
            <span className="text-xs text-emerald-200">
              {village.taluk} Taluk • {village.district} District • Karnataka
            </span>
          </div>

          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            {village.name} Cadastral Profile
          </h1>

          <p className="text-xs text-emerald-100/90 max-w-2xl">
            Official rural cadastral settlement record linked to Karnataka Bhoomi land repository and consortium PoA blockchain ledger.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <TrustBadge status="official_source" customText="✓ OFFICIAL SOURCE" size="md" />
          <TrustBadge status="integrity_verified" customText="LEDGER SYNCED" size="md" />
        </div>
      </div>

      {/* Quick Action Bar */}
      <div className="p-3 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => navigateTo('gis_map')}
            className="px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors"
          >
            <Map className="w-4 h-4" />
            <span>View GIS Cadastre</span>
          </button>

          <button
            onClick={() => navigateTo('land_records')}
            className="px-3.5 py-2 rounded-xl bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 text-xs font-bold flex items-center gap-1.5 transition-colors"
          >
            <FileText className="w-4 h-4" />
            <span>View Land Records (RTC)</span>
          </button>

          <button
            onClick={() => {
              setSelectedRecord(mockLandRecords[0]);
              navigateTo('blockchain_verification');
            }}
            className="px-3.5 py-2 rounded-xl bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 text-xs font-bold flex items-center gap-1.5 transition-colors"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Verify Integrity</span>
          </button>

          <button
            onClick={() => {
              setSelectedRecord(mockLandRecords[0]);
              navigateTo('history_timeline');
            }}
            className="px-3.5 py-2 rounded-xl bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 text-xs font-bold flex items-center gap-1.5 transition-colors"
          >
            <Clock className="w-4 h-4 text-blue-600" />
            <span>View History</span>
          </button>
        </div>

        <button
          onClick={() => navigateTo('ai_research_assistant')}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-all"
        >
          <Sparkles className="w-4 h-4" />
          <span>Ask AI Research Assistant</span>
        </button>
      </div>

      {/* Main Multi-Column Profile Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Column 1: Administrative & Geospatial Information */}
        <div className="space-y-6">
          {/* Administrative Information */}
          <div className="p-5 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
            <h3 className="font-extrabold text-sm text-zinc-900 dark:text-white uppercase tracking-wider flex items-center gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
              <Building2 className="w-4 h-4 text-emerald-700" />
              Administrative Information
            </h3>

            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between py-1 border-b border-zinc-100 dark:border-zinc-800/60">
                <span className="text-zinc-500 dark:text-zinc-400">Village Name:</span>
                <span className="font-bold text-zinc-900 dark:text-white">{village.name}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-zinc-100 dark:border-zinc-800/60">
                <span className="text-zinc-500 dark:text-zinc-400">LGD Village Code:</span>
                <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">{village.lgdCode}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-zinc-100 dark:border-zinc-800/60">
                <span className="text-zinc-500 dark:text-zinc-400">Taluk / Sub-District:</span>
                <span className="font-semibold text-zinc-800 dark:text-zinc-200">{village.taluk}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-zinc-100 dark:border-zinc-800/60">
                <span className="text-zinc-500 dark:text-zinc-400">District:</span>
                <span className="font-semibold text-zinc-800 dark:text-zinc-200">{village.district}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-zinc-100 dark:border-zinc-800/60">
                <span className="text-zinc-500 dark:text-zinc-400">Revenue Circle:</span>
                <span className="font-semibold text-zinc-800 dark:text-zinc-200">Yelahanka Circle #4</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-zinc-500 dark:text-zinc-400">Jurisdiction Officer:</span>
                <span className="font-semibold text-zinc-800 dark:text-zinc-200">Shri K. Shivakumar (Tahsildar)</span>
              </div>
            </div>
          </div>

          {/* Geospatial Information */}
          <div className="p-5 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
            <h3 className="font-extrabold text-sm text-zinc-900 dark:text-white uppercase tracking-wider flex items-center gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
              <Compass className="w-4 h-4 text-emerald-700" />
              Geospatial Information
            </h3>

            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between py-1 border-b border-zinc-100 dark:border-zinc-800/60">
                <span className="text-zinc-500 dark:text-zinc-400">Total Geographical Area:</span>
                <span className="font-bold text-zinc-900 dark:text-white">{village.totalAreaHectares ?? (village.areaSqKm * 100)} Hectares</span>
              </div>
              <div className="flex justify-between py-1 border-b border-zinc-100 dark:border-zinc-800/60">
                <span className="text-zinc-500 dark:text-zinc-400">Centroid Coordinates:</span>
                <span className="font-mono text-zinc-700 dark:text-zinc-300">13.0624° N, 77.5912° E</span>
              </div>
              <div className="flex justify-between py-1 border-b border-zinc-100 dark:border-zinc-800/60">
                <span className="text-zinc-500 dark:text-zinc-400">Coordinate Datum:</span>
                <span className="font-mono text-zinc-700 dark:text-zinc-300">EPSG: 4326 (WGS84)</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-zinc-500 dark:text-zinc-400">Cadastral Map Status:</span>
                <span className="text-emerald-700 dark:text-emerald-400 font-bold">✓ Vector GeoJSON Digitized</span>
              </div>
            </div>
          </div>
        </div>

        {/* Column 2: Land Intelligence & Governance Indicators */}
        <div className="space-y-6">
          {/* Land Intelligence */}
          <div className="p-5 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
            <h3 className="font-extrabold text-sm text-zinc-900 dark:text-white uppercase tracking-wider flex items-center gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
              <Layers className="w-4 h-4 text-emerald-700" />
              Land Intelligence & Classification
            </h3>

            {/* Land-use breakdown progress bars */}
            {(() => {
              const agri = village.landUseBreakdown?.agriculture ?? village.landUse?.agriculturePercent ?? 60;
              const res = village.landUseBreakdown?.residential ?? village.landUse?.residentialPercent ?? 25;
              const comm = village.landUseBreakdown?.commercial ?? 5;
              const water = village.landUseBreakdown?.waterBodies ?? village.landUse?.waterBodiesPercent ?? 5;
              const infra = village.landUseBreakdown?.infrastructure ?? village.landUse?.infrastructurePercent ?? 5;

              return (
                <div className="space-y-3 text-xs">
                  <div>
                    <div className="flex justify-between font-semibold mb-1">
                      <span className="flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
                        <TreePine className="w-3.5 h-3.5" /> Agriculture (Wet/Dry)
                      </span>
                      <span>{agri}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                      <div className="h-full bg-emerald-600 rounded-full" style={{ width: `${agri}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between font-semibold mb-1">
                      <span className="flex items-center gap-1 text-amber-700 dark:text-amber-400">
                        <Building className="w-3.5 h-3.5" /> Residential & Commercial
                      </span>
                      <span>{res + comm}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                      <div className="h-full bg-amber-600 rounded-full" style={{ width: `${res + comm}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between font-semibold mb-1">
                      <span className="flex items-center gap-1 text-sky-700 dark:text-sky-400">
                        <Droplets className="w-3.5 h-3.5" /> Water Bodies & Lakes
                      </span>
                      <span>{water}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                      <div className="h-full bg-sky-600 rounded-full" style={{ width: `${water}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between font-semibold mb-1">
                      <span className="flex items-center gap-1 text-indigo-700 dark:text-indigo-400">
                        <Building2 className="w-3.5 h-3.5" /> Government Assets & Infra
                      </span>
                      <span>{infra}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                      <div className="h-full bg-indigo-600 rounded-full" style={{ width: `${infra}%` }} />
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>

          {/* Governance & Integrity Indicators */}
          <div className="p-5 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
            <h3 className="font-extrabold text-sm text-zinc-900 dark:text-white uppercase tracking-wider flex items-center gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              Governance & Integrity Indicators
            </h3>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700">
                <span className="text-[10px] font-bold text-zinc-500 uppercase">Verified RTCs</span>
                <p className="text-xl font-extrabold text-emerald-700 dark:text-emerald-400 font-mono mt-1">
                  {village.verifiedRecords}
                </p>
                <span className="text-[10px] text-zinc-500">of {village.totalRecords} total</span>
              </div>

              <div className="p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700">
                <span className="text-[10px] font-bold text-zinc-500 uppercase">Disputed Parcels</span>
                <p className="text-xl font-extrabold text-amber-700 dark:text-amber-400 font-mono mt-1">
                  {village.disputedRecords}
                </p>
                <span className="text-[10px] text-zinc-500">Sub-judice</span>
              </div>
            </div>
          </div>
        </div>

        {/* Column 3: Documents & Active Alerts */}
        <div className="space-y-6">
          {/* Active Security Alerts for Village */}
          <div className="p-5 rounded-3xl bg-red-50/70 dark:bg-red-950/30 border border-red-200 dark:border-red-900/60 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-sm text-red-900 dark:text-red-200 flex items-center gap-1.5">
                <AlertOctagon className="w-4 h-4 text-red-600" />
                Village Security Alerts
              </h3>
              <span className="text-[10px] bg-red-600 text-white font-bold px-2 py-0.5 rounded-full">
                {village.alertCount} Flags
              </span>
            </div>

            <div className="p-3 rounded-2xl bg-white dark:bg-zinc-900 border border-red-200 dark:border-red-900/40 text-xs space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-bold text-red-900 dark:text-red-300">
                  Survey No. 127/3 (KA-1273)
                </span>
                <span className="text-[9px] bg-red-600 text-white px-1.5 py-0.2 rounded font-bold">
                  CRITICAL
                </span>
              </div>
              <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                SHA-256 state tree digest differs from block #1049281.
              </p>
              <button
                onClick={() => {
                  setSelectedRecord(mockLandRecords[0]);
                  navigateTo('blockchain_verification');
                }}
                className="mt-1 text-xs font-bold text-red-700 dark:text-red-400 hover:underline flex items-center gap-1"
              >
                Inspect Cryptographic Mismatch →
              </button>
            </div>
          </div>

          {/* Official Village Documents Repository */}
          <div className="p-5 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-3">
            <h3 className="font-extrabold text-sm text-zinc-900 dark:text-white uppercase tracking-wider flex items-center gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
              <FileText className="w-4 h-4 text-emerald-700" />
              Statutory Documents
            </h3>

            <div className="space-y-2 text-xs">
              {[
                { name: 'Village Resurvey Map (Tippani)', date: '14 Jan 2024', type: 'GIS Vector' },
                { name: 'Consortium Master Title Ledger', date: '02 Feb 2026', type: 'PoA Root' },
                { name: 'Gram Panchayat Boundary Gazette', date: '19 Oct 2021', type: 'Official PDF' },
              ].map((doc, i) => (
                <div
                  key={i}
                  className="p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200 dark:border-zinc-700 flex items-center justify-between"
                >
                  <div>
                    <span className="font-bold text-zinc-900 dark:text-white block truncate">
                      {doc.name}
                    </span>
                    <span className="text-[10px] text-zinc-400 block">
                      {doc.date} • {doc.type}
                    </span>
                  </div>
                  <button
                    onClick={() => navigateTo('document_intelligence')}
                    className="p-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100"
                    title="View in Document Intelligence"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
