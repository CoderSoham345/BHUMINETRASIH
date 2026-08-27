import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { TrustBadge } from '../common/TrustBadge';
import {
  Sliders,
  Compass,
  Maximize2,
  MapPin,
  FileText,
  CheckCircle2,
  AlertTriangle,
  Search,
  ZoomIn,
  ZoomOut,
  Ruler,
  Layers,
  ArrowRight,
} from 'lucide-react';
import { mockLandRecords } from '../../data/mockData';

export const SurveyDimensionScreen: React.FC = () => {
  const { selectedRecord, setSelectedRecord, navigateTo } = useApp();
  const [activeRecord, setActiveRecord] = useState(selectedRecord || mockLandRecords[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [measurementMode, setMeasurementMode] = useState<'polygon' | 'perimeter' | 'coordinates'>('polygon');

  const filteredRecords = mockLandRecords.filter(
    (r) =>
      r.surveyNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.villageName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div id="survey-dimension-screen" className="space-y-6 pb-12 w-full max-w-7xl mx-auto">
      {/* Header Banner */}
      <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 border border-zinc-200 dark:border-zinc-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-700 text-white flex items-center justify-center shadow-md">
            <Ruler className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-extrabold text-zinc-900 dark:text-white">
                Survey & Parcel Dimension Module
              </h1>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-2 py-0.5 rounded font-mono font-bold">
                Cadastral Metrology
              </span>
            </div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Precise spatial bounds, area calculation, vertex coordinates, and boundary geometry verification.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-zinc-400" />
            <input
              type="text"
              placeholder="Search Survey No. or ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2 text-xs rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 focus:ring-2 focus:ring-emerald-600 w-60"
            />
          </div>
          <TrustBadge status="official_source" customText="OFFICIAL SURVEY" size="sm" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Parcel Selector List */}
        <div className="lg:col-span-4 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm p-5 space-y-4 flex flex-col max-h-[700px] overflow-hidden">
          <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3">
            <h3 className="font-bold text-xs text-zinc-800 dark:text-zinc-200 uppercase tracking-wider flex items-center gap-2">
              <FileText className="w-4 h-4 text-emerald-700" />
              Select Land Parcel ({filteredRecords.length})
            </h3>
          </div>

          <div className="overflow-y-auto space-y-2.5 pr-1 flex-1">
            {filteredRecords.map((rec) => {
              const isSelected = activeRecord.id === rec.id;
              return (
                <div
                  key={rec.id}
                  onClick={() => {
                    setActiveRecord(rec);
                    setSelectedRecord(rec);
                  }}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                    isSelected
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 shadow-xs'
                      : 'bg-zinc-50 dark:bg-zinc-800/50 border-zinc-200 dark:border-zinc-800 hover:border-zinc-300'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-sm text-zinc-900 dark:text-white">{rec.surveyNo}</span>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-zinc-200 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-300">
                        {rec.id}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-500">{rec.villageName}, {rec.taluk}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 block">{rec.areaHa} Ha</span>
                    <span className="text-[10px] text-zinc-400">{rec.landType}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Detailed Survey & Dimension View */}
        <div className="lg:col-span-8 space-y-6">
          {/* Main Inspection Canvas */}
          <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-800 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-extrabold text-zinc-900 dark:text-white">
                    Survey No. {activeRecord.surveyNo} • {activeRecord.villageName}
                  </h2>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                    activeRecord.status === 'Verified' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {activeRecord.status}
                  </span>
                </div>
                <p className="text-xs text-zinc-500">Land ID: {activeRecord.id} | Khata No: KH-88321</p>
              </div>

              <div className="flex bg-zinc-100 dark:bg-zinc-800 p-1 rounded-xl">
                <button
                  onClick={() => setMeasurementMode('polygon')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    measurementMode === 'polygon' ? 'bg-emerald-700 text-white shadow-xs' : 'text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  Polygon Bounds
                </button>
                <button
                  onClick={() => setMeasurementMode('perimeter')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    measurementMode === 'perimeter' ? 'bg-emerald-700 text-white shadow-xs' : 'text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  Perimeter & Area
                </button>
                <button
                  onClick={() => setMeasurementMode('coordinates')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    measurementMode === 'coordinates' ? 'bg-emerald-700 text-white shadow-xs' : 'text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  GPS Vertices
                </button>
              </div>
            </div>

            {/* Simulated Interactive Cadastral Metrology Box */}
            <div className="relative bg-zinc-950 rounded-2xl overflow-hidden p-6 text-white min-h-[320px] flex flex-col justify-between shadow-inner">
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:16px_16px]" />
              
              <div className="relative z-10 flex items-center justify-between">
                <div className="flex items-center gap-2 bg-zinc-900/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-zinc-800 text-xs">
                  <Compass className="w-4 h-4 text-emerald-400 animate-spin" />
                  <span>Cadastral Coordinate Reference: WGS 84 / UTM Zone 43N</span>
                </div>
                <div className="flex items-center gap-1.5 bg-emerald-950/80 text-emerald-300 border border-emerald-800 px-3 py-1.5 rounded-xl text-xs font-mono">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Area Verified: {activeRecord.areaHa} Hectares ({activeRecord.areaAcres} Acres)</span>
                </div>
              </div>

              {/* Graphical Cadastral Polygon Simulation */}
              <div className="relative z-10 my-8 flex items-center justify-center">
                <div className="w-64 h-40 border-2 border-dashed border-emerald-500/70 bg-emerald-950/30 rounded-xl relative flex items-center justify-center shadow-lg transform rotate-2">
                  <div className="absolute top-2 left-2 text-[10px] font-mono text-emerald-400">Vertex A [13.0645, 77.5952]</div>
                  <div className="absolute bottom-2 right-2 text-[10px] font-mono text-emerald-400">Vertex C [13.0612, 77.5989]</div>
                  <div className="text-center space-y-1">
                    <span className="font-mono font-bold text-sm text-emerald-300 block">Survey #{activeRecord.surveyNo}</span>
                    <span className="text-xs text-zinc-300">{activeRecord.villageName} Cadastral Unit</span>
                    <span className="text-[10px] bg-emerald-800 text-white px-2 py-0.5 rounded-full font-mono">Perimeter: ~842m</span>
                  </div>
                </div>
              </div>

              <div className="relative z-10 flex items-center justify-between text-xs text-zinc-400 border-t border-zinc-800 pt-3">
                <span>Source: Karnataka Bhoomi Survey & Settlement Directorate</span>
                <span className="text-emerald-400 font-mono">Hash: {activeRecord.currentHash.substring(0, 16)}...</span>
              </div>
            </div>

            {/* Grid of Dimension Attributes */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-800 space-y-1">
                <span className="text-xs text-zinc-500 block">Total Area (Hectares)</span>
                <span className="text-lg font-extrabold text-zinc-900 dark:text-white font-mono">{activeRecord.areaHa} Ha</span>
                <span className="text-[10px] text-emerald-600 block">Exact match with RTC Record</span>
              </div>
              <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-800 space-y-1">
                <span className="text-xs text-zinc-500 block">Land Classification</span>
                <span className="text-lg font-extrabold text-zinc-900 dark:text-white">{activeRecord.landType}</span>
                <span className="text-[10px] text-zinc-400 block">{activeRecord.landUse}</span>
              </div>
              <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-800 space-y-1">
                <span className="text-xs text-zinc-500 block">Annual Land Tax</span>
                <span className="text-lg font-extrabold text-zinc-900 dark:text-white font-mono">{activeRecord.annualTax}</span>
                <span className="text-[10px] text-emerald-600 block">Paid & Up to Date</span>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => {
                  setSelectedRecord(activeRecord);
                  navigateTo('record_details');
                }}
                className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold transition-colors flex items-center gap-2 shadow-xs"
              >
                <span>View Full Record & Documents</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
