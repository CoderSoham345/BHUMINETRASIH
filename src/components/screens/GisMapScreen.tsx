import React, { useEffect, useRef, useState } from 'react';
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
  AlertTriangle,
  List,
  Map as MapIcon,
} from 'lucide-react';
import { mockVillages, mockLandRecords } from '../../data/mockData';
import { LandRecord } from '../../types';
import * as maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

export const GisMapScreen: React.FC = () => {
  const { selectedVillage, setSelectedRecord, navigateTo, t } = useApp();
  const village = selectedVillage || mockVillages[0];

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<maplibregl.Map | null>(null);

  const [viewMode, setViewMode] = useState<'map' | 'list'>('map');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>('all');
  const [activeParcel, setActiveParcel] = useState<LandRecord | null>(mockLandRecords[0]);
  const [mapError, setMapError] = useState<string | null>(null);
  const [isMapLoading, setIsMapLoading] = useState<boolean>(true);

  const maptilerApiKey = (import.meta as any).env.VITE_MAPTILER_API_KEY;

  // Filter land records
  const filteredRecords = mockLandRecords.filter((rec) => {
    const matchesSearch =
      rec.surveyNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.villageName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      selectedStatusFilter === 'all' ||
      (selectedStatusFilter === 'verified' && rec.verificationStatus === 'Verified') ||
      (selectedStatusFilter === 'acquired' && rec.acquisitionStatus === 'Acquired') ||
      (selectedStatusFilter === 'disputed' && rec.status === 'Disputed');
    return matchesSearch && matchesStatus;
  });

  useEffect(() => {
    if (!maptilerApiKey || maptilerApiKey.trim() === '') {
      setMapError('Map configuration required: VITE_MAPTILER_API_KEY is missing from environment variables.');
      setIsMapLoading(false);
      return;
    }

    if (!mapContainerRef.current) return;

    try {
      setIsMapLoading(true);
      const map = new maplibregl.Map({
        container: mapContainerRef.current,
        style: `https://api.maptiler.com/maps/streets-v2/style.json?key=${maptilerApiKey}`,
        center: [village.coordinates.lng || 75.7139, village.coordinates.lat || 15.3173],
        zoom: 12.5,
      });

      mapInstanceRef.current = map;

      map.addControl(new maplibregl.NavigationControl(), 'top-right');

      map.on('load', () => {
        setIsMapLoading(false);
        setMapError(null);

        // Add markers for records with coordinates
        filteredRecords.forEach((rec) => {
          const lat = rec.coordinates?.lat || village.coordinates.lat + (Math.random() - 0.5) * 0.05;
          const lng = rec.coordinates?.lng || village.coordinates.lng + (Math.random() - 0.5) * 0.05;

          const el = document.createElement('div');
          el.className = 'w-6 h-6 rounded-full border-2 border-white shadow-md flex items-center justify-center cursor-pointer font-bold text-[10px] text-white';
          
          if (rec.acquisitionStatus === 'Acquired') {
            el.style.backgroundColor = '#dc2626'; // Red for acquired
          } else if (rec.status === 'Disputed') {
            el.style.backgroundColor = '#9333ea'; // Purple for disputed
          } else if (rec.verificationStatus === 'Verified') {
            el.style.backgroundColor = '#166534'; // Green for verified
          } else {
            el.style.backgroundColor = '#d97706'; // Amber for pending
          }
          el.innerText = rec.surveyNo.split('/')[0];

          el.addEventListener('click', () => {
            setActiveParcel(rec);
            setSelectedRecord(rec);
          });

          new maplibregl.Marker(el)
            .setLngLat([lng, lat])
            .setPopup(
              new maplibregl.Popup({ offset: 25 }).setHTML(
                `<div class="p-2 text-xs font-sans">
                  <strong>Survey No: ${rec.surveyNo}</strong><br/>
                  Village: ${rec.villageName}<br/>
                  Area: ${rec.areaHa} Ha<br/>
                  Status: ${rec.status}
                </div>`
              )
            )
            .addTo(map);
        });
      });

      map.on('error', (e) => {
        console.error('MapLibre error:', e);
        setMapError('Map service unavailable — switch to table/list view.');
        setIsMapLoading(false);
      });

    } catch (err) {
      console.error('Failed to initialize map:', err);
      setMapError('Map initialization failed. Check VITE_MAPTILER_API_KEY.');
      setIsMapLoading(false);
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
      }
    };
  }, [maptilerApiKey, village]);

  const resetToKarnataka = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo({ center: [75.7139, 15.3173], zoom: 7.2 });
    }
  };

  return (
    <div id="gis-map-screen" className="space-y-4 w-full pb-10 flex flex-col flex-1">
      {/* Top GIS Command Bar */}
      <div className="p-4 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-emerald-700 text-white flex items-center justify-center shadow-xs">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-extrabold text-zinc-900 dark:text-white">
                Live Land Map & Cadastral Intelligence
              </h1>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-2 py-0.5 rounded font-mono font-bold">
                MapTiler + MapLibre GL
              </span>
            </div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {village.name} (LGD: {village.lgdCode}) • {village.taluk}, {village.district}
            </p>
          </div>
        </div>

        {/* View mode toggle & search */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-zinc-400" />
            <input
              type="text"
              placeholder="Search Survey No. or ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-3 py-1.5 text-xs rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-600 w-52"
            />
          </div>

          <div className="flex bg-zinc-100 dark:bg-zinc-800 p-1 rounded-xl">
            <button
              onClick={() => setViewMode('map')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                viewMode === 'map' ? 'bg-emerald-700 text-white shadow-xs' : 'text-zinc-600 dark:text-zinc-400'
              }`}
            >
              <MapIcon className="w-3.5 h-3.5" />
              <span>Map View</span>
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                viewMode === 'list' ? 'bg-emerald-700 text-white shadow-xs' : 'text-zinc-600 dark:text-zinc-400'
              }`}
            >
              <List className="w-3.5 h-3.5" />
              <span>List View</span>
            </button>
          </div>

          <TrustBadge status="official_source" customText="MAPTILER SECURE" size="sm" />
        </div>
      </div>

      {/* Main Content Area */}
      {viewMode === 'map' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1 items-stretch min-h-[580px]">
          {/* Left Status & Legend Panel */}
          <div className="lg:col-span-3 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm p-4 space-y-4 flex flex-col">
            <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-2.5">
              <h3 className="font-bold text-xs text-zinc-800 dark:text-zinc-200 uppercase tracking-wider flex items-center gap-1.5">
                <Filter className="w-4 h-4 text-emerald-700" />
                Status Legend & Filters
              </h3>
            </div>

            <div className="space-y-2 text-xs">
              <button
                onClick={() => setSelectedStatusFilter('all')}
                className={`w-full flex items-center justify-between p-2.5 rounded-xl border transition-colors ${
                  selectedStatusFilter === 'all'
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 font-bold text-emerald-900 dark:text-emerald-200'
                    : 'bg-zinc-50 dark:bg-zinc-800/40 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400'
                }`}
              >
                <span>All Parcels</span>
                <span className="font-mono bg-zinc-200 dark:bg-zinc-700 px-2 py-0.5 rounded text-[10px]">
                  {mockLandRecords.length}
                </span>
              </button>

              <button
                onClick={() => setSelectedStatusFilter('verified')}
                className={`w-full flex items-center justify-between p-2.5 rounded-xl border transition-colors ${
                  selectedStatusFilter === 'verified'
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 font-bold text-emerald-900 dark:text-emerald-200'
                    : 'bg-zinc-50 dark:bg-zinc-800/40 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#166534]" />
                  <span>Verified & Clean</span>
                </div>
                <span className="font-mono bg-zinc-200 dark:bg-zinc-700 px-2 py-0.5 rounded text-[10px]">
                  {mockLandRecords.filter((r) => r.verificationStatus === 'Verified').length}
                </span>
              </button>

              <button
                onClick={() => setSelectedStatusFilter('acquired')}
                className={`w-full flex items-center justify-between p-2.5 rounded-xl border transition-colors ${
                  selectedStatusFilter === 'acquired'
                    ? 'bg-red-50 dark:bg-red-950/40 border-red-300 font-bold text-red-900 dark:text-red-200'
                    : 'bg-zinc-50 dark:bg-zinc-800/40 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#dc2626]" />
                  <span>Acquired Land</span>
                </div>
                <span className="font-mono bg-zinc-200 dark:bg-zinc-700 px-2 py-0.5 rounded text-[10px]">
                  {mockLandRecords.filter((r) => r.acquisitionStatus === 'Acquired').length}
                </span>
              </button>

              <button
                onClick={() => setSelectedStatusFilter('disputed')}
                className={`w-full flex items-center justify-between p-2.5 rounded-xl border transition-colors ${
                  selectedStatusFilter === 'disputed'
                    ? 'bg-purple-50 dark:bg-purple-950/40 border-purple-300 font-bold text-purple-900 dark:text-purple-200'
                    : 'bg-zinc-50 dark:bg-zinc-800/40 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#9333ea]" />
                  <span>Disputed / Litigation</span>
                </div>
                <span className="font-mono bg-zinc-200 dark:bg-zinc-700 px-2 py-0.5 rounded text-[10px]">
                  {mockLandRecords.filter((r) => r.status === 'Disputed').length}
                </span>
              </button>
            </div>

            <div className="mt-auto pt-4 border-t border-zinc-100 dark:border-zinc-800">
              <button
                onClick={resetToKarnataka}
                className="w-full py-2 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <Crosshair className="w-3.5 h-3.5" />
                <span>Reset Map to Karnataka View</span>
              </button>
            </div>
          </div>

          {/* Center: MapLibre Canvas Container */}
          <div className="lg:col-span-6 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden flex flex-col relative min-h-[500px]">
            {mapError ? (
              <div className="absolute inset-0 bg-zinc-900/90 text-white p-8 flex flex-col items-center justify-center text-center gap-4 z-20">
                <AlertTriangle className="w-12 h-12 text-amber-400" />
                <h3 className="text-xl font-bold">Map Service Unavailable</h3>
                <p className="text-sm text-zinc-300 max-w-md">{mapError}</p>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setViewMode('list')}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors"
                  >
                    Open List View
                  </button>
                </div>
              </div>
            ) : null}

            {isMapLoading && !mapError && (
              <div className="absolute inset-0 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-xs flex items-center justify-center z-10">
                <div className="flex flex-col items-center gap-2">
                  <div className="w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin" />
                  <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">Loading MapTiler Cadastral Tiles...</span>
                </div>
              </div>
            )}

            <div ref={mapContainerRef} className="w-full flex-1 h-full min-h-[500px]" />
          </div>

          {/* Right: Selected Parcel Details Panel */}
          <div className="lg:col-span-3 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm p-4 space-y-4 flex flex-col">
            <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-2.5">
              <h3 className="font-bold text-xs text-zinc-800 dark:text-zinc-200 uppercase tracking-wider flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-emerald-700" />
                Selected Land Parcel
              </h3>
            </div>

            {activeParcel ? (
              <div className="space-y-4 flex-1 text-xs">
                <div className="p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl space-y-2 border border-zinc-100 dark:border-zinc-800">
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Land ID:</span>
                    <span className="font-mono font-bold text-zinc-900 dark:text-white">{activeParcel.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Survey Number:</span>
                    <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">{activeParcel.surveyNo}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Village / Taluk:</span>
                    <span className="font-medium text-zinc-800 dark:text-zinc-200">{activeParcel.villageName}, {activeParcel.taluk}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Land Area:</span>
                    <span className="font-semibold text-zinc-800 dark:text-zinc-200">{activeParcel.areaHa} Hectares</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Land Type:</span>
                    <span className="font-semibold text-zinc-800 dark:text-zinc-200">{activeParcel.landType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Acquisition:</span>
                    <span className={`font-bold ${activeParcel.acquisitionStatus === 'Acquired' ? 'text-red-600' : 'text-emerald-600'}`}>
                      {activeParcel.acquisitionStatus}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Verification:</span>
                    <span className="font-bold text-emerald-600">{activeParcel.verificationStatus}</span>
                  </div>
                </div>

                <div className="p-3 bg-emerald-50 dark:bg-emerald-950/30 rounded-2xl border border-emerald-200 dark:border-emerald-800/50 space-y-1">
                  <span className="font-semibold text-emerald-900 dark:text-emerald-200 block">Cryptographic Hash</span>
                  <p className="font-mono text-[10px] text-emerald-700 dark:text-emerald-400 break-all">{activeParcel.currentHash}</p>
                </div>

                <button
                  onClick={() => {
                    setSelectedRecord(activeParcel);
                    navigateTo('record_details');
                  }}
                  className="w-full py-2.5 bg-emerald-700 hover:bg-emerald-600 text-white rounded-xl font-semibold transition-colors flex items-center justify-center gap-2 shadow-xs"
                >
                  <span>View Full Record →</span>
                </button>
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-6 text-zinc-400">
                <MapPin className="w-8 h-8 mb-2 opacity-50" />
                <p className="text-xs">Click a map marker or select a record from the list to view parcel details.</p>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* List View Fallback */
        <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base text-zinc-900 dark:text-white">Land Records List (Map Fallback Mode)</h3>
            <span className="text-xs text-zinc-500">{filteredRecords.length} records found</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-zinc-50 dark:bg-zinc-800/50 border-b border-zinc-200 dark:border-zinc-800 text-xs font-semibold text-zinc-600 dark:text-zinc-400 uppercase tracking-wider">
                  <th className="p-3">Land ID</th>
                  <th className="p-3">Survey No</th>
                  <th className="p-3">Village / Taluk</th>
                  <th className="p-3">Area (Ha)</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Acquisition</th>
                  <th className="p-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 text-sm">
                {filteredRecords.map((rec) => (
                  <tr key={rec.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/30 transition-colors">
                    <td className="p-3 font-mono font-medium text-emerald-700 dark:text-emerald-400">{rec.id}</td>
                    <td className="p-3 font-mono font-bold text-zinc-900 dark:text-white">{rec.surveyNo}</td>
                    <td className="p-3 text-zinc-700 dark:text-zinc-300">{rec.villageName}, {rec.taluk}</td>
                    <td className="p-3 text-zinc-600 dark:text-zinc-400">{rec.areaHa}</td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                        {rec.status}
                      </span>
                    </td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${rec.acquisitionStatus === 'Acquired' ? 'bg-red-100 text-red-800' : 'bg-zinc-100 text-zinc-800'}`}>
                        {rec.acquisitionStatus}
                      </span>
                    </td>
                    <td className="p-3">
                      <button
                        onClick={() => {
                          setSelectedRecord(rec);
                          navigateTo('record_details');
                        }}
                        className="text-xs bg-emerald-700 text-white px-3 py-1.5 rounded-lg font-medium hover:bg-emerald-600 transition-colors"
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
