import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { TrustBadge } from '../common/TrustBadge';
import {
  Layers,
  Search,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Crosshair,
  MapPin,
  Compass,
  Filter,
  Info,
  ShieldAlert,
  ShieldCheck,
  Eye,
  FileText,
  Sliders,
  CheckCircle2,
  Navigation,
  Globe,
  Share2,
} from 'lucide-react';
import { mockVillages, mockLandRecords } from '../../data/mockData';

export const GisMapScreen: React.FC = () => {
  const { selectedVillage, setSelectedRecord, navigateTo, t } = useApp();

  const village = selectedVillage || mockVillages[0];

  const [activeLayers, setActiveLayers] = useState<{ [key: string]: boolean }>({
    boundaries: true,
    landUse: true,
    agriculture: true,
    waterBodies: true,
    infrastructure: true,
    govtAssets: true,
    satellite: false,
    riskZones: true,
  });

  const [selectedParcel, setSelectedParcel] = useState<string | null>('127/3');
  const [zoomLevel, setZoomLevel] = useState<number>(15);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const toggleLayer = (layerKey: string) => {
    setActiveLayers((prev) => ({ ...prev, [layerKey]: !prev[layerKey] }));
  };

  const layersList = [
    { key: 'boundaries', label: 'Village Boundaries (LGD)', color: '#166534' },
    { key: 'landUse', label: 'Land-Use Classification', color: '#d97706' },
    { key: 'agriculture', label: 'Agriculture Parcels', color: '#15803d' },
    { key: 'waterBodies', label: 'Water Bodies & Buffer', color: '#0284c7' },
    { key: 'infrastructure', label: 'Roads & NH Corridors', color: '#64748b' },
    { key: 'govtAssets', label: 'Government Properties', color: '#6366f1' },
    { key: 'satellite', label: 'Satellite Imagery (ISRO Bhuvan)', color: '#0f766e' },
    { key: 'riskZones', label: 'Risk / Dispute Zones', color: '#dc2626' },
  ];

  return (
    <div id="gis-map-desktop" className="space-y-4 w-full pb-10 flex flex-col flex-1">
      {/* Top GIS Command Bar */}
      <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-700 text-white flex items-center justify-center shadow-xs">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-extrabold text-zinc-900 dark:text-white">
                Cadastral GIS Intelligence Command
              </h1>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-2 py-0.5 rounded font-mono font-bold">
                Bhuvan & GeoJSON
              </span>
            </div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {village.name} (LGD: {village.lgdCode}) • {village.taluk}, {village.district}
            </p>
          </div>
        </div>

        {/* Search & Tool Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-zinc-400" />
            <input
              type="text"
              placeholder="Search Survey No. (e.g. 127/3)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-3 py-1.5 text-xs rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-600 w-56"
            />
          </div>

          <button
            onClick={() => setZoomLevel((z) => Math.min(z + 1, 18))}
            className="p-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 hover:bg-zinc-100 text-zinc-700 dark:text-zinc-200"
            title="Zoom In"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={() => setZoomLevel((z) => Math.max(z - 1, 10))}
            className="p-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 hover:bg-zinc-100 text-zinc-700 dark:text-zinc-200"
            title="Zoom Out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>

          <TrustBadge status="official_source" customText="BHUVAN CADASTRE COMPLIANT" size="sm" />
        </div>
      </div>

      {/* Main Map Stage: Layer Sidebar (25%) + Interactive GIS Map Canvas (50%) + Parcel Detail Panel (25%) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1 items-stretch min-h-[560px]">
        {/* Left Column: Layer Controls (lg:col-span-3) */}
        <div className="lg:col-span-3 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm p-4 space-y-4 flex flex-col">
          <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-2.5">
            <h3 className="font-extrabold text-xs text-zinc-800 dark:text-zinc-200 uppercase tracking-wider flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-emerald-700" />
              GIS Layer Stack
            </h3>
            <span className="text-[10px] text-zinc-400 font-mono">WGS84</span>
          </div>

          <div className="space-y-2 flex-1 overflow-y-auto">
            {layersList.map((layer) => (
              <label
                key={layer.key}
                className={`flex items-center justify-between p-2.5 rounded-xl border text-xs cursor-pointer transition-colors ${
                  activeLayers[layer.key]
                    ? 'bg-emerald-50/60 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800/60 text-emerald-950 dark:text-emerald-200 font-semibold'
                    : 'bg-zinc-50 dark:bg-zinc-800/40 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span
                    className="w-3 h-3 rounded-full shrink-0"
                    style={{ backgroundColor: layer.color }}
                  />
                  <span>{layer.label}</span>
                </div>
                <input
                  type="checkbox"
                  checked={activeLayers[layer.key]}
                  onChange={() => toggleLayer(layer.key)}
                  className="rounded text-emerald-600 focus:ring-emerald-500 w-4 h-4"
                />
              </label>
            ))}
          </div>

          {/* Quick Base Layer Switcher */}
          <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 space-y-2">
            <span className="text-[10px] font-bold uppercase text-zinc-400 tracking-wider block">
              Base Map Mode
            </span>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                onClick={() => setActiveLayers((p) => ({ ...p, satellite: false }))}
                className={`py-1.5 rounded-xl font-semibold border ${
                  !activeLayers.satellite
                    ? 'bg-emerald-700 text-white border-emerald-800'
                    : 'bg-zinc-100 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300'
                }`}
              >
                Vector Cadastre
              </button>
              <button
                onClick={() => setActiveLayers((p) => ({ ...p, satellite: true }))}
                className={`py-1.5 rounded-xl font-semibold border ${
                  activeLayers.satellite
                    ? 'bg-emerald-700 text-white border-emerald-800'
                    : 'bg-zinc-100 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300'
                }`}
              >
                Satellite Hybrid
              </button>
            </div>
          </div>
        </div>

        {/* Center Column: Interactive Map (lg:col-span-6) */}
        <div className="lg:col-span-6 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden flex flex-col relative min-h-[460px]">
          {/* Top Status Bar on Map */}
          <div className="absolute top-3 left-3 z-10 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 text-xs font-mono flex items-center gap-2 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Scale 1:{zoomLevel * 1000}</span>
            <span>•</span>
            <span className="text-emerald-700 dark:text-emerald-300 font-bold">Centroid: 13.0624° N, 77.5912° E</span>
          </div>

          {/* Map SVG Stage */}
          <div className="flex-1 w-full bg-[#EBF2ED] dark:bg-zinc-950 flex items-center justify-center relative select-none">
            <svg
              className="w-full h-full"
              viewBox="0 0 700 500"
              preserveAspectRatio="xMidYMid slice"
            >
              <defs>
                <pattern id="gis-grid" width="35" height="35" patternUnits="userSpaceOnUse">
                  <path d="M 35 0 L 0 0 0 35" fill="none" stroke="currentColor" className="text-emerald-950/5 dark:text-emerald-50/5" strokeWidth="1" />
                </pattern>
              </defs>

              <rect width="100%" height="100%" fill="url(#gis-grid)" />

              {/* Village Outer Cadastral Boundary */}
              {activeLayers.boundaries && (
                <polygon
                  points="90,50 450,30 640,100 670,390 460,460 180,430 60,250"
                  fill="#166534"
                  fillOpacity="0.05"
                  stroke="#166534"
                  strokeWidth="3"
                  strokeDasharray="8,4"
                />
              )}

              {/* Water Body */}
              {activeLayers.waterBodies && (
                <g>
                  <path
                    d="M 450,150 C 520,130 600,160 580,240 C 560,290 480,270 440,220 Z"
                    fill="#0284c7"
                    fillOpacity="0.35"
                    stroke="#0284c7"
                    strokeWidth="2"
                  />
                  <text x="470" y="210" fill="#0369a1" fontSize="11" fontWeight="bold">
                    Jakkur Lake Buffer
                  </text>
                </g>
              )}

              {/* Agriculture Zone */}
              {activeLayers.agriculture && (
                <g>
                  <polygon
                    points="110,80 290,70 310,230 130,220"
                    fill="#15803d"
                    fillOpacity="0.25"
                    stroke="#166534"
                    strokeWidth="1.5"
                  />
                  <text x="170" y="150" fill="#14532d" fontSize="12" fontWeight="bold">
                    Survey 127
                  </text>
                </g>
              )}

              {/* Target Flagged Parcel 127/3 */}
              <polygon
                points="180,120 270,110 280,200 190,190"
                fill={selectedParcel === '127/3' ? '#dc2626' : '#166534'}
                fillOpacity="0.4"
                stroke={selectedParcel === '127/3' ? '#dc2626' : '#166534'}
                strokeWidth="2.5"
                className="cursor-pointer transition-all hover:fill-opacity-60"
                onClick={() => setSelectedParcel('127/3')}
              />
              <text x="195" y="160" fill="#991b1b" fontSize="11" fontWeight="bold">
                127/3 (ALERT)
              </text>

              {/* Survey 128 (Residential) */}
              {activeLayers.landUse && (
                <g>
                  <polygon
                    points="330,80 440,70 430,210 320,220"
                    fill="#d97706"
                    fillOpacity="0.25"
                    stroke="#b45309"
                    strokeWidth="1.5"
                    className="cursor-pointer"
                    onClick={() => setSelectedParcel('128/1')}
                  />
                  <text x="350" y="150" fill="#92400e" fontSize="12" fontWeight="bold">
                    Survey 128
                  </text>
                </g>
              )}

              {/* Road Network */}
              {activeLayers.infrastructure && (
                <g>
                  <path
                    d="M 80,250 Q 340,240 660,260"
                    fill="none"
                    stroke="#64748b"
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                  <text x="360" y="275" fill="#475569" fontSize="11" fontWeight="bold">
                    NH-44 Corridor
                  </text>
                </g>
              )}

              {/* Government Property (School & Panchayat) */}
              {activeLayers.govtAssets && (
                <g>
                  <polygon
                    points="210,260 430,250 410,380 190,360"
                    fill="#6366f1"
                    fillOpacity="0.25"
                    stroke="#4338ca"
                    strokeWidth="1.5"
                    className="cursor-pointer"
                    onClick={() => setSelectedParcel('129/A')}
                  />
                  <text x="260" y="320" fill="#3730a3" fontSize="12" fontWeight="bold">
                    Survey 129 (Gram Panchayat)
                  </text>
                </g>
              )}
            </svg>
          </div>

          {/* Map Compass HUD */}
          <div className="absolute bottom-3 right-3 bg-zinc-900/80 backdrop-blur-md text-white px-3 py-1.5 rounded-xl text-xs font-mono flex items-center gap-2 border border-white/10">
            <Navigation className="w-3.5 h-3.5 text-emerald-400 rotate-45" />
            <span>N 13.0624° E 77.5912°</span>
          </div>
        </div>

        {/* Right Column: Selected Parcel Inspector (lg:col-span-3) */}
        <div className="lg:col-span-3 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm p-4 space-y-4 flex flex-col">
          <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-2.5">
            <h3 className="font-extrabold text-xs text-zinc-800 dark:text-zinc-200 uppercase tracking-wider flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-emerald-700" />
              Parcel Inspector
            </h3>
            <span className="text-[10px] bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300 font-bold px-2 py-0.5 rounded-full">
              Flagged
            </span>
          </div>

          <div className="space-y-3 text-xs flex-1">
            <div className="p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 space-y-2">
              <div className="flex justify-between">
                <span className="text-zinc-500">Survey Number:</span>
                <span className="font-bold text-zinc-900 dark:text-white font-mono">127/3</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Record ID:</span>
                <span className="font-bold text-emerald-700 dark:text-emerald-400 font-mono">KA-1273</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Area:</span>
                <span className="font-bold text-zinc-900 dark:text-white">2.48 Hectares</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Classification:</span>
                <span className="font-semibold text-emerald-700 dark:text-emerald-400">Agriculture (Irrigated)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Owner (Bhoomi):</span>
                <span className="font-bold text-zinc-900 dark:text-white">Ramesh Kumar Gowda</span>
              </div>
            </div>

            {/* Cryptographic Alert Warning */}
            <div className="p-3 rounded-2xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 space-y-1.5">
              <div className="flex items-center gap-1.5 text-red-800 dark:text-red-300 font-bold">
                <ShieldAlert className="w-4 h-4 text-red-600" />
                <span>Integrity Mismatch</span>
              </div>
              <p className="text-[11px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
                State SHA-256 root differs from consortium Block #1049281.
              </p>
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-zinc-100 dark:border-zinc-800">
            <button
              onClick={() => {
                setSelectedRecord(mockLandRecords[0]);
                navigateTo('blockchain_verification');
              }}
              className="w-full py-2 rounded-xl bg-red-700 hover:bg-red-600 text-white text-xs font-bold transition-colors shadow-xs"
            >
              Verify Blockchain Proof →
            </button>
            <button
              onClick={() => {
                setSelectedRecord(mockLandRecords[0]);
                navigateTo('record_details');
              }}
              className="w-full py-2 rounded-xl bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-200 text-xs font-semibold transition-colors"
            >
              View Full Record Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
