import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { TrustBadge } from '../common/TrustBadge';
import {
  GitCompare,
  ArrowRight,
  ShieldCheck,
  Building2,
  TrendingUp,
  AlertTriangle,
  MapPin,
  Layers,
} from 'lucide-react';
import { mockVillages } from '../../data/mockData';

export const VillageComparisonScreen: React.FC = () => {
  const { navigateTo, setSelectedVillage, t } = useApp();

  const [villageAId, setVillageAId] = useState(mockVillages[0].id);
  const [villageBId, setVillageBId] = useState(mockVillages[1].id);

  const villageA = mockVillages.find((v) => v.id === villageAId) || mockVillages[0];
  const villageB = mockVillages.find((v) => v.id === villageBId) || mockVillages[1];

  const comparisonRows = [
    {
      metric: 'LGD Code',
      valA: villageA.lgdCode,
      valB: villageB.lgdCode,
      format: 'code',
    },
    {
      metric: 'Taluk / Sub-District',
      valA: villageA.taluk,
      valB: villageB.taluk,
      format: 'text',
    },
    {
      metric: 'Total Geographical Area',
      valA: `${villageA.totalAreaHectares ?? (villageA.areaSqKm * 100)} Ha`,
      valB: `${villageB.totalAreaHectares ?? (villageB.areaSqKm * 100)} Ha`,
      format: 'text',
    },
    {
      metric: 'Total Cadastral Records',
      valA: villageA.totalRecords.toString(),
      valB: villageB.totalRecords.toString(),
      format: 'num',
    },
    {
      metric: 'Blockchain Verified (Integrity)',
      valA: `${villageA.verifiedRecords} (${((villageA.verifiedRecords / villageA.totalRecords) * 100).toFixed(1)}%)`,
      valB: `${villageB.verifiedRecords} (${((villageB.verifiedRecords / villageB.totalRecords) * 100).toFixed(1)}%)`,
      format: 'highlight',
    },
    {
      metric: 'Disputed Parcels (Sub-Judice)',
      valA: villageA.disputedRecords.toString(),
      valB: villageB.disputedRecords.toString(),
      format: 'warn',
    },
    {
      metric: 'Active Sentinel Alerts',
      valA: villageA.alertCount.toString(),
      valB: villageB.alertCount.toString(),
      format: 'warn',
    },
    {
      metric: 'Agriculture Land Share',
      valA: `${villageA.landUseBreakdown?.agriculture ?? villageA.landUse?.agriculturePercent ?? 60}%`,
      valB: `${villageB.landUseBreakdown?.agriculture ?? villageB.landUse?.agriculturePercent ?? 50}%`,
      format: 'pct',
    },
    {
      metric: 'Residential & Commercial',
      valA: `${(villageA.landUseBreakdown?.residential ?? villageA.landUse?.residentialPercent ?? 25) + (villageA.landUseBreakdown?.commercial ?? 5)}%`,
      valB: `${(villageB.landUseBreakdown?.residential ?? villageB.landUse?.residentialPercent ?? 35) + (villageB.landUseBreakdown?.commercial ?? 5)}%`,
      format: 'pct',
    },
    {
      metric: 'Waterbodies & Commons',
      valA: `${villageA.landUseBreakdown?.waterBodies ?? villageA.landUse?.waterBodiesPercent ?? 5}%`,
      valB: `${villageB.landUseBreakdown?.waterBodies ?? villageB.landUse?.waterBodiesPercent ?? 5}%`,
      format: 'pct',
    },
  ];

  return (
    <div id="village-comparison-desktop" className="space-y-6 w-full pb-10">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 font-medium">
            <span>Research & Policy</span>
            <span>/</span>
            <span>Comparative Matrix</span>
            <span>/</span>
            <span className="text-emerald-700 dark:text-emerald-400 font-bold">Village Benchmarking</span>
          </div>
          <h1 className="text-2xl font-extrabold text-zinc-900 dark:text-white mt-1">
            Comparative Cadastral & Governance Matrix
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Side-by-side indicator analysis across Local Government Directory (LGD) units in Karnataka.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <TrustBadge status="official_source" customText="LGD HARMONIZED" size="md" />
        </div>
      </div>

      {/* Selectors Bar */}
      <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        {/* Village A Selector */}
        <div>
          <label className="block text-xs font-bold text-emerald-800 dark:text-emerald-400 uppercase tracking-wider mb-2">
            Baseline Village (A)
          </label>
          <select
            value={villageAId}
            onChange={(e) => setVillageAId(e.target.value)}
            className="w-full p-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-xs font-bold text-zinc-900 dark:text-zinc-100 outline-none focus:ring-2 focus:ring-emerald-600"
          >
            {mockVillages.map((v) => (
              <option key={v.id} value={v.id}>
                {v.name} (LGD: {v.lgdCode} • {v.taluk})
              </option>
            ))}
          </select>
        </div>

        {/* Village B Selector */}
        <div>
          <label className="block text-xs font-bold text-blue-800 dark:text-blue-400 uppercase tracking-wider mb-2">
            Comparison Target (B)
          </label>
          <select
            value={villageBId}
            onChange={(e) => setVillageBId(e.target.value)}
            className="w-full p-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-xs font-bold text-zinc-900 dark:text-zinc-100 outline-none focus:ring-2 focus:ring-blue-600"
          >
            {mockVillages.map((v) => (
              <option key={v.id} value={v.id}>
                {v.name} (LGD: {v.lgdCode} • {v.taluk})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Side-by-Side Comparison Table */}
      <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="bg-zinc-50 dark:bg-zinc-800/70 border-b border-zinc-200 dark:border-zinc-800 text-[11px] font-bold text-zinc-500 uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4 w-1/3">Governance & Spatial Metric</th>
              <th className="px-6 py-4 w-1/3 text-emerald-800 dark:text-emerald-400 font-extrabold text-sm">
                {villageA.name}
              </th>
              <th className="px-6 py-4 w-1/3 text-blue-800 dark:text-blue-400 font-extrabold text-sm">
                {villageB.name}
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {comparisonRows.map((row, i) => (
              <tr key={i} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                <td className="px-6 py-3.5 font-semibold text-zinc-700 dark:text-zinc-300">
                  {row.metric}
                </td>
                <td className="px-6 py-3.5 font-mono text-zinc-900 dark:text-white font-bold">
                  {row.format === 'highlight' ? (
                    <span className="text-emerald-700 dark:text-emerald-400">{row.valA}</span>
                  ) : row.format === 'warn' ? (
                    <span className="text-amber-700 dark:text-amber-400">{row.valA}</span>
                  ) : (
                    row.valA
                  )}
                </td>
                <td className="px-6 py-3.5 font-mono text-zinc-900 dark:text-white font-bold">
                  {row.format === 'highlight' ? (
                    <span className="text-emerald-700 dark:text-emerald-400">{row.valB}</span>
                  ) : row.format === 'warn' ? (
                    <span className="text-amber-700 dark:text-amber-400">{row.valB}</span>
                  ) : (
                    row.valB
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
