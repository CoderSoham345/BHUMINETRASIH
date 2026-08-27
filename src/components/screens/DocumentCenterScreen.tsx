import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { TrustBadge } from '../common/TrustBadge';
import {
  FileSearch,
  Upload,
  FileText,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  Search,
  ArrowRight,
  RefreshCw,
  Lock,
  FileCheck,
} from 'lucide-react';
import { mockLandRecords } from '../../data/mockData';

export const DocumentCenterScreen: React.FC = () => {
  const { selectedRecord, setSelectedRecord, navigateTo, isTamperedDemo, setIsTamperedDemo } = useApp();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [ocrSuccess, setOcrSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState<'upload' | 'register' | 'tamper'>('upload');

  const [simulatedDoc, setSimulatedDoc] = useState({
    title: 'Sale Deed & Mutation Certificate (RTC Form 16)',
    surveyNo: '142/3A',
    khataNo: 'KH-88321',
    village: 'Byatarayanapura',
    area: '4.25 Ha',
    date: '14 Aug 2025',
    originalHash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    currentHash: isTamperedDemo
      ? 'f9c2d11832049e217fb89221183749281749281a8b9f82d1192837491823746a'
      : 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
  });

  const handleUploadSimulate = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
      setIsUploading(true);
      setOcrSuccess(false);
      setTimeout(() => {
        setIsUploading(false);
        setOcrSuccess(true);
      }, 1500);
    }
  };

  return (
    <div id="document-center-screen" className="space-y-6 pb-12 w-full max-w-7xl mx-auto">
      {/* Header Banner */}
      <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 border border-zinc-200 dark:border-zinc-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-indigo-700 text-white flex items-center justify-center shadow-md">
            <FileSearch className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-extrabold text-zinc-900 dark:text-white">
                Document Scanner & Digital Register
              </h1>
              <span className="text-[10px] bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300 px-2 py-0.5 rounded font-mono font-bold">
                OCR & SHA-256 Seal
              </span>
            </div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Upload land documents, extract structured metadata via OCR, link to land parcels, and audit cryptographic integrity.
            </p>
          </div>
        </div>

        <div className="flex bg-zinc-100 dark:bg-zinc-800 p-1 rounded-xl">
          <button
            onClick={() => setActiveTab('upload')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
              activeTab === 'upload' ? 'bg-indigo-700 text-white shadow-xs' : 'text-zinc-600 dark:text-zinc-400'
            }`}
          >
            Scanner & OCR
          </button>
          <button
            onClick={() => setActiveTab('register')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
              activeTab === 'register' ? 'bg-indigo-700 text-white shadow-xs' : 'text-zinc-600 dark:text-zinc-400'
            }`}
          >
            Digital Register
          </button>
          <button
            onClick={() => setActiveTab('tamper')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
              activeTab === 'tamper' ? 'bg-indigo-700 text-white shadow-xs' : 'text-zinc-600 dark:text-zinc-400'
            }`}
          >
            Tamper Simulation
          </button>
        </div>
      </div>

      {activeTab === 'upload' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Upload Box */}
          <div className="lg:col-span-6 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm p-6 space-y-6">
            <h3 className="font-bold text-base text-zinc-900 dark:text-white flex items-center gap-2">
              <Upload className="w-5 h-5 text-indigo-600" />
              Upload Land Document (PDF / JPG / PNG)
            </h3>

            <div className="border-2 border-dashed border-zinc-300 dark:border-zinc-700 rounded-3xl p-8 text-center space-y-4 bg-zinc-50/50 dark:bg-zinc-800/30 hover:border-indigo-500 transition-colors relative cursor-pointer">
              <input
                type="file"
                accept=".pdf,.jpg,.png,.jpeg"
                onChange={handleUploadSimulate}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
              <div className="w-14 h-14 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 flex items-center justify-center mx-auto shadow-xs">
                <Upload className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-bold text-zinc-900 dark:text-white">
                  {selectedFile ? selectedFile.name : 'Click to upload or drag and drop'}
                </p>
                <p className="text-xs text-zinc-500">Sale Deed, RTC, Khata Certificate, or Survey Map (Max 25MB)</p>
              </div>
              <span className="inline-block px-3 py-1 bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-xs">
                Browse Files
              </span>
            </div>

            {isUploading && (
              <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 flex items-center gap-3">
                <RefreshCw className="w-5 h-5 text-indigo-600 animate-spin" />
                <div>
                  <span className="text-xs font-bold text-indigo-900 dark:text-indigo-200 block">Processing OCR Extraction...</span>
                  <span className="text-[10px] text-indigo-600 dark:text-indigo-400">Parsing survey numbers, khata, and boundaries.</span>
                </div>
              </div>
            )}

            {ocrSuccess && (
              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <div>
                  <span className="text-xs font-bold text-emerald-900 dark:text-emerald-200 block">OCR Extracted Successfully (Requires Verification)</span>
                  <span className="text-[10px] text-emerald-700 dark:text-emerald-400">Extracted metadata verified against Karnataka Land Registry schema.</span>
                </div>
              </div>
            )}
          </div>

          {/* Right: OCR Extracted Preview & Linking */}
          <div className="lg:col-span-6 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm p-6 space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3">
                <h3 className="font-bold text-base text-zinc-900 dark:text-white flex items-center gap-2">
                  <FileCheck className="w-5 h-5 text-emerald-600" />
                  Extracted Document Metadata
                </h3>
                <span className="text-[10px] bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 px-2.5 py-1 rounded-full font-bold">
                  OCR Extracted — Requires Verification
                </span>
              </div>

              <div className="space-y-3 text-xs">
                <div className="p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-xl flex justify-between">
                  <span className="text-zinc-500">Document Type:</span>
                  <span className="font-bold text-zinc-900 dark:text-white">Sale Deed & Mutation Certificate</span>
                </div>
                <div className="p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-xl flex justify-between">
                  <span className="text-zinc-500">Survey Number:</span>
                  <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">142/3A</span>
                </div>
                <div className="p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-xl flex justify-between">
                  <span className="text-zinc-500">Khata Number:</span>
                  <span className="font-mono font-bold text-zinc-900 dark:text-white">KH-88321</span>
                </div>
                <div className="p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-xl flex justify-between">
                  <span className="text-zinc-500">Village / District:</span>
                  <span className="font-medium text-zinc-800 dark:text-zinc-200">Byatarayanapura, Bengaluru Urban</span>
                </div>
                <div className="p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-xl flex justify-between">
                  <span className="text-zinc-500">SHA-256 Document Hash:</span>
                  <span className="font-mono text-[10px] text-indigo-600 dark:text-indigo-400 break-all">{simulatedDoc.originalHash}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                alert('Document successfully linked to Land ID KA-LND-000124 (Survey No. 142/3A)');
                navigateTo('land_records');
              }}
              className="w-full py-3 bg-indigo-700 hover:bg-indigo-600 text-white rounded-xl text-xs font-bold transition-colors shadow-xs flex items-center justify-center gap-2"
            >
              <span>Link Document to Land Record & Seal Hash</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {activeTab === 'register' && (
        <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-4">
            <h3 className="font-bold text-base text-zinc-900 dark:text-white">Digital Land Register — Chronological Document History</h3>
            <span className="text-xs text-zinc-500 font-mono">Survey No. 142/3A (Land ID: KA-LND-000124)</span>
          </div>

          <div className="space-y-3">
            {[
              { year: '2025', title: 'Mutation & Title Transfer Deed', type: 'Sale Deed', author: 'Sub-Registrar Bengaluru North', hash: 'e3b0c442...855', status: 'Verified' },
              { year: '2023', title: 'RTC Record of Rights (Pahani)', type: 'RTC Document', author: 'Village Accountant', hash: '8f92c114...192', status: 'Verified' },
              { year: '2021', title: 'Cadastral Survey Measurement Sketch', type: 'Survey Map', author: 'Director of Survey & Settlement', hash: '4192b881...712', status: 'Verified' },
              { year: '2019', title: 'Land Conversion & Land Use Certificate', type: 'Conversion Order', author: 'Deputy Commissioner', hash: '71928374...992', status: 'Verified' },
            ].map((doc, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 flex items-center justify-center font-mono font-bold text-xs shrink-0">
                    {doc.year}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-zinc-900 dark:text-white">{doc.title}</h4>
                    <p className="text-xs text-zinc-500">{doc.author} • Type: {doc.type}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[10px] bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded text-zinc-700 dark:text-zinc-300">
                    Hash: {doc.hash}
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                    ✓ {doc.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'tamper' && (
        <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm p-6 space-y-6">
          <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-4">
            <div>
              <h3 className="font-bold text-base text-zinc-900 dark:text-white">Document & Record Tamper-Evident Verification</h3>
              <p className="text-xs text-zinc-500">Test cryptographic SHA-256 seal integrity when a document is modified or replaced.</p>
            </div>
            <button
              onClick={() => setIsTamperedDemo(!isTamperedDemo)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                isTamperedDemo ? 'bg-red-600 text-white' : 'bg-emerald-600 text-white'
              }`}
            >
              {isTamperedDemo ? 'Reset / Untamper Document' : 'Simulate Unauthorized Document Modification'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-800 space-y-3">
              <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Original Cryptographic Seal</span>
              <p className="font-mono text-xs text-zinc-800 dark:text-zinc-200 break-all bg-white dark:bg-zinc-900 p-3 rounded-xl border border-zinc-200 dark:border-zinc-700">
                {simulatedDoc.originalHash}
              </p>
              <span className="text-[10px] text-emerald-600 block">Stored immutably on Karnataka Land PoA ledger on 14 Aug 2025.</span>
            </div>

            <div className={`p-5 rounded-2xl border space-y-3 ${
              isTamperedDemo ? 'bg-red-50 dark:bg-red-950/30 border-red-300' : 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-300'
            }`}>
              <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">Current Computed File Hash</span>
              <p className="font-mono text-xs text-zinc-800 dark:text-zinc-200 break-all bg-white dark:bg-zinc-900 p-3 rounded-xl border border-zinc-200 dark:border-zinc-700">
                {isTamperedDemo ? simulatedDoc.currentHash : simulatedDoc.originalHash}
              </p>
              <div className="pt-2">
                {isTamperedDemo ? (
                  <div className="flex items-center gap-2 text-red-700 dark:text-red-300 font-bold text-xs bg-red-100 dark:bg-red-900/50 p-2.5 rounded-xl">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>⚠ INTEGRITY FAILURE: Document bytes have been modified! Hash mismatch detected.</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300 font-bold text-xs bg-emerald-100 dark:bg-emerald-900/50 p-2.5 rounded-xl">
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>✓ INTEGRITY VERIFIED: Current file hash matches original immutable ledger seal.</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
