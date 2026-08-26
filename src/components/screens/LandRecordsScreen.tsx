import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { TrustBadge } from '../common/TrustBadge';
import {
  Search,
  Filter,
  ArrowUpDown,
  FileText,
  ShieldCheck,
  ShieldAlert,
  AlertTriangle,
  Eye,
  Download,
  Share2,
  CheckCircle2,
  Clock,
  History,
  AlertOctagon,
} from 'lucide-react';
import { mockLandRecords } from '../../data/mockData';
import { LandRecord } from '../../types';

export const LandRecordsScreen: React.FC = () => {
  const { setSelectedRecord, navigateTo, t } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sortField, setSortField] = useState<'id' | 'surveyNumber' | 'areaHectares' | 'ownerName'>('id');
  const [sortAsc, setSortAsc] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const filteredRecords = mockLandRecords
    .filter((rec) => {
      const sNo = rec.surveyNumber || rec.surveyNo;
      const oName = rec.ownerName || rec.ownerMasked;
      const matchesSearch =
        rec.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
        rec.villageName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        oName.toLowerCase().includes(searchQuery.toLowerCase());

      if (!matchesSearch) return false;
      if (statusFilter === 'verified') return rec.status.toLowerCase() === 'verified';
      if (statusFilter === 'disputed') return rec.status.toLowerCase() === 'disputed';
      if (statusFilter === 'pending') return rec.status.toLowerCase() === 'pending';
      return true;
    })
    .sort((a, b) => {
      let comparison = 0;
      const aSNo = a.surveyNumber || a.surveyNo;
      const bSNo = b.surveyNumber || b.surveyNo;
      const aArea = a.areaHectares ?? a.areaHa;
      const bArea = b.areaHectares ?? b.areaHa;
      const aOwner = a.ownerName || a.ownerMasked;
      const bOwner = b.ownerName || b.ownerMasked;

      if (sortField === 'id') comparison = a.id.localeCompare(b.id);
      if (sortField === 'surveyNumber') comparison = aSNo.localeCompare(bSNo);
      if (sortField === 'areaHectares') comparison = aArea - bArea;
      if (sortField === 'ownerName') comparison = aOwner.localeCompare(bOwner);
      return sortAsc ? comparison : -comparison;
    });

  const totalPages = Math.ceil(filteredRecords.length / itemsPerPage);
  const paginatedRecords = filteredRecords.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleSort = (field: typeof sortField) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(true);
    }
  };

  const handleSelectRecord = (record: LandRecord, targetScreen: 'record_details' | 'blockchain_verification' | 'history_timeline' = 'record_details') => {
    setSelectedRecord(record);
    navigateTo(targetScreen);
  };

  return (
    <div id="land-records-desktop" className="space-y-6 w-full pb-10">
      {/* Top Banner with Prototype Warning */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 font-medium">
            <span>Land Governance</span>
            <span>/</span>
            <span>Record of Rights, Tenancy and Crops (RTC)</span>
            <span>/</span>
            <span className="text-emerald-700 dark:text-emerald-400 font-bold">Consortium Ledger</span>
          </div>
          <h1 className="text-2xl font-extrabold text-zinc-900 dark:text-white mt-1">
            Cadastral Land Records Master Ledger
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Immutable title repository anchored with Proof-of-Authority block roots and SHA-256 state tree hashes.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <TrustBadge status="prototype_data" customText="⚠ PROTOTYPE DATA" size="md" />
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="p-4 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 flex-1">
          {/* Search Input */}
          <div className="relative flex-1 min-w-[240px]">
            <Search className="w-4 h-4 absolute left-3 top-3 text-zinc-400" />
            <input
              type="text"
              placeholder="Search Record ID, Survey No., Owner..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/60 text-zinc-900 dark:text-zinc-100 outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>

          {/* Status Filter Buttons */}
          <div className="flex items-center gap-1.5">
            {[
              { id: 'all', label: 'All Records' },
              { id: 'verified', label: '✓ Verified (Clean)' },
              { id: 'disputed', label: 'Disputed' },
              { id: 'pending', label: 'Pending Review' },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => {
                  setStatusFilter(f.id);
                  setCurrentPage(1);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                  statusFilter === f.id
                    ? 'bg-emerald-800 text-white shadow-xs'
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="text-xs text-zinc-500 dark:text-zinc-400 font-mono">
          Showing {filteredRecords.length} Records
        </div>
      </div>

      {/* Full Desktop Land Records Table */}
      <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden flex flex-col">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-zinc-50 dark:bg-zinc-800/70 border-b border-zinc-200 dark:border-zinc-800 text-[11px] font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
              <tr>
                <th
                  onClick={() => handleSort('id')}
                  className="px-4 py-3.5 cursor-pointer hover:text-zinc-800 dark:hover:text-white"
                >
                  <div className="flex items-center gap-1.5">
                    <span>Record ID</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th
                  onClick={() => handleSort('surveyNumber')}
                  className="px-4 py-3.5 cursor-pointer hover:text-zinc-800 dark:hover:text-white"
                >
                  <div className="flex items-center gap-1.5">
                    <span>Survey Number</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th className="px-4 py-3.5">Village</th>
                <th
                  onClick={() => handleSort('areaHectares')}
                  className="px-4 py-3.5 cursor-pointer hover:text-zinc-800 dark:hover:text-white"
                >
                  <div className="flex items-center gap-1.5">
                    <span>Area (Ha)</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th className="px-4 py-3.5">Land Type</th>
                <th className="px-4 py-3.5">Land Use</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5">Last Updated</th>
                <th className="px-4 py-3.5">Cryptographic Integrity</th>
                <th className="px-4 py-3.5 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {paginatedRecords.map((rec) => (
                <tr
                  key={rec.id}
                  className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors"
                >
                  <td className="px-4 py-3.5 font-mono font-bold text-emerald-800 dark:text-emerald-300">
                    {rec.id}
                  </td>

                  <td className="px-4 py-3.5 font-bold text-zinc-900 dark:text-white font-mono">
                    {rec.surveyNumber || rec.surveyNo}
                  </td>

                  <td className="px-4 py-3.5 text-zinc-700 dark:text-zinc-300">
                    {rec.villageName}
                  </td>

                  <td className="px-4 py-3.5 font-mono text-zinc-900 dark:text-white font-semibold">
                    {rec.areaHectares ?? rec.areaHa} Ha
                  </td>

                  <td className="px-4 py-3.5 text-zinc-600 dark:text-zinc-400">
                    {rec.landType}
                  </td>

                  <td className="px-4 py-3.5 text-zinc-600 dark:text-zinc-400">
                    {rec.classification || rec.soilClassification}
                  </td>

                  <td className="px-4 py-3.5">
                    <span
                      className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-full capitalize ${
                        rec.status.toLowerCase() === 'verified'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          : rec.status.toLowerCase() === 'disputed'
                          ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                          : 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                      }`}
                    >
                      {rec.status}
                    </span>
                  </td>

                  <td className="px-4 py-3.5 text-zinc-500 font-mono text-[11px]">
                    {rec.lastUpdated}
                  </td>

                  <td className="px-4 py-3.5">
                    {rec.id === 'KA-1273' ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300 px-2 py-0.5 rounded-full animate-pulse">
                        <AlertOctagon className="w-3 h-3 text-red-600" />
                        Hash Mismatch Flag
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-2 py-0.5 rounded-full">
                        <ShieldCheck className="w-3 h-3 text-emerald-600" />
                        SHA-256 Verified
                      </span>
                    )}
                  </td>

                  <td className="px-4 py-3.5 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => handleSelectRecord(rec, 'record_details')}
                        className="px-2.5 py-1 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold flex items-center gap-1 transition-colors"
                        title="View Detailed Record"
                      >
                        <Eye className="w-3 h-3" />
                        <span>Details</span>
                      </button>

                      <button
                        onClick={() => handleSelectRecord(rec, 'blockchain_verification')}
                        className="px-2.5 py-1 rounded-lg bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-200 text-xs font-semibold flex items-center gap-1 transition-colors"
                        title="Verify Hash on Blockchain"
                      >
                        <ShieldCheck className="w-3 h-3 text-emerald-600" />
                        <span>Verify</span>
                      </button>

                      <button
                        onClick={() => handleSelectRecord(rec, 'history_timeline')}
                        className="px-2.5 py-1 rounded-lg bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-200 text-xs font-semibold flex items-center gap-1 transition-colors"
                        title="Mutation History Timeline"
                      >
                        <History className="w-3 h-3 text-blue-600" />
                        <span>History</span>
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
            Page {currentPage} of {totalPages || 1} ({filteredRecords.length} records)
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
