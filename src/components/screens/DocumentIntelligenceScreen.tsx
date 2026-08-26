import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { TrustBadge } from '../common/TrustBadge';
import {
  FileText,
  Upload,
  Sparkles,
  CheckCircle2,
  Lock,
  ChevronRight,
  ShieldCheck,
  AlertTriangle,
  RefreshCw,
  FileCheck,
  Eye,
  Hash,
} from 'lucide-react';
import { mockDocuments } from '../../data/mockData';
import { apiService } from '../../services/apiService';

export const DocumentIntelligenceScreen: React.FC = () => {
  const { t } = useApp();

  const [selectedDoc, setSelectedDoc] = useState(mockDocuments[0]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [docHash, setDocHash] = useState('E94F81A028471928471928471029485710294857');
  const [isHashedOnChain, setIsHashedOnChain] = useState(false);

  const handleSelectDoc = async (doc: (typeof mockDocuments)[0]) => {
    setSelectedDoc(doc);
    setIsProcessing(true);
    setIsHashedOnChain(false);
    try {
      await apiService.analyzeDocument(doc.name, doc.type);
    } catch (e) {
      console.warn(e);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleComputeBlockchainHash = () => {
    setIsHashedOnChain(true);
  };

  return (
    <div id="document-intelligence-desktop" className="space-y-6 w-full pb-10">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 font-medium">
            <span>AI & Automation</span>
            <span>/</span>
            <span>Multilingual Document AI</span>
            <span>/</span>
            <span className="text-purple-600 dark:text-purple-400 font-bold">OCR & Deed Extraction</span>
          </div>
          <h1 className="text-2xl font-extrabold text-zinc-900 dark:text-white mt-1">
            Multilingual Document Intelligence (OCR & AI Extraction)
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Automated Kannada/English land deed parsing, entity extraction, boundary reconciliation, and cryptographic hashing.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <TrustBadge status="ai_analysis" customText="OCR AI PIPELINE ACTIVE" size="md" />
        </div>
      </div>

      {/* Main 2-Column Grid: Document Picker & Uploader (4 cols) + Extracted Intelligence Panel (8 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Document Selector & Upload */}
        <div className="lg:col-span-4 space-y-4">
          <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
            <h3 className="font-extrabold text-xs text-zinc-800 dark:text-zinc-200 uppercase tracking-wider border-b border-zinc-100 dark:border-zinc-800 pb-3">
              Sample Revenue Deeds
            </h3>

            <div className="space-y-2.5">
              {mockDocuments.map((doc) => (
                <div
                  key={doc.id}
                  onClick={() => handleSelectDoc(doc)}
                  className={`p-3.5 rounded-2xl border text-xs cursor-pointer transition-all ${
                    selectedDoc.id === doc.id
                      ? 'border-purple-600 bg-purple-50/60 dark:bg-purple-950/30 font-semibold text-purple-950 dark:text-purple-200'
                      : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/40 text-zinc-700 dark:text-zinc-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold">{doc.name}</span>
                    <span className="text-[10px] bg-zinc-200 dark:bg-zinc-700 px-1.5 py-0.2 rounded font-mono">{doc.type}</span>
                  </div>
                  <span className="text-[11px] text-zinc-400 block mt-1">Village: {doc.village || doc.extractedData?.villageName || 'Karnataka Region'}</span>
                </div>
              ))}
            </div>

            {/* Drag and drop upload */}
            <div className="p-4 rounded-2xl border-2 border-dashed border-zinc-300 dark:border-zinc-700 text-center space-y-1">
              <Upload className="w-6 h-6 text-zinc-400 mx-auto" />
              <span className="font-bold text-zinc-700 dark:text-zinc-300 text-xs block">
                Upload New Land Deed / RTC PDF
              </span>
              <span className="text-[11px] text-zinc-400 block">
                Supports Kannada & English scanned images
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: AI Extraction & Entity Inspector */}
        <div className="lg:col-span-8 space-y-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3">
              <div>
                <h3 className="font-extrabold text-sm text-zinc-900 dark:text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-purple-600" />
                  AI OCR Entity Extraction: {selectedDoc.name}
                </h3>
                <p className="text-xs text-zinc-500">
                  Parsed using Gemini Multimodal Land Vision & Karnataka Revenue Lexicon.
                </p>
              </div>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-bold px-2 py-0.5 rounded-full">
                Confidence: 98.4%
              </span>
            </div>

            {/* Extracted Entities Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700 space-y-1">
                <span className="text-zinc-500 text-[10px] uppercase font-bold">Identified Survey Number</span>
                <p className="font-mono font-bold text-zinc-900 dark:text-white text-sm">127/3 (Hissa 3)</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700 space-y-1">
                <span className="text-zinc-500 text-[10px] uppercase font-bold">Extracted Title Holder</span>
                <p className="font-bold text-zinc-900 dark:text-white text-sm">Ramesh Kumar Gowda</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700 space-y-1">
                <span className="text-zinc-500 text-[10px] uppercase font-bold">Extent / Parcel Area</span>
                <p className="font-bold text-emerald-700 text-sm">2.48 Hectares (6.12 Acres)</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700 space-y-1">
                <span className="text-zinc-500 text-[10px] uppercase font-bold">Sub-Registrar Jurisdiction</span>
                <p className="font-semibold text-zinc-800 dark:text-zinc-200 text-sm">Yelahanka SR Office</p>
              </div>
            </div>

            {/* Cryptographic SHA-256 Document Fingerprint */}
            <div className="p-4 rounded-2xl bg-zinc-900 text-white space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-zinc-400">Document Cryptographic SHA-256 Hash</span>
                {isHashedOnChain ? (
                  <span className="text-emerald-400 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Sealed on PoA Chain
                  </span>
                ) : (
                  <span className="text-amber-400 font-bold">Pending Seal</span>
                )}
              </div>
              <p className="font-mono text-[11px] text-emerald-400 break-all select-all">
                {docHash}
              </p>
            </div>

            <button
              onClick={handleComputeBlockchainHash}
              disabled={isHashedOnChain}
              className="w-full py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
            >
              <Hash className="w-4 h-4" />
              <span>{isHashedOnChain ? '✓ Immutable Document Hash Anchored' : 'Anchor Document Hash to PoA Blockchain'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
