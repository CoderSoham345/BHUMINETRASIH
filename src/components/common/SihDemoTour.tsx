import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Sparkles,
  ChevronRight,
  ChevronLeft,
  X,
  Play,
  ShieldCheck,
  MapPin,
  FileText,
  AlertOctagon,
  Sliders,
  CheckCircle2,
} from 'lucide-react';

export const SihDemoTour: React.FC = () => {
  const { sihTourStep, nextTourStep, prevTourStep, exitTour } = useApp();

  if (sihTourStep === null) return null;

  const tourPoints = [
    {
      step: 1,
      title: '1. Government Officer Dashboard',
      narration: 'Official overview showing Karnataka pilot statistics, LGD village count, verified cadastral land parcels, and real-time integrity alerts.',
      icon: ShieldCheck,
      badge: 'Officer View',
    },
    {
      step: 2,
      title: '2. Village Explorer (Cascading LGD)',
      narration: 'Hierarchical query across State → District (Bengaluru Urban) → Taluk (Bengaluru North) → Village (Byatarayanapura, LGD: 293847).',
      icon: MapPin,
      badge: 'LGD Registry',
    },
    {
      step: 3,
      title: '3. Village Cadastral Profile',
      narration: 'Comprehensive village card with LGD verification seal, land-use breakdown, verified parcels (2,317), and dispute indicators.',
      icon: FileText,
      badge: 'Profile',
    },
    {
      step: 4,
      title: '4. Geospatial GIS & Cadastral Overlay',
      narration: 'High-precision spatial map with vector boundaries, land use layers, satellite imagery, and live parcel status pins.',
      icon: MapPin,
      badge: 'GIS Layer',
    },
    {
      step: 5,
      title: '5. Land Records Master Ledger',
      narration: 'Filterable list of survey parcels (KA-1273 to KA-1276) with survey numbers, areas, and verified audit status tags.',
      icon: FileText,
      badge: 'Land RTC',
    },
    {
      step: 6,
      title: '6. Parcel Record Details (KA-1273)',
      narration: 'Detailed title breakdown: Survey No. 127/3, 2.48 hectares, Irrigated, with quick actions to verify blockchain cryptographic integrity.',
      icon: FileText,
      badge: 'Cadastre',
    },
    {
      step: 7,
      title: '7. Blockchain Cryptographic Verification (MATCH)',
      narration: 'Real-time SHA-256 state tree comparison confirming Current Hash = Blockchain Hash (INTEGRITY MATCH).',
      icon: ShieldCheck,
      badge: 'Blockchain',
    },
    {
      step: 8,
      title: '8. Tamper Simulation (INTEGRITY MISMATCH)',
      narration: 'Detects unauthorized cadastral modifications or area alteration immediately with visual alert and lock triggers.',
      icon: AlertOctagon,
      badge: 'Cybersecurity',
    },
    {
      step: 9,
      title: '9. Immutable Mutation History Timeline',
      narration: 'Cryptographically linked historical trail of genesis creation, boundary resurvey, land-use shift, and mutation orders.',
      icon: FileText,
      badge: 'Audit Trail',
    },
    {
      step: 10,
      title: '10. Automated Anomaly Sentinel',
      narration: 'AI & rule-based detection of hash mismatches, suspicious area spikes, rapid succession transfers, and missing documents.',
      icon: AlertOctagon,
      badge: 'Anomaly AI',
    },
    {
      step: 11,
      title: '11. Document Intelligence & OCR',
      narration: 'Automated extraction of survey numbers, transfer parties, statutory revenue clauses, and cryptographic hashing of uploaded deeds.',
      icon: FileText,
      badge: 'Doc AI',
    },
    {
      step: 12,
      title: '12. AI Research Assistant (Gemini Grounded)',
      narration: 'Evidence-based Q&A with transparent citations to LGD records, GIS layers, and blockchain ledgers + policy disclaimers.',
      icon: Sparkles,
      badge: 'Gemini AI',
    },
    {
      step: 13,
      title: '13. Research Analytics & Trend Analysis',
      narration: 'Visual land distribution charts, anomaly severity breakdowns, and longitudinal land-use shift metrics.',
      icon: Sliders,
      badge: 'Analytics',
    },
    {
      step: 14,
      title: '14. Multi-Village Comparison Matrix',
      narration: 'Side-by-side empirical comparison of Byatarayanapura vs Kothanur across 8 governance and development metrics.',
      icon: Sliders,
      badge: 'Policy Lab',
    },
    {
      step: 15,
      title: '15. Policy Innovation Simulation Sandbox',
      narration: 'Simulate policy variables (e.g. +10% Urban Expansion) to model spatial pressure, agricultural decline, and boundary risks.',
      icon: Sliders,
      badge: 'Simulation',
    },
    {
      step: 16,
      title: '16. Citizen Services & Grievance Tracking',
      narration: 'Public citizen interface for searching survey numbers, verifying records, downloading certified copies, and tracking complaints.',
      icon: ShieldCheck,
      badge: 'Citizen Portal',
    },
  ];

  const currentPoint = tourPoints[sihTourStep - 1] || tourPoints[0];
  const Icon = currentPoint.icon;

  return (
    <div
      id="sih-demo-tour-banner"
      className="fixed bottom-6 right-6 left-6 md:left-auto md:w-[480px] z-50 bg-zinc-950/95 text-white rounded-3xl shadow-2xl border border-emerald-500/50 backdrop-blur-xl p-5 animate-in slide-in-from-bottom duration-300"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-emerald-700/90 flex items-center justify-center text-emerald-200 shrink-0 ring-1 ring-emerald-400/40">
            <Icon className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-extrabold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-500/30">
                SIH 2026 Walkthrough • Step {sihTourStep} of 16
              </span>
              <span className="text-[10px] text-zinc-400 font-mono">{currentPoint.badge}</span>
            </div>
            <h4 className="text-sm font-extrabold text-zinc-100 mt-0.5">{currentPoint.title}</h4>
          </div>
        </div>

        <button
          id="sih-tour-exit-btn"
          onClick={exitTour}
          className="p-1.5 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
          title="Exit Tour"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <p className="text-xs text-zinc-200 mt-3 leading-relaxed bg-zinc-900/90 p-3 rounded-2xl border border-zinc-800">
        {currentPoint.narration}
      </p>

      <div className="flex items-center justify-between mt-4 pt-3 border-t border-zinc-800/80 text-xs">
        <button
          id="sih-tour-prev-btn"
          onClick={prevTourStep}
          disabled={sihTourStep === 1}
          className="px-3.5 py-1.5 rounded-xl text-zinc-300 hover:bg-zinc-800 disabled:opacity-30 disabled:pointer-events-none flex items-center gap-1 font-semibold text-xs transition-colors"
        >
          <ChevronLeft className="w-4 h-4" /> Prev
        </button>

        {/* Indicator dots */}
        <div className="flex items-center gap-1">
          {tourPoints.map((p) => (
            <div
              key={p.step}
              className={`h-1.5 rounded-full transition-all ${
                p.step === sihTourStep
                  ? 'w-5 bg-emerald-400'
                  : p.step < sihTourStep
                  ? 'w-2 bg-emerald-700'
                  : 'w-1.5 bg-zinc-800'
              }`}
            />
          ))}
        </div>

        <button
          id="sih-tour-next-btn"
          onClick={nextTourStep}
          className="px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 font-extrabold text-white flex items-center gap-1 text-xs shadow-md active:scale-95 transition-all"
        >
          {sihTourStep === 16 ? 'Complete Tour' : 'Next Step'} <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
