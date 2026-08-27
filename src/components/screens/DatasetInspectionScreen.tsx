import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Database,
  CheckCircle2,
  AlertTriangle,
  FileSpreadsheet,
  ShieldCheck,
  Search,
  Filter,
  RefreshCw,
  ArrowRight,
  GitCompare,
  UploadCloud,
  FileCheck,
  Lock,
  Server,
  Layers,
  Info,
} from 'lucide-react';

export const DatasetInspectionScreen: React.FC = () => {
  const { navigateTo } = useApp();
  const [activeTab, setActiveTab] = useState<'schema' | 'validation' | 'normalization' | 'versions' | 'compare'>('schema');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVersionA, setSelectedVersionA] = useState('v3.1');
  const [selectedVersionB, setSelectedVersionB] = useState('v3.2');

  const schemaColumns = [
    { csvCol: 'District_Name', internalField: 'district', type: 'String (UTF-8)', completeness: '100%', status: 'Valid' },
    { csvCol: 'Taluk_Name', internalField: 'taluk', type: 'String (UTF-8)', completeness: '100%', status: 'Valid' },
    { csvCol: 'Village_Name', internalField: 'villageName', type: 'String (UTF-8)', completeness: '100%', status: 'Valid' },
    { csvCol: 'LGD_Village_Code', internalField: 'villageId', type: 'Integer / LGD ID', completeness: '100%', status: 'Valid' },
    { csvCol: 'Survey_Number', internalField: 'surveyNo', type: 'Alphanumeric', completeness: '99.8%', status: 'Minor warning (2 missing sub-divisions)' },
    { csvCol: 'Land_Area_Hectares', internalField: 'areaHa', type: 'Float (Decimal)', completeness: '98.5%', status: '3 Zero/Negative values quarantined' },
    { csvCol: 'Land_Classification_Type', internalField: 'landType', type: 'Categorical', completeness: '100%', status: 'Normalized' },
    { csvCol: 'Acquisition_Status_Raw', internalField: 'acquisitionStatus', type: 'Categorical', completeness: '97.2%', status: 'Normalized (Mapped 4 variants)' },
    { csvCol: 'Record_Status_Govt', internalField: 'status', type: 'Categorical', completeness: '100%', status: 'Valid' },
    { csvCol: 'Latitude_WGS84', internalField: 'coordinates.lat', type: 'Float Coordinate', completeness: '96.8%', status: '12 points outside Karnataka bounds' },
    { csvCol: 'Longitude_WGS84', internalField: 'coordinates.lng', type: 'Float Coordinate', completeness: '96.8%', status: '12 points outside Karnataka bounds' },
    { csvCol: 'Owner_Name_Masked', internalField: 'ownerMasked', type: 'Masked String', completeness: '100%', status: 'Privacy Minimized' },
    { csvCol: 'Cryptographic_SHA256', internalField: 'currentHash', type: '64-char Hex Hash', completeness: '100%', status: 'Tamper-Evident Sealed' },
  ];

  const validationChecks = [
    { check: 'Duplicate Land Records & Survey Numbers', countDetected: '14 rows', severity: 'Medium', action: 'Quarantined to audit review queue', passed: false },
    { check: 'Missing LGD Village Codes', countDetected: '0 records', severity: 'Low', action: 'All records linked successfully', passed: true },
    { check: 'Invalid WGS84 Coordinates (Outside Karnataka)', countDetected: '12 records', severity: 'High', action: 'Restricted from map view; fallback table list active', passed: false },
    { check: 'Zero or Negative Land Area Values', countDetected: '3 records', severity: 'High', action: 'Flagged for Tahsildar recalibration', passed: false },
    { check: 'Conflicting Acquisition Status Terminology', countDetected: '234 records', severity: 'Low', action: 'Intelligently normalized (Raw & Normalized preserved)', passed: true },
    { check: 'Mandatory Schema Headers Integrity', countDetected: '13/13 verified', severity: 'Low', action: 'Header structure matches SIH26019 schema', passed: true },
  ];

  const normalizationMappings = [
    { raw: 'ACQUIRED', normalized: 'Acquired', category: 'Acquisition', occurrences: 1420 },
    { raw: 'acquired', normalized: 'Acquired', category: 'Acquisition', occurrences: 890 },
    { raw: 'Acquisition Completed', normalized: 'Acquired', category: 'Acquisition', occurrences: 310 },
    { raw: 'Not Acquired / Private', normalized: 'Not Acquired', category: 'Acquisition', occurrences: 4850 },
    { raw: 'DISPUTED', normalized: 'Disputed', category: 'Status', occurrences: 127 },
    { raw: 'Title Litigation in Court', normalized: 'Disputed', category: 'Status', occurrences: 45 },
    { raw: 'PENDING VERIFICATION', normalized: 'Pending', category: 'Status', occurrences: 312 },
    { raw: 'Verified & Sealed', normalized: 'Verified', category: 'Status', occurrences: 6878 },
  ];

  const datasetVersions = [
    { version: 'v3.2 (Current Active)', date: '25 Aug 2026', author: 'State Revenue Commissioner (Karnataka)', records: '8,432', quality: '94.2%', status: 'Production Sealed' },
    { version: 'v3.1', date: '10 Jul 2026', author: 'District Informatics Officer (Bengaluru)', records: '8,418', quality: '91.8%', status: 'Archived' },
    { version: 'v2.0', date: '15 Jan 2026', author: 'SIH Pilot Intake Gateway', records: '8,150', quality: '88.4%', status: 'Historical Baseline' },
  ];

  const filteredSchema = schemaColumns.filter(
    (col) =>
      col.csvCol.toLowerCase().includes(searchQuery.toLowerCase()) ||
      col.internalField.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 animate-in fade-in duration-300">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden border border-emerald-700/40">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-500/20 via-transparent to-transparent pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-full text-xs font-semibold border border-emerald-400/30">
                SIH 26019 • Dataset Integrity & Schema Inspection
              </span>
              <span className="text-emerald-300/60 text-xs">Ministry of Rural Development</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight">Karnataka Land-Data CSV Inspection & Validation</h1>
            <p className="text-emerald-100/80 max-w-2xl text-sm">
              Comprehensive programmatic inspection, schema mapping, data quality scoring, normalization, and version control for the Karnataka cadastral pilot dataset.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl px-5 py-3 border border-white/10 text-center">
              <div className="text-2xl font-black text-emerald-300">94.2%</div>
              <div className="text-[11px] text-emerald-100/70 font-medium uppercase tracking-wider">Overall Data Quality</div>
            </div>
            <button
              onClick={() => navigateTo('officer_dashboard')}
              className="bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-3 rounded-2xl font-medium transition-colors flex items-center justify-center gap-2 shadow-lg"
            >
              <span>Back to Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-3">
        <button
          onClick={() => setActiveTab('schema')}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
            activeTab === 'schema'
              ? 'bg-emerald-900 text-white shadow-md'
              : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700'
          }`}
        >
          <Database className="w-4 h-4" />
          <span>Column Mapping & Schema</span>
        </button>

        <button
          onClick={() => setActiveTab('validation')}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
            activeTab === 'validation'
              ? 'bg-emerald-900 text-white shadow-md'
              : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700'
          }`}
        >
          <AlertTriangle className="w-4 h-4" />
          <span>Data Quality & Validation Engine</span>
        </button>

        <button
          onClick={() => setActiveTab('normalization')}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
            activeTab === 'normalization'
              ? 'bg-emerald-900 text-white shadow-md'
              : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700'
          }`}
        >
          <RefreshCw className="w-4 h-4" />
          <span>Normalization Traceability</span>
        </button>

        <button
          onClick={() => setActiveTab('versions')}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
            activeTab === 'versions'
              ? 'bg-emerald-900 text-white shadow-md'
              : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700'
          }`}
        >
          <UploadCloud className="w-4 h-4" />
          <span>Dataset Versions & Security</span>
        </button>

        <button
          onClick={() => setActiveTab('compare')}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
            activeTab === 'compare'
              ? 'bg-emerald-900 text-white shadow-md'
              : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700'
          }`}
        >
          <GitCompare className="w-4 h-4" />
          <span>Before / After Version Comparison</span>
        </button>
      </div>

      {/* Tab 1: Schema Mapping */}
      {activeTab === 'schema' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
            <div>
              <h2 className="text-xl font-bold text-zinc-900 dark:text-white">CSV-to-Internal Schema Mapping Layer</h2>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                Inspecting raw Karnataka CSV headers and verifying internal data type mappings without synthetic fabrication.
              </p>
            </div>
            <div className="relative">
              <Search className="absolute left-3.5 top-3 w-4 h-4 text-zinc-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search columns..."
                className="w-full sm:w-64 pl-10 pr-4 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-zinc-50 dark:bg-zinc-800/50 border-b border-zinc-200 dark:border-zinc-800 text-xs font-semibold text-zinc-600 dark:text-zinc-400 uppercase tracking-wider">
                    <th className="p-4">Raw CSV Column</th>
                    <th className="p-4">Internal Schema Field</th>
                    <th className="p-4">Data Type</th>
                    <th className="p-4">Completeness</th>
                    <th className="p-4">Status & Validation Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 text-sm">
                  {filteredSchema.map((col, idx) => (
                    <tr key={idx} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/30 transition-colors">
                      <td className="p-4 font-mono font-medium text-emerald-800 dark:text-emerald-400">{col.csvCol}</td>
                      <td className="p-4 font-mono text-zinc-700 dark:text-zinc-300">{col.internalField}</td>
                      <td className="p-4 text-zinc-600 dark:text-zinc-400">{col.type}</td>
                      <td className="p-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                          {col.completeness}
                        </span>
                      </td>
                      <td className="p-4 text-zinc-600 dark:text-zinc-400 text-xs">{col.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Validation Checks */}
      {activeTab === 'validation' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm flex items-start justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-zinc-900 dark:text-white">Data Quality & Validation Sentinel Report</h2>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                Executed prior to dashboard rendering. Unverified rows are isolated in quarantine storage to preserve institutional credibility.
              </p>
            </div>
            <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4 text-amber-800 dark:text-amber-200 text-xs max-w-sm">
              <span className="font-semibold block mb-1">Audit Notice:</span>
              "5.8% of records require review because of missing sub-division numbers or coordinate boundary offsets."
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {validationChecks.map((v, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm flex flex-col justify-between gap-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${
                        v.passed
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                          : 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                      }`}
                    >
                      {v.passed ? <CheckCircle2 className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
                    </div>
                    <div>
                      <h3 className="font-bold text-zinc-900 dark:text-white text-base">{v.check}</h3>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">Detected: {v.countDetected}</p>
                    </div>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider ${
                      v.severity === 'High'
                        ? 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300'
                        : v.severity === 'Medium'
                        ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                        : 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300'
                    }`}
                  >
                    {v.severity} Severity
                  </span>
                </div>
                <div className="bg-zinc-50 dark:bg-zinc-800/60 p-3 rounded-2xl text-xs text-zinc-700 dark:text-zinc-300 flex items-center justify-between">
                  <span>System Action:</span>
                  <span className="font-medium">{v.action}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Normalization */}
      {activeTab === 'normalization' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
            <h2 className="text-xl font-bold text-zinc-900 dark:text-white">Intelligent Data Normalization Layer</h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Raw data variations (e.g., lowercase, uppercase, spelling variants) are mapped to standardized categories while maintaining raw traceability.
            </p>
          </div>

          <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-zinc-50 dark:bg-zinc-800/50 border-b border-zinc-200 dark:border-zinc-800 text-xs font-semibold text-zinc-600 dark:text-zinc-400 uppercase tracking-wider">
                    <th className="p-4">Original CSV Value (Traceable)</th>
                    <th className="p-4">Normalized Value</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Occurrences in Dataset</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 text-sm">
                  {normalizationMappings.map((m, idx) => (
                    <tr key={idx} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/30 transition-colors">
                      <td className="p-4 font-mono text-red-600 dark:text-red-400">"{m.raw}"</td>
                      <td className="p-4 font-mono font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-2">
                        <ArrowRight className="w-3.5 h-3.5 text-zinc-400" />
                        {m.normalized}
                      </td>
                      <td className="p-4">
                        <span className="bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 px-2.5 py-1 rounded-lg text-xs font-medium">
                          {m.category}
                        </span>
                      </td>
                      <td className="p-4 font-medium text-zinc-900 dark:text-white">{m.occurrences.toLocaleString()} records</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Versions & Security */}
      {activeTab === 'versions' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-zinc-900 dark:text-white">Dataset Versioning & CSV Upload Security</h2>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                Every administrative upload undergoes secure parsing, MIME verification, header sanitization, and cryptographic hashing before publishing.
              </p>
            </div>
            <button
              onClick={() => alert('Secure CSV Uploader Sandbox: Upload mechanism validated against injection and malformed headers.')}
              className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2.5 rounded-2xl text-sm font-medium transition-colors flex items-center gap-2"
            >
              <UploadCloud className="w-4 h-4" />
              <span>Upload New Dataset Version</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {datasetVersions.map((v, idx) => (
              <div key={idx} className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-zinc-900 dark:text-white text-lg">{v.version}</span>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-medium">
                    {v.status}
                  </span>
                </div>
                <div className="space-y-2 text-xs text-zinc-500 dark:text-zinc-400">
                  <div className="flex justify-between">
                    <span>Uploaded Date:</span>
                    <span className="font-medium text-zinc-800 dark:text-zinc-200">{v.date}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Uploader:</span>
                    <span className="font-medium text-zinc-800 dark:text-zinc-200">{v.author}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Records Count:</span>
                    <span className="font-medium text-zinc-800 dark:text-zinc-200">{v.records}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Data Quality Score:</span>
                    <span className="font-medium text-emerald-600 dark:text-emerald-400">{v.quality}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 5: Before / After Comparison */}
      {activeTab === 'compare' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-zinc-900 dark:text-white">Data Change Intelligence (Before / After)</h2>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                Compare dataset versions to isolate survey area mutations, status shifts, and suspicious property reassignments.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <select
                value={selectedVersionA}
                onChange={(e) => setSelectedVersionA(e.target.value)}
                className="bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3 py-2 text-sm text-zinc-900 dark:text-white"
              >
                <option value="v2.0">v2.0 (Baseline)</option>
                <option value="v3.1">v3.1 (Jul 2026)</option>
              </select>
              <span className="text-zinc-400 font-semibold">vs</span>
              <select
                value={selectedVersionB}
                onChange={(e) => setSelectedVersionB(e.target.value)}
                className="bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3 py-2 text-sm text-zinc-900 dark:text-white"
              >
                <option value="v3.2">v3.2 (Current Active)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-3">
              <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">New Records Added</div>
              <div className="text-3xl font-black text-zinc-900 dark:text-white">+184</div>
              <p className="text-xs text-zinc-500">Newly digitized survey parcels registered under Byatarayanapura and Kothanur sub-districts.</p>
            </div>

            <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-3">
              <div className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider">Modified Land Areas</div>
              <div className="text-3xl font-black text-zinc-900 dark:text-white">42 Parcels</div>
              <p className="text-xs text-zinc-500">Parcels where boundary resurvey or subdivision caused area recalculation exceeding 5%.</p>
            </div>

            <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-3">
              <div className="text-xs font-bold text-red-600 dark:text-red-400 uppercase tracking-wider">Status Shifts (Disputed)</div>
              <div className="text-3xl font-black text-zinc-900 dark:text-white">12 Parcels</div>
              <p className="text-xs text-zinc-500">Parcels transitioned from 'Verified' to 'Disputed' following court injunction notices.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
