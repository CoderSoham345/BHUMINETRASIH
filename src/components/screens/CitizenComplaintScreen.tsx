import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { TrustBadge } from '../common/TrustBadge';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Upload,
  MapPin,
  Send,
  ShieldCheck,
  ChevronRight,
  Phone,
  FileCheck,
  FileText,
} from 'lucide-react';
import { mockComplaints } from '../../data/mockData';
import { apiService } from '../../services/apiService';

export const CitizenComplaintScreen: React.FC = () => {
  const { selectedVillage, userRole, t } = useApp();

  const [surveyNo, setSurveyNo] = useState('127/3');
  const [category, setCategory] = useState('Boundary Encroachment');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeComplaint, setActiveComplaint] = useState(mockComplaints[0]);
  const [submissionSuccess, setSubmissionSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;

    setIsSubmitting(true);
    try {
      const newGrievance = await apiService.submitComplaint({
        surveyNo,
        category,
        description,
        villageName: selectedVillage ? selectedVillage.name : 'Byatarayanapura',
      });
      setActiveComplaint(newGrievance);
      setSubmissionSuccess(true);
      setDescription('');
    } catch (e) {
      console.warn(e);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div id="citizen-complaint-desktop" className="space-y-6 w-full pb-10">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 font-medium">
            <span>Citizen Services</span>
            <span>/</span>
            <span>Public Redressal</span>
            <span>/</span>
            <span className="text-emerald-700 dark:text-emerald-400 font-bold">Lodge Land Grievance</span>
          </div>
          <h1 className="text-2xl font-extrabold text-zinc-900 dark:text-white mt-1">
            Official Land Grievance & Discrepancy Redressal
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Direct statutory escalation to the Tahsildar, Taluk Surveyor, and District Revenue Tribunal.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <TrustBadge status="official_source" customText="DIRECT REVENUE INTAKE" size="md" />
        </div>
      </div>

      {/* Main 2-Column Grid: Form (7 cols) + Status & Tracker (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Grievance Form */}
        <div className="lg:col-span-7 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm p-6 space-y-4">
          <h3 className="font-extrabold text-sm text-zinc-900 dark:text-white uppercase tracking-wider flex items-center gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
            <AlertTriangle className="w-4 h-4 text-emerald-700" />
            Lodge Formal Land Dispute / Grievance
          </h3>

          {submissionSuccess && (
            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 text-xs text-emerald-900 dark:text-emerald-200 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Grievance docket successfully created and dispatched to the Tahsildar with WORM audit hash.</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1.5 uppercase text-[10px]">
                  Survey Number & Hissa
                </label>
                <input
                  type="text"
                  value={surveyNo}
                  onChange={(e) => setSurveyNo(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 font-mono font-bold text-zinc-900 dark:text-zinc-100 outline-none focus:ring-2 focus:ring-emerald-600"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1.5 uppercase text-[10px]">
                  Dispute Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 font-semibold outline-none focus:ring-2 focus:ring-emerald-600"
                >
                  <option value="Boundary Encroachment">Boundary Encroachment</option>
                  <option value="Area Mismatch in Pahani">Area Mismatch in Pahani (RTC)</option>
                  <option value="Unauthorized Mutation Filing">Unauthorized Mutation Filing</option>
                  <option value="Missing Succession Name">Missing Succession / Khata Transfer</option>
                  <option value="Cryptographic Hash Divergence">Cryptographic Hash Divergence</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1.5 uppercase text-[10px]">
                Detailed Description of Discrepancy
              </label>
              <textarea
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Provide exact details regarding surveyor markers, registered sale deed numbers, or neighbor boundary disputes..."
                className="w-full p-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 outline-none focus:ring-2 focus:ring-emerald-600"
                required
              />
            </div>

            {/* Document Upload Box */}
            <div className="p-4 rounded-2xl border-2 border-dashed border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/40 text-center space-y-1">
              <Upload className="w-6 h-6 text-zinc-400 mx-auto" />
              <span className="font-bold text-zinc-700 dark:text-zinc-300 block">
                Attach Supporting Deeds, Pahani (RTC), or Photos
              </span>
              <span className="text-[11px] text-zinc-400 block">
                PDF, JPG up to 15MB • Will be analyzed by Document AI OCR
              </span>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-sm transition-colors flex items-center justify-center gap-2 shadow-xs"
            >
              <Send className="w-4 h-4" />
              <span>{isSubmitting ? 'Submitting to Revenue Tribunal...' : 'Submit Official Grievance'}</span>
            </button>
          </form>
        </div>

        {/* Right Column: Active Complaint Tracker */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3">
              <h3 className="font-extrabold text-xs text-zinc-800 dark:text-zinc-200 uppercase tracking-wider">
                Active Docket Status
              </h3>
              <span className="text-[10px] bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 font-bold px-2 py-0.5 rounded-full font-mono">
                {activeComplaint.id}
              </span>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700 space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-zinc-500">Subject:</span>
                  <span className="font-bold text-zinc-900 dark:text-white">{activeComplaint.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Survey No.:</span>
                  <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">{activeComplaint.surveyNo}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Status:</span>
                  <span className="font-bold text-amber-700 dark:text-amber-400">{activeComplaint.status}</span>
                </div>
              </div>

              {/* Progress Timeline */}
              <div className="space-y-2 pt-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 block">
                  Redressal Workflow Stage
                </span>
                <div className="space-y-2">
                  {[
                    { title: 'Docket Lodged & Hashed', date: '25 Aug 2026', done: true },
                    { title: 'Assigned to Revenue Inspector (Circle 4)', date: '25 Aug 2026', done: true },
                    { title: 'Physical Field Survey & GPS Pinning', date: 'Pending (Est. 28 Aug)', done: false },
                    { title: 'Tahsildar Final Order & State Seal', date: 'Pending', done: false },
                  ].map((st, i) => (
                    <div key={i} className="flex items-center gap-2 text-[11px]">
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold shrink-0 ${st.done ? 'bg-emerald-700 text-white' : 'bg-zinc-200 dark:bg-zinc-700 text-zinc-500'}`}>
                        {st.done ? '✓' : i + 1}
                      </div>
                      <div className="flex-1 flex justify-between">
                        <span className={st.done ? 'font-bold text-zinc-800 dark:text-zinc-200' : 'text-zinc-500'}>{st.title}</span>
                        <span className="text-zinc-400 text-[10px]">{st.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
