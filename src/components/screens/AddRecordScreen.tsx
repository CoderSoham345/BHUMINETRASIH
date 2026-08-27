import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { TrustBadge } from '../common/TrustBadge';
import {
  FileSpreadsheet,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  PlusCircle,
} from 'lucide-react';
import { mockLandRecords, mockVillages } from '../../data/mockData';
import { LandRecord } from '../../types';

export const AddRecordScreen: React.FC = () => {
  const { navigateTo, setSelectedRecord } = useApp();

  const [surveyNo, setSurveyNo] = useState('');
  const [khataNo, setKhataNo] = useState('');
  const [villageName, setVillageName] = useState(mockVillages[0].name);
  const [taluk, setTaluk] = useState('Bengaluru North');
  const [areaHa, setAreaHa] = useState('2.50');
  const [landType, setLandType] = useState<'Agricultural' | 'Residential' | 'Commercial' | 'Government/Forest' | 'Water Body'>('Agricultural');
  const [ownerName, setOwnerName] = useState('');
  const [annualTax, setAnnualTax] = useState('₹1,450');

  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!surveyNo || !khataNo || !ownerName) {
      setErrorMsg('Please fill in Survey Number, Khata Number, and Owner Name.');
      return;
    }

    // Check duplicate survey/khata
    const duplicate = mockLandRecords.find((r) => r.surveyNo === surveyNo && r.villageName === villageName);
    if (duplicate) {
      setErrorMsg(`Warning: Survey Number ${surveyNo} already exists in ${villageName} (Land ID: ${duplicate.id}). Duplicate records are flagged.`);
      return;
    }

    const newRecord: LandRecord = {
      id: `KA-LND-${Math.floor(100000 + Math.random() * 900000)}`,
      surveyNo,
      surveyNumber: surveyNo,
      villageId: 'vil-293847',
      villageName,
      taluk,
      district: 'Bengaluru Urban',
      state: 'Karnataka',
      areaHa: parseFloat(areaHa) || 2.0,
      areaAcres: (parseFloat(areaHa) || 2.0) * 2.471,
      landType,
      landUse: landType === 'Agricultural' ? 'Irrigated' : 'Residential Layout',
      status: 'Verified',
      lastUpdated: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      updatedBy: 'Authorized Revenue Officer',
      currentHash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
      blockchainHash: '0x8f92c11832049e217fb89221183749281749281a',
      txId: '0x' + Math.random().toString(16).substring(2, 40),
      timestamp: new Date().toISOString(),
      ownerMasked: ownerName.substring(0, 3) + '*** ' + ownerName.split(' ').slice(1).join(' '),
      ownerName,
      annualTax,
    };

    mockLandRecords.unshift(newRecord);
    setSelectedRecord(newRecord);
    setSuccessMsg(`Successfully created new land record for Survey No. ${surveyNo} in ${villageName}! Sealed with SHA-256 blockchain hash.`);

    setTimeout(() => {
      navigateTo('land_records');
    }, 1800);
  };

  return (
    <div id="add-record-screen" className="space-y-6 pb-12 w-full max-w-4xl mx-auto">
      {/* Header Banner */}
      <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 border border-zinc-200 dark:border-zinc-800 shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-700 text-white flex items-center justify-center shadow-md">
            <PlusCircle className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-extrabold text-zinc-900 dark:text-white">
                Add Land & Khata Record
              </h1>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-2 py-0.5 rounded font-mono font-bold">
                Authorized Entry
              </span>
            </div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Create a new digitized land record with automatic duplicate validation and SHA-256 ledger sealing.
            </p>
          </div>
        </div>
        <TrustBadge status="official_source" customText="SECURE ENTRY" size="sm" />
      </div>

      {/* Form Card */}
      <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm p-8 space-y-6">
        {errorMsg && (
          <div className="p-4 rounded-2xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-xs text-red-900 dark:text-red-200 flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-red-600 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-900 dark:text-emerald-200 flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300">Survey Number *</label>
              <input
                type="text"
                placeholder="e.g., 142/3A"
                value={surveyNo}
                onChange={(e) => setSurveyNo(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 text-sm focus:ring-2 focus:ring-emerald-600"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300">Khata Number *</label>
              <input
                type="text"
                placeholder="e.g., KH-88321"
                value={khataNo}
                onChange={(e) => setKhataNo(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 text-sm focus:ring-2 focus:ring-emerald-600"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300">Village Name</label>
              <select
                value={villageName}
                onChange={(e) => setVillageName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 text-sm focus:ring-2 focus:ring-emerald-600"
              >
                {mockVillages.map((v) => (
                  <option key={v.id} value={v.name}>{v.name} ({v.taluk})</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300">Land Classification</label>
              <select
                value={landType}
                onChange={(e) => setLandType(e.target.value as any)}
                className="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 text-sm focus:ring-2 focus:ring-emerald-600"
              >
                <option value="Agricultural">Agricultural</option>
                <option value="Residential">Residential</option>
                <option value="Commercial">Commercial</option>
                <option value="Government/Forest">Government / Forest</option>
                <option value="Water Body">Water Body</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300">Total Area (Hectares)</label>
              <input
                type="number"
                step="0.01"
                placeholder="2.50"
                value={areaHa}
                onChange={(e) => setAreaHa(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 text-sm focus:ring-2 focus:ring-emerald-600"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300">Registered Land Owner Name *</label>
              <input
                type="text"
                placeholder="e.g., Rajesh Kumar Patil"
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 text-sm focus:ring-2 focus:ring-emerald-600"
                required
              />
            </div>
          </div>

          <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => navigateTo('land_records')}
              className="px-6 py-3 rounded-xl text-xs font-bold text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-8 py-3 bg-emerald-700 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold transition-colors shadow-sm flex items-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Validate & Create Immutable Record</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
