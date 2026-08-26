import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { TrustBadge } from '../common/TrustBadge';
import {
  ShieldCheck,
  ShieldAlert,
  Hash,
  Cpu,
  Lock,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  FileText,
  Search,
  Layers,
  ArrowRight,
  ExternalLink,
  Copy,
  Check,
  AlertOctagon,
  Database,
  Link as LinkIcon,
} from 'lucide-react';
import { mockLandRecords } from '../../data/mockData';

export const BlockchainVerificationScreen: React.FC = () => {
  const { selectedRecord, setSelectedRecord, navigateTo, t } = useApp();

  const [activeRecordId, setActiveRecordId] = useState<string>(
    selectedRecord ? selectedRecord.id : 'KA-1273'
  );
  const [isVerifying, setIsVerifying] = useState<boolean>(false);
  const [copied, setCopied] = useState<string | null>(null);

  const currentRecord =
    mockLandRecords.find((r) => r.id === activeRecordId) || mockLandRecords[0];

  // Cryptographic details
  const registeredHash = currentRecord.currentHash;
  // If KA-1273, simulate mismatch
  const isMismatch = currentRecord.id === 'KA-1273';
  const calculatedHash = isMismatch
    ? 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'
    : currentRecord.currentHash;

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleReVerify = () => {
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
    }, 800);
  };

  return (
    <div id="blockchain-verification-desktop" className="space-y-6 w-full pb-10">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 font-medium">
            <span>Blockchain & Cybersecurity</span>
            <span>/</span>
            <span>Proof-of-Authority (PoA) Consortium</span>
            <span>/</span>
            <span className="text-emerald-700 dark:text-emerald-400 font-bold">Cryptographic Verifier</span>
          </div>
          <h1 className="text-2xl font-extrabold text-zinc-900 dark:text-white mt-1">
            Blockchain Land Integrity Verifier
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Real-time SHA-256 state tree reconciliation against distributed state government nodes.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {isMismatch ? (
            <TrustBadge status="integrity_mismatch" customText="⚠ HASH MISMATCH FLAGGED" size="md" />
          ) : (
            <TrustBadge status="integrity_verified" customText="✓ 100% CONSENSUS VERIFIED" size="md" />
          )}
        </div>
      </div>

      {/* Record Selector Bar */}
      <div className="p-4 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300">Select Land Record:</span>
          <select
            value={activeRecordId}
            onChange={(e) => {
              setActiveRecordId(e.target.value);
              const rec = mockLandRecords.find((r) => r.id === e.target.value);
              if (rec) setSelectedRecord(rec);
            }}
            className="p-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-xs font-bold text-zinc-900 dark:text-zinc-100 outline-none focus:ring-2 focus:ring-emerald-600"
          >
            {mockLandRecords.map((r) => (
              <option key={r.id} value={r.id}>
                {r.id} - Survey {r.surveyNumber} ({r.villageName}) {r.id === 'KA-1273' ? '⚠️ [ALERT: Mismatch]' : '✓ [Verified]'}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={handleReVerify}
          disabled={isVerifying}
          className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold flex items-center gap-2 transition-colors shadow-xs"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isVerifying ? 'animate-spin' : ''}`} />
          <span>{isVerifying ? 'Recalculating SHA-256 Tree...' : 'Re-verify Proof on Nodes'}</span>
        </button>
      </div>

      {/* Verification Results Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Cryptographic Comparison (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Status Alert Banner */}
          <div
            className={`p-5 rounded-3xl border shadow-sm ${
              isMismatch
                ? 'bg-red-50/90 dark:bg-red-950/40 border-red-200 dark:border-red-900/60'
                : 'bg-emerald-50/90 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900/60'
            }`}
          >
            <div className="flex items-start gap-3.5">
              <div
                className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 shadow-xs mt-0.5 ${
                  isMismatch
                    ? 'bg-red-600 text-white animate-pulse'
                    : 'bg-emerald-700 text-white'
                }`}
              >
                {isMismatch ? <ShieldAlert className="w-5 h-5" /> : <ShieldCheck className="w-5 h-5" />}
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3
                    className={`font-extrabold text-sm ${
                      isMismatch ? 'text-red-900 dark:text-red-200' : 'text-emerald-900 dark:text-emerald-200'
                    }`}
                  >
                    {isMismatch
                      ? 'CRITICAL INTEGRITY TAMPER DETECTED: HASH MISMATCH'
                      : 'ALL CONSORTIUM NODES IN CONSENSUS (CRYPTOGRAPHICALLY CLEAN)'}
                  </h3>
                </div>
                <p
                  className={`text-xs leading-relaxed ${
                    isMismatch ? 'text-red-800 dark:text-red-300' : 'text-emerald-800 dark:text-emerald-300'
                  }`}
                >
                  {isMismatch
                    ? `The recalculated cryptographic digest of record ${currentRecord.id} does not match the immutable genesis root recorded in Block #1049281. The database state may have been modified outside the authorized mutation protocol.`
                    : `Record ${currentRecord.id} exactly matches the Merkle tree root on all 7 participating state validator nodes. No unauthorized alterations detected.`}
                </p>
              </div>
            </div>
          </div>

          {/* Hash Comparison Box */}
          <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
            <h3 className="font-extrabold text-xs text-zinc-800 dark:text-zinc-200 uppercase tracking-wider flex items-center gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
              <Hash className="w-4 h-4 text-emerald-700" />
              Cryptographic State Comparison
            </h3>

            {/* Registered Blockchain Hash */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-zinc-700 dark:text-zinc-300">
                  1. Registered Block Root Hash (Block #1049281)
                </span>
                <button
                  onClick={() => handleCopy(registeredHash, 'registered')}
                  className="text-[11px] text-emerald-700 dark:text-emerald-400 font-semibold flex items-center gap-1 hover:underline"
                >
                  {copied === 'registered' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  <span>{copied === 'registered' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <div className="p-3 rounded-xl bg-zinc-900 font-mono text-[11px] text-emerald-400 break-all select-all border border-zinc-800">
                {registeredHash}
              </div>
            </div>

            {/* Recalculated Live Database Hash */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-zinc-700 dark:text-zinc-300">
                  2. Recalculated Live RTC State Tree Hash
                </span>
                <button
                  onClick={() => handleCopy(calculatedHash, 'calculated')}
                  className="text-[11px] text-emerald-700 dark:text-emerald-400 font-semibold flex items-center gap-1 hover:underline"
                >
                  {copied === 'calculated' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  <span>{copied === 'calculated' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <div
                className={`p-3 rounded-xl font-mono text-[11px] break-all select-all border ${
                  isMismatch
                    ? 'bg-red-950 text-red-300 border-red-800'
                    : 'bg-zinc-900 text-emerald-400 border-zinc-800'
                }`}
              >
                {calculatedHash}
              </div>
            </div>

            {/* Interactive SHA-256 Hash Builder Formula */}
            <div className="p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200 dark:border-zinc-700 text-xs space-y-1">
              <span className="font-bold text-zinc-500 uppercase text-[10px] block">
                Canonical Hash Input Vector
              </span>
              <p className="font-mono text-[11px] text-zinc-700 dark:text-zinc-300">
                SHA256({currentRecord.id} + {currentRecord.surveyNumber} + {currentRecord.areaHectares} + {currentRecord.ownerName} + {currentRecord.villageName})
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Consortium Node Telemetry (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Validator Nodes Telemetry */}
          <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3">
              <h3 className="font-extrabold text-xs text-zinc-800 dark:text-zinc-200 uppercase tracking-wider flex items-center gap-2">
                <Cpu className="w-4 h-4 text-emerald-700" />
                Consortium Validator Nodes
              </h3>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-2 py-0.5 rounded font-bold">
                7 Nodes Online
              </span>
            </div>

            <div className="space-y-2.5 text-xs">
              {[
                { name: 'Node 01 - Karnataka Revenue HQ (Bhoomi)', status: 'VALIDATED', ping: '12ms' },
                { name: 'Node 02 - Ministry of Rural Development', status: 'VALIDATED', ping: '24ms' },
                { name: 'Node 03 - NIC Bengaluru Data Center', status: 'VALIDATED', ping: '8ms' },
                { name: 'Node 04 - Survey of India (SoI)', status: 'VALIDATED', ping: '31ms' },
                { name: 'Node 05 - District Registrar Office', status: 'VALIDATED', ping: '15ms' },
                { name: 'Node 06 - State Blockchain Cell (KDEM)', status: 'VALIDATED', ping: '18ms' },
                { name: 'Node 07 - High Court Judicial Archive', status: 'VALIDATED', ping: '22ms' },
              ].map((node, i) => (
                <div
                  key={i}
                  className="p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200 dark:border-zinc-700 flex items-center justify-between"
                >
                  <div className="space-y-0.5">
                    <span className="font-bold text-zinc-900 dark:text-white block truncate">
                      {node.name}
                    </span>
                    <span className="text-[10px] text-zinc-400 font-mono">
                      Latency: {node.ping} • Istanbul BFT
                    </span>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-full">
                    {node.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="p-5 rounded-3xl bg-zinc-900 text-white shadow-md space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-zinc-300">
              Audit & Redressal Next Steps
            </h4>
            <p className="text-xs text-zinc-400">
              {isMismatch
                ? 'Flagged records trigger automated Sentinel alerts for the Tahsildar and initiate physical re-survey protocol.'
                : 'Cryptographic proof certificate can be downloaded for legal dispute resolution in revenue courts.'}
            </p>
            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={() => navigateTo('audit_logs')}
                className="w-full py-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold transition-colors text-center"
              >
                Inspect Immutable Audit Log Trail →
              </button>
              <button
                onClick={() => navigateTo('citizen_complaint')}
                className="w-full py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold transition-colors text-center"
              >
                Report to District Revenue Tribunal
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
