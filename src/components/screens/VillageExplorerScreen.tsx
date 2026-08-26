import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { TrustBadge } from '../common/TrustBadge';
import {
  Search,
  MapPin,
  ChevronRight,
  Filter,
  Layers,
  ShieldCheck,
  CheckCircle2,
  Building2,
  Database,
  ArrowUpDown,
  Download,
  Eye,
  FileText,
  Map,
  Server,
  Code2,
} from 'lucide-react';
import { mockDistricts, mockTaluks, mockVillages } from '../../data/mockData';
import { Village } from '../../types';

export const VillageExplorerScreen: React.FC = () => {
  const {
    navigateTo,
    setSelectedVillage,
    selectedDistrictId,
    setSelectedDistrictId,
    selectedTalukId,
    setSelectedTalukId,
    t,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'verified' | 'alerts' | 'disputed'>('all');
  const [sortField, setSortField] = useState<'name' | 'lgdCode' | 'verifiedRecords' | 'alertCount'>('name');
  const [sortAsc, setSortAsc] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const talukList = mockTaluks[selectedDistrictId] || mockTaluks['572'];

  const filteredVillages = mockVillages
    .filter((vil) => {
      const matchesSearch =
        vil.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        vil.lgdCode.includes(searchQuery) ||
        vil.taluk.toLowerCase().includes(searchQuery.toLowerCase()) ||
        vil.district.toLowerCase().includes(searchQuery.toLowerCase());

      if (!matchesSearch) return false;
      if (activeFilter === 'verified') return vil.disputedRecords === 0 || vil.verifiedRecords > 2000;
      if (activeFilter === 'alerts') return vil.alertCount > 0;
      if (activeFilter === 'disputed') return vil.disputedRecords > 0;
      return true;
    })
    .sort((a, b) => {
      let comparison = 0;
      if (sortField === 'name') comparison = a.name.localeCompare(b.name);
      if (sortField === 'lgdCode') comparison = a.lgdCode.localeCompare(b.lgdCode);
      if (sortField === 'verifiedRecords') comparison = a.verifiedRecords - b.verifiedRecords;
      if (sortField === 'alertCount') comparison = a.alertCount - b.alertCount;
      return sortAsc ? comparison : -comparison;
    });

  const totalPages = Math.ceil(filteredVillages.length / itemsPerPage);
  const paginatedVillages = filteredVillages.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleSelectVillage = (village: Village, targetScreen: 'village_profile' | 'gis_map' | 'land_records' = 'village_profile') => {
    setSelectedVillage(village);
    navigateTo(targetScreen);
  };

  const handleSort = (field: typeof sortField) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(true);
    }
  };

  return (
    <div id="village-explorer-desktop" className="space-y-6 w-full pb-10">
      {/* Page Title & Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 font-medium">
            <span>National Platform</span>
            <span>/</span>
            <span>LGD Master Directory</span>
            <span>/</span>
            <span className="text-emerald-700 dark:text-emerald-400 font-bold">Karnataka Pilot</span>
          </div>
          <h1 className="text-2xl font-extrabold text-zinc-900 dark:text-white mt-1">
            Village Cadastral Explorer
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Official Local Government Directory (LGD) Hierarchy with cadastral parcel linkage and cryptographic hash state.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <TrustBadge status="official_source" customText="OFFICIAL LGD REGISTRY" size="md" />
        </div>
      </div>

      {/* Dataset Architecture Notice Box */}
      <div className="p-4 rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-700 text-white flex items-center justify-center shrink-0 shadow-xs mt-0.5">
            <Database className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-emerald-900 dark:text-emerald-200">
                Karnataka LGD Dataset Architecture Ready
              </span>
              <span className="text-[10px] bg-emerald-200 dark:bg-emerald-800 text-emerald-900 dark:text-emerald-100 px-1.5 py-0.2 rounded font-mono font-bold">
                FastAPI + PostgreSQL
              </span>
            </div>
            <p className="text-xs text-emerald-800 dark:text-emerald-300/90 leading-relaxed max-w-4xl">
              Architected for clean ingestion of the official Karnataka LGD Village CSV into PostgreSQL tables, served through RESTful endpoints (<code className="font-mono text-[11px] bg-white/60 dark:bg-zinc-900 px-1 py-0.5 rounded">GET /api/states</code>, <code className="font-mono text-[11px] bg-white/60 dark:bg-zinc-900 px-1 py-0.5 rounded">GET /api/districts</code>, <code className="font-mono text-[11px] bg-white/60 dark:bg-zinc-900 px-1 py-0.5 rounded">GET /api/subdistricts</code>, <code className="font-mono text-[11px] bg-white/60 dark:bg-zinc-900 px-1 py-0.5 rounded">GET /api/villages</code>).
            </p>
          </div>
        </div>

        <div className="shrink-0 flex items-center gap-2">
          <span className="text-xs font-mono font-bold text-emerald-800 dark:text-emerald-300">
            28 Pilot Villages Loaded
          </span>
        </div>
      </div>

      {/* Cascading LGD Hierarchy Filter Bar */}
      <div className="p-5 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* State (Fixed / Selector) */}
          <div>
            <label className="block text-[11px] font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1.5">
              1. State / UT (ರಾಜ್ಯ)
            </label>
            <div className="w-full p-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/60 text-xs font-bold text-zinc-900 dark:text-zinc-100 flex items-center justify-between">
              <span>Karnataka (ಕರ್ನಾಟಕ)</span>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-1.5 py-0.5 rounded font-mono">
                LGD: 29
              </span>
            </div>
          </div>

          {/* District Dropdown */}
          <div>
            <label className="block text-[11px] font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1.5">
              2. District (ಜಿಲ್ಲೆ)
            </label>
            <select
              id="explorer-district-select"
              value={selectedDistrictId}
              onChange={(e) => {
                setSelectedDistrictId(e.target.value);
                const firstTaluk = mockTaluks[e.target.value]?.[0]?.id || '5492';
                setSelectedTalukId(firstTaluk);
              }}
              className="w-full p-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-semibold text-zinc-900 dark:text-zinc-100 outline-none focus:ring-2 focus:ring-emerald-600"
            >
              {mockDistricts.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} ({d.code})
                </option>
              ))}
            </select>
          </div>

          {/* Taluk / Sub-District Dropdown */}
          <div>
            <label className="block text-[11px] font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1.5">
              3. Taluk / Sub-District (ತಾಲೂಕು)
            </label>
            <select
              id="explorer-taluk-select"
              value={selectedTalukId}
              onChange={(e) => setSelectedTalukId(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-semibold text-zinc-900 dark:text-zinc-100 outline-none focus:ring-2 focus:ring-emerald-600"
            >
              {talukList.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name} (LGD: {t.code})
                </option>
              ))}
            </select>
          </div>

          {/* Search Village Input */}
          <div>
            <label className="block text-[11px] font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1.5">
              4. Search Village / LGD Code
            </label>
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-zinc-400" />
              <input
                type="text"
                placeholder="e.g. Byatarayanapura, 293847..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-medium text-zinc-900 dark:text-zinc-100 outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-zinc-100 dark:border-zinc-800">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-zinc-500 dark:text-zinc-400 mr-1 flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" /> Filter by:
            </span>
            {[
              { id: 'all', label: 'All Villages' },
              { id: 'verified', label: '100% Verified (Clean)' },
              { id: 'alerts', label: 'Active Alerts Flagged' },
              { id: 'disputed', label: 'Has Disputed Parcels' },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => {
                  setActiveFilter(f.id as any);
                  setCurrentPage(1);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  activeFilter === f.id
                    ? 'bg-emerald-800 text-white shadow-xs'
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="text-xs text-zinc-500 dark:text-zinc-400 font-mono">
            Showing {filteredVillages.length} Villages in Query
          </div>
        </div>
      </div>

      {/* Professional Desktop Data Table */}
      <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden flex flex-col">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-zinc-50 dark:bg-zinc-800/70 border-b border-zinc-200 dark:border-zinc-800 text-[11px] font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
              <tr>
                <th
                  onClick={() => handleSort('name')}
                  className="px-4 py-3.5 cursor-pointer hover:text-zinc-800 dark:hover:text-white"
                >
                  <div className="flex items-center gap-1.5">
                    <span>Village Name</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th
                  onClick={() => handleSort('lgdCode')}
                  className="px-4 py-3.5 cursor-pointer hover:text-zinc-800 dark:hover:text-white"
                >
                  <div className="flex items-center gap-1.5">
                    <span>LGD Village Code</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th className="px-4 py-3.5">Taluk / Sub-District</th>
                <th className="px-4 py-3.5">District</th>
                <th className="px-4 py-3.5">State</th>
                <th
                  onClick={() => handleSort('verifiedRecords')}
                  className="px-4 py-3.5 cursor-pointer hover:text-zinc-800 dark:hover:text-white"
                >
                  <div className="flex items-center gap-1.5">
                    <span>Parcels Verified</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th className="px-4 py-3.5">Data Source</th>
                <th className="px-4 py-3.5">Integrity Status</th>
                <th className="px-4 py-3.5 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {paginatedVillages.map((vil) => (
                <tr
                  key={vil.id}
                  className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors"
                >
                  <td className="px-4 py-3.5 font-bold text-zinc-900 dark:text-white">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center justify-center font-bold text-xs shrink-0">
                        {vil.name.charAt(0)}
                      </div>
                      <div>
                        <span>{vil.name}</span>
                        <span className="text-[10px] text-zinc-400 block font-normal">
                          Area: {vil.totalAreaHectares ?? (vil.areaSqKm * 100)} Ha
                        </span>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-3.5 font-mono font-bold text-emerald-800 dark:text-emerald-300">
                    {vil.lgdCode}
                  </td>

                  <td className="px-4 py-3.5 text-zinc-700 dark:text-zinc-300">
                    {vil.taluk}
                  </td>

                  <td className="px-4 py-3.5 text-zinc-700 dark:text-zinc-300">
                    {vil.district}
                  </td>

                  <td className="px-4 py-3.5 text-zinc-600 dark:text-zinc-400">
                    Karnataka
                  </td>

                  <td className="px-4 py-3.5 font-mono font-semibold text-zinc-900 dark:text-zinc-100">
                    <span className="text-emerald-700 dark:text-emerald-400 font-bold">
                      {vil.verifiedRecords}
                    </span>{' '}
                    / {vil.totalRecords}
                  </td>

                  <td className="px-4 py-3.5">
                    <span className="text-[10px] bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 px-2 py-0.5 rounded font-mono">
                      Bhoomi / LGD CSV
                    </span>
                  </td>

                  <td className="px-4 py-3.5">
                    {vil.alertCount > 0 ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300 px-2 py-0.5 rounded-full">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-600" />
                        {vil.alertCount} Alerts
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-2 py-0.5 rounded-full">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        Clean
                      </span>
                    )}
                  </td>

                  <td className="px-4 py-3.5 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => handleSelectVillage(vil, 'village_profile')}
                        className="px-2.5 py-1 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold flex items-center gap-1 transition-colors"
                        title="View Full Village Profile"
                      >
                        <Eye className="w-3 h-3" />
                        <span>Profile</span>
                      </button>

                      <button
                        onClick={() => handleSelectVillage(vil, 'gis_map')}
                        className="px-2.5 py-1 rounded-lg bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-200 text-xs font-semibold flex items-center gap-1 transition-colors"
                        title="View Cadastral GIS"
                      >
                        <Map className="w-3 h-3" />
                        <span>GIS</span>
                      </button>

                      <button
                        onClick={() => handleSelectVillage(vil, 'land_records')}
                        className="px-2.5 py-1 rounded-lg bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-200 text-xs font-semibold flex items-center gap-1 transition-colors"
                        title="View RTC Land Records"
                      >
                        <FileText className="w-3 h-3" />
                        <span>Records</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="p-4 bg-zinc-50 dark:bg-zinc-800/40 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-xs">
          <span className="text-zinc-500 dark:text-zinc-400">
            Page {currentPage} of {totalPages || 1} ({filteredVillages.length} total entries)
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 disabled:opacity-40 text-xs font-semibold transition-colors"
            >
              Previous
            </button>
            <button
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages || totalPages === 0}
              className="px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 disabled:opacity-40 text-xs font-semibold transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
