import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { TrustBadge } from '../common/TrustBadge';
import {
  BookOpen,
  PhoneCall,
  HelpCircle,
  Search,
  MapPin,
  FileText,
  ShieldCheck,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react';

export const HelpAuthoritiesScreen: React.FC = () => {
  const { navigateTo } = useApp();
  const [selectedTopic, setSelectedTopic] = useState<'khata' | 'survey' | 'mutation' | 'dispute'>('khata');
  const [searchQuery, setSearchQuery] = useState('');

  const authorities = [
    {
      category: 'Khata & Land Records',
      name: 'Office of the Tahsildar (Bengaluru North)',
      officer: 'K. Shivakumar, KAS (Tahsildar)',
      phone: '080-22210392',
      email: 'tahsildar.bn@karnataka.gov.in',
      address: 'Taluk Office Compound, Yelahanka New Town, Bengaluru - 560064',
      services: ['Khata Transfer (Mutations)', 'RTC Pahani Corrections', 'Land Tax Assessment'],
    },
    {
      category: 'Survey & Boundaries',
      name: 'District Survey & Land Records Office',
      officer: 'S. R. Ramesh (Joint Director of Survey)',
      phone: '080-22248192',
      email: 'survey.blr@karnataka.gov.in',
      address: 'K.R. Circle, Ambedkar Veedhi, Bengaluru - 560001',
      services: ['Cadastral Survey Measurement', 'Boundary Dispute Resolution', 'Sub-division mapping'],
    },
    {
      category: 'Registration & Deeds',
      name: 'Sub-Registrar Office (Bengaluru North)',
      officer: 'P. Anand (Senior Sub-Registrar)',
      phone: '080-23421094',
      email: 'sr.north@karnataka.gov.in',
      address: 'Commercial Complex, Near Hebbal Flyover, Bengaluru - 560024',
      services: ['Sale Deed Registration', 'Gift & Mortgage Deeds', 'Encumbrance Certificate (EC)'],
    },
    {
      category: 'Revenue Appellate Court',
      name: 'Regional Commissioner & Revenue Court',
      officer: 'Dr. V. Prasad, IAS (Regional Commissioner)',
      phone: '080-22261842',
      email: 'rc.bengaluru@karnataka.gov.in',
      address: 'Multi-Storey Building, Dr. B.R. Ambedkar Veedhi, Bengaluru',
      services: ['Land Revenue Appeals', 'Section 136(3) Revision Petitions', 'Title Disputes'],
    },
  ];

  return (
    <div id="help-authorities-screen" className="space-y-6 pb-12 w-full max-w-7xl mx-auto">
      {/* Header Banner */}
      <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 border border-zinc-200 dark:border-zinc-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-700 text-white flex items-center justify-center shadow-md">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-extrabold text-zinc-900 dark:text-white">
                Land Governance Helpline & Authority Directory
              </h1>
              <span className="text-[10px] bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 px-2 py-0.5 rounded font-mono font-bold">
                Official Directory
              </span>
            </div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Verified government contacts, revenue offices, helpline numbers, and smart "Who do I contact?" guided flow.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <TrustBadge status="official_source" customText="GOVERNMENT OF KARNATAKA" size="sm" />
        </div>
      </div>

      {/* Smart Guided Finder */}
      <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm p-6 space-y-4">
        <h3 className="font-bold text-base text-zinc-900 dark:text-white flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-blue-600" />
          Who do I contact for my land issue? (Smart Guided Flow)
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <button
            onClick={() => setSelectedTopic('khata')}
            className={`p-4 rounded-2xl border text-left transition-all ${
              selectedTopic === 'khata'
                ? 'bg-blue-50 dark:bg-blue-950/40 border-blue-500 shadow-xs'
                : 'bg-zinc-50 dark:bg-zinc-800/50 border-zinc-200 dark:border-zinc-700'
            }`}
          >
            <span className="font-bold text-sm text-zinc-900 dark:text-white block">Khata Transfer</span>
            <span className="text-[11px] text-zinc-500 block mt-1">Name change or Khata issue</span>
          </button>
          <button
            onClick={() => setSelectedTopic('survey')}
            className={`p-4 rounded-2xl border text-left transition-all ${
              selectedTopic === 'survey'
                ? 'bg-blue-50 dark:bg-blue-950/40 border-blue-500 shadow-xs'
                : 'bg-zinc-50 dark:bg-zinc-800/50 border-zinc-200 dark:border-zinc-700'
            }`}
          >
            <span className="font-bold text-sm text-zinc-900 dark:text-white block">Survey & Bounds</span>
            <span className="text-[11px] text-zinc-500 block mt-1">Boundary dispute or measurement</span>
          </button>
          <button
            onClick={() => setSelectedTopic('mutation')}
            className={`p-4 rounded-2xl border text-left transition-all ${
              selectedTopic === 'mutation'
                ? 'bg-blue-50 dark:bg-blue-950/40 border-blue-500 shadow-xs'
                : 'bg-zinc-50 dark:bg-zinc-800/50 border-zinc-200 dark:border-zinc-700'
            }`}
          >
            <span className="font-bold text-sm text-zinc-900 dark:text-white block">Mutation / Sale</span>
            <span className="text-[11px] text-zinc-500 block mt-1">Property registration & deed</span>
          </button>
          <button
            onClick={() => setSelectedTopic('dispute')}
            className={`p-4 rounded-2xl border text-left transition-all ${
              selectedTopic === 'dispute'
                ? 'bg-blue-50 dark:bg-blue-950/40 border-blue-500 shadow-xs'
                : 'bg-zinc-50 dark:bg-zinc-800/50 border-zinc-200 dark:border-zinc-700'
            }`}
          >
            <span className="font-bold text-sm text-zinc-900 dark:text-white block">Litigation & Court</span>
            <span className="text-[11px] text-zinc-500 block mt-1">Revenue court appeals</span>
          </button>
        </div>

        {/* Guided Result Banner */}
        <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 text-xs text-blue-900 dark:text-blue-200 flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="font-bold block">Recommended Authority for {selectedTopic.toUpperCase()}:</span>
            <p>
              {selectedTopic === 'khata' && 'Contact the Office of the Tahsildar (Bengaluru North) or submit an online Khata transfer application via Bhoomi online portal.'}
              {selectedTopic === 'survey' && 'Contact the District Survey & Land Records Office for official cadastral re-measurement and boundary demarcation.'}
              {selectedTopic === 'mutation' && 'Contact the Sub-Registrar Office for deed registration, stamp duty payment, and mutation entry linking.'}
              {selectedTopic === 'dispute' && 'File a formal revenue appeal or review petition at the Regional Commissioner Revenue Court under Section 136(3).'}
            </p>
          </div>
        </div>
      </div>

      {/* Authorities Directory Grid */}
      <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm p-6 space-y-4">
        <h3 className="font-bold text-base text-zinc-900 dark:text-white">Official Government Authorities & Revenue Offices</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {authorities.map((auth, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-800 space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 px-2 py-0.5 rounded font-bold">
                    {auth.category}
                  </span>
                  <span className="text-xs font-mono text-emerald-600 flex items-center gap-1">
                    <PhoneCall className="w-3 h-3" />
                    {auth.phone}
                  </span>
                </div>

                <h4 className="font-bold text-sm text-zinc-900 dark:text-white">{auth.name}</h4>
                <p className="text-xs text-zinc-600 dark:text-zinc-300"><strong>Head:</strong> {auth.officer}</p>
                <p className="text-xs text-zinc-500">{auth.address}</p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {auth.services.map((srv, sIdx) => (
                    <span key={sIdx} className="text-[10px] bg-zinc-200 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-300 px-2 py-0.5 rounded">
                      {srv}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-zinc-200 dark:border-zinc-700 flex items-center justify-between text-xs">
                <span className="text-zinc-400 font-mono">{auth.email}</span>
                <button
                  onClick={() => navigateTo('citizen_complaint')}
                  className="px-3 py-1.5 bg-blue-700 hover:bg-blue-600 text-white rounded-xl font-bold transition-colors shadow-xs flex items-center gap-1"
                >
                  <span>File Grievance →</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
