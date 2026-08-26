import React from 'react';
import { TrustBadge } from '../common/TrustBadge';
import {
  ShieldCheck,
  Award,
  Layers,
  Database,
  Cpu,
  Lock,
  Sparkles,
  AlertTriangle,
  Building,
  CheckCircle2,
  GitBranch,
} from 'lucide-react';

export const MethodologyScreen: React.FC = () => {
  return (
    <div id="methodology-desktop" className="space-y-6 w-full pb-10">
      {/* Top Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-[#0F4A38] via-[#155A44] to-[#1E6B52] text-white shadow-lg border border-emerald-800/60 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] bg-emerald-400 text-zinc-950 font-bold px-2 py-0.5 rounded uppercase tracking-wider">
              SIH 2026 • SIH26019
            </span>
            <span className="text-xs text-emerald-200">
              Ministry of Rural Development • Blockchain & Cybersecurity Theme
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Architecture, Methodology & Technical Specification
          </h1>
          <p className="text-sm text-emerald-100 max-w-2xl">
            Complete technical blueprint for the National Digital Platform for Research, Policy Innovation, and Evidence-Based Land Governance.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <TrustBadge status="official_source" customText="MoRD SPECIFICATION" size="md" />
        </div>
      </div>

      {/* 4 Architectural Pillars Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Pillar 1 */}
        <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 flex items-center justify-center font-bold text-sm">
              01
            </div>
            <h3 className="font-extrabold text-base text-zinc-900 dark:text-white">
              LGD Spatial Hierarchy & Cadastral GIS
            </h3>
          </div>
          <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Directly ingests Karnataka Local Government Directory (LGD) administrative codes. Harmonizes State → District → Taluk → Gram Panchayat → Revenue Village hierarchies with GeoJSON cadastral polygons and GPS corner pins.
          </p>
        </div>

        {/* Pillar 2 */}
        <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-purple-100 dark:bg-purple-950 text-purple-800 dark:text-purple-300 flex items-center justify-center font-bold text-sm">
              02
            </div>
            <h3 className="font-extrabold text-base text-zinc-900 dark:text-white">
              Proof-of-Authority (PoA) Consortium Blockchain
            </h3>
          </div>
          <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Consortium PoA network anchored across State Revenue Dept, Survey Dept, NIC, and High Court Registry nodes. Every RTC mutation generates a SHA-256 state root, rendering unauthorized record tampering mathematically impossible.
          </p>
        </div>

        {/* Pillar 3 */}
        <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 flex items-center justify-center font-bold text-sm">
              03
            </div>
            <h3 className="font-extrabold text-base text-zinc-900 dark:text-white">
              Sentinel Anomaly Watchdog & Rule-Based ML
            </h3>
          </div>
          <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Continuous background audit scanning mutation frequency spikes, area sum mismatches, waterbody buffer encroachments, and unverified rapid transfers to preemptively flag fraudulent actions before registration.
          </p>
        </div>

        {/* Pillar 4 */}
        <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 flex items-center justify-center font-bold text-sm">
              04
            </div>
            <h3 className="font-extrabold text-base text-zinc-900 dark:text-white">
              Grounded Gemini AI & Spatial Econometrics
            </h3>
          </div>
          <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Grounded LLM pipeline trained on Karnataka Land Revenue Act (1964) and revenue court rulings, coupled with spatial econometric Markov chain simulations for predicting agricultural loss and GP tax yields.
          </p>
        </div>
      </div>
    </div>
  );
};
