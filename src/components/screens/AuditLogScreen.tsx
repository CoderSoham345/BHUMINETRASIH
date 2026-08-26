import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { TrustBadge } from '../common/TrustBadge';
import {
  ShieldCheck,
  Lock,
  Search,
  Filter,
  CheckCircle2,
  Terminal,
  Activity,
  ArrowUpDown,
  Download,
} from 'lucide-react';

export const AuditLogScreen: React.FC = () => {
  const { t } = useApp();

  const [filterRole, setFilterRole] = useState<'all' | 'officer' | 'citizen' | 'researcher'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const auditEvents = [
    {
      id: 'AUD-901',
      timestamp: '25 Aug 2026, 19:42:10 IST',
      actor: 'Officer K. Shivakumar (Tahsildar)',
      role: 'officer',
      action: 'SANCTION_MUTATION_ORDER',
      target: 'Survey No. 127/3 (Byatarayanapura)',
      ip: '10.24.88.19 (Govt NIC Ingress)',
      hash: '0x82A7...9F21',
      status: 'COMMITTED',
    },
    {
      id: 'AUD-902',
      timestamp: '25 Aug 2026, 19:35:04 IST',
      actor: 'Citizen Ramesh K. (Khatedar)',
      role: 'citizen',
      action: 'BLOCKCHAIN_HASH_VERIFY',
      target: 'Survey No. 127/3 RTC Record',
      ip: '49.37.112.44 (Client Token)',
      hash: '0x33A1...BC07',
      status: 'VERIFIED',
    },
    {
      id: 'AUD-903',
      timestamp: '25 Aug 2026, 19:22:18 IST',
      actor: 'Sentinel AI Background Daemon',
      role: 'officer',
      action: 'ANOMALY_SCAN_DETECT',
      target: 'Survey No. 82/9 (Byatarayanapura)',
      ip: '10.24.88.02 (AI Inference Node)',
      hash: '0x56C7...CD11',
      status: 'FLAGGED',
    },
    {
      id: 'AUD-904',
      timestamp: '25 Aug 2026, 19:10:45 IST',
      actor: 'Researcher Policy Lab Node',
      role: 'researcher',
      action: 'POLICY_SIMULATION_RUN',
      target: 'Zoning Model: Bengaluru North Pilot',
      ip: '13.232.14.89 (Research VPC)',
      hash: '0x99D2...EA45',
      status: 'LOGGED',
    },
    {
      id: 'AUD-905',
      timestamp: '25 Aug 2026, 18:50:12 IST',
      actor: 'System Genesis Block Mint',
      role: 'officer',
      action: 'CONSORTIUM_POA_BLOCK_SEAL',
      target: 'Block #1049281 (7 Node Consensus)',
      ip: 'Internal Consortium Mesh',
      hash: '0x10FF...55AC',
      status: 'SEALED',
    },
  ];

  const filteredEvents = auditEvents.filter((ev) => {
    if (filterRole !== 'all' && ev.role !== filterRole) return false;
    if (searchQuery) {
      const match =
        ev.actor.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ev.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ev.target.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ev.id.toLowerCase().includes(searchQuery.toLowerCase());
      if (!match) return false;
    }
    return true;
  });

  return (
    <div id="audit-log-desktop" className="space-y-6 w-full pb-10">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 font-medium">
            <span>Security & Governance</span>
            <span>/</span>
            <span>Tamper-Evident Ledger</span>
            <span>/</span>
            <span className="text-emerald-700 dark:text-emerald-400 font-bold">Consortium Audit Trail</span>
          </div>
          <h1 className="text-2xl font-extrabold text-zinc-900 dark:text-white mt-1">
            Immutable Audit Trail & System Log
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Cryptographically sealed audit sequence recording all mutations, verifications, citizen complaints, and AI operations.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <TrustBadge status="integrity_verified" customText="WORM IMMUTABLE STORAGE" size="md" />
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="p-4 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 flex-1">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="w-4 h-4 absolute left-3 top-3 text-zinc-400" />
            <input
              type="text"
              placeholder="Search Actor, Action, Event ID, Target..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>

          <div className="flex items-center gap-1.5">
            {[
              { id: 'all', label: 'All Roles' },
              { id: 'officer', label: 'Officers & DAEMONS' },
              { id: 'citizen', label: 'Citizens' },
              { id: 'researcher', label: 'Researchers' },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setFilterRole(f.id as any)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                  filterRole === f.id
                    ? 'bg-emerald-800 text-white shadow-xs'
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="text-xs text-zinc-500 font-mono">
          5 Immutable Records in Stream
        </div>
      </div>

      {/* Audit Log Table */}
      <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden flex flex-col">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-zinc-50 dark:bg-zinc-800/70 border-b border-zinc-200 dark:border-zinc-800 text-[11px] font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3.5">Event ID</th>
                <th className="px-4 py-3.5">Timestamp (IST)</th>
                <th className="px-4 py-3.5">Actor</th>
                <th className="px-4 py-3.5">Action Primitive</th>
                <th className="px-4 py-3.5">Target Entity</th>
                <th className="px-4 py-3.5">Network Ingress / IP</th>
                <th className="px-4 py-3.5">Block Hash</th>
                <th className="px-4 py-3.5 text-right">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800 font-mono text-[11px]">
              {filteredEvents.map((ev) => (
                <tr key={ev.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                  <td className="px-4 py-3.5 font-bold text-emerald-700 dark:text-emerald-400">
                    {ev.id}
                  </td>
                  <td className="px-4 py-3.5 text-zinc-500">
                    {ev.timestamp}
                  </td>
                  <td className="px-4 py-3.5 font-sans font-semibold text-zinc-900 dark:text-white">
                    {ev.actor}
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded text-zinc-700 dark:text-zinc-300 font-bold">
                      {ev.action}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 font-sans text-zinc-700 dark:text-zinc-300">
                    {ev.target}
                  </td>
                  <td className="px-4 py-3.5 text-zinc-500">
                    {ev.ip}
                  </td>
                  <td className="px-4 py-3.5 text-emerald-600 font-bold">
                    {ev.hash}
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <span
                      className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        ev.status === 'COMMITTED' || ev.status === 'SEALED' || ev.status === 'VERIFIED'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          : ev.status === 'FLAGGED'
                          ? 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300 animate-pulse'
                          : 'bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200'
                      }`}
                    >
                      {ev.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
