import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { TrustBadge } from '../common/TrustBadge';
import {
  Sparkles,
  Send,
  BookOpen,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  HelpCircle,
  ShieldCheck,
  ChevronRight,
  Database,
  FileText,
} from 'lucide-react';
import { apiService } from '../../services/apiService';

export const AiResearchAssistantScreen: React.FC = () => {
  const { selectedVillage, language, t } = useApp();

  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState<any>({
    analysis: `Byatarayanapura (LGD: 293847) is an active semi-urban revenue village in Bengaluru North taluk, Karnataka. 
Governance records indicate 2,431 cadastral parcels with a 92.4% cryptographic integrity verification rate on the state prototype ledger.
Agricultural land constitutes 48% of the cadastral area, while 34% has transitioned to planned residential layouts.
Cadastral overlay identifies 3 parcels with boundary discrepancy flags and 7 active automated anomaly alerts regarding recent mutation petitions.`,
    keyFindings: [
      'Total Land Records: 2,431 parcels officially indexed in Karnataka Revenue Database.',
      'Blockchain Verification Rate: 92.4% confirmed with matching SHA-256 state roots.',
      'Predominant Land Use: Agriculture (48%), Residential (34%), Water bodies & Commons (6%), Infrastructure (12%).',
      'Identified 7 active anomalies requiring tahsildar review prior to next mutation cycle.',
    ],
    sources: [
      { name: 'Karnataka LGD Village Dataset', code: 'LGD-KA-293847', verified: true },
      { name: 'Cadastral GIS Layer (SSLR)', code: 'GIS-BN-2026', verified: true },
      { name: 'Revenue Mutation Registry (Bhoomi)', code: 'REV-RTC-884', verified: true },
      { name: 'Distributed Land Audit Ledger', code: 'LEDGER-0x82A7', verified: true },
    ],
    limitations:
      'Modelled research analysis derived from Karnataka pilot demonstration dataset. Official land actions require Revenue Inspector physical verification and Tahsildar order.',
    suggestedQuestions: [
      'Examine disputed survey numbers in Bengaluru North.',
      'Simulate environmental impacts of 10% urban zoning conversion.',
      'Audit recent mutation transaction hashes for integrity mismatches.',
    ],
  });

  const promptSuggestions = [
    `Summarize land status for ${selectedVillage ? selectedVillage.name : 'Byatarayanapura'}`,
    'Audit recent mutation transaction hashes',
    'Simulate +10% urban expansion impact along NH-44',
    'Examine disputed survey numbers in Bengaluru North',
  ];

  const handleAsk = async (textToQuery?: string) => {
    const query = textToQuery || prompt;
    if (!query.trim()) return;

    setIsLoading(true);
    try {
      const resp = await apiService.askAiAssistant(
        query,
        selectedVillage ? selectedVillage.id : '1'
      );
      setAiResponse(resp);
      setPrompt('');
    } catch (e) {
      console.warn(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div id="ai-research-assistant-desktop" className="space-y-6 w-full pb-10">
      {/* Top Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-purple-950 via-indigo-950 to-[#0F4A38] text-white shadow-lg border border-purple-900/60 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] bg-purple-400 text-zinc-950 font-bold px-2 py-0.5 rounded uppercase tracking-wider">
              Gemini AI Grounded
            </span>
            <span className="text-xs text-purple-200">
              Karnataka Revenue Lexicon & LGD Grounded Intelligence
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            AI Land Policy & Legal Research Assistant
          </h1>
          <p className="text-sm text-purple-100 max-w-2xl">
            Query statutory revenue acts, analyze cadastral GIS anomalies, and simulate evidence-based policy interventions with cited sources.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <TrustBadge status="ai_analysis" customText="GROUNDED GEMINI AI" size="md" />
        </div>
      </div>

      {/* Query Bar */}
      <div className="p-4 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-3">
        <div className="relative">
          <textarea
            rows={2}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Ask anything (e.g. 'Draft a policy brief analyzing agricultural land loss in Bengaluru North from 2020-2026', or 'Explain Karnataka Land Revenue Act Section 95')..."
            className="w-full p-3.5 pr-28 rounded-2xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-xs text-zinc-900 dark:text-zinc-100 outline-none focus:ring-2 focus:ring-purple-600 resize-none"
          />
          <button
            onClick={() => handleAsk()}
            disabled={isLoading || !prompt.trim()}
            className="absolute right-3 bottom-3 px-4 py-2 rounded-xl bg-purple-700 hover:bg-purple-600 text-white text-xs font-bold transition-colors disabled:opacity-50 flex items-center gap-1.5 shadow-xs"
          >
            {isLoading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
            <span>Ask AI</span>
          </button>
        </div>

        {/* Quick Query Suggestions */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-[11px] font-bold text-zinc-400">Suggested:</span>
          {promptSuggestions.map((sug, i) => (
            <button
              key={i}
              onClick={() => handleAsk(sug)}
              className="px-3 py-1 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-purple-50 hover:text-purple-700 text-zinc-600 dark:text-zinc-400 text-xs font-medium transition-colors"
            >
              {sug}
            </button>
          ))}
        </div>
      </div>

      {/* AI Grounded Response Panel */}
      {aiResponse && (
        <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3">
            <h3 className="font-extrabold text-sm text-zinc-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-600" />
              Grounded AI Analysis & Synthesis
            </h3>
            <span className="text-[10px] bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300 font-bold px-2 py-0.5 rounded font-mono">
              Model: Gemini 2.5 Pro
            </span>
          </div>

          <div className="prose prose-sm dark:prose-invert max-w-none text-xs leading-relaxed text-zinc-700 dark:text-zinc-300 whitespace-pre-line">
            {aiResponse.analysis}
          </div>

          {/* Key Findings */}
          {aiResponse.keyFindings && (
            <div className="space-y-2">
              <h4 className="font-bold text-xs uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
                Key Empirical Findings
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {aiResponse.keyFindings.map((finding: string, i: number) => (
                  <div
                    key={i}
                    className="p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200 dark:border-zinc-700 text-xs text-zinc-800 dark:text-zinc-200 flex items-start gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{finding}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Grounded Evidence Sources */}
          {aiResponse.sources && (
            <div className="space-y-2 pt-2 border-t border-zinc-100 dark:border-zinc-800">
              <h4 className="font-bold text-[11px] uppercase tracking-wider text-zinc-500">
                Cited Data Sources & Grounding Artifacts
              </h4>
              <div className="flex flex-wrap items-center gap-2">
                {aiResponse.sources.map((src: any, i: number) => (
                  <div
                    key={i}
                    className="px-3 py-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-[11px] font-mono text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5 border border-zinc-200 dark:border-zinc-700"
                  >
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span className="font-sans font-bold">{src.name}</span>
                    <span className="text-zinc-400">({src.code})</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Limitations disclaimer */}
          <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 text-[11px] text-amber-900 dark:text-amber-300 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
            <span>{aiResponse.limitations}</span>
          </div>
        </div>
      )}
    </div>
  );
};
