import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { TrustBadge } from '../common/TrustBadge';
import {
  Sliders,
  TrendingDown,
  TrendingUp,
  AlertTriangle,
  FileText,
  Download,
  RefreshCw,
  Sparkles,
  Layers,
  ArrowRight,
} from 'lucide-react';
import { apiService } from '../../services/apiService';
import { PolicyScenarioResult } from '../../types';

export const PolicyInnovationScreen: React.FC = () => {
  const { navigateTo, t } = useApp();

  const [district, setDistrict] = useState('Bengaluru Urban');
  const [variable, setVariable] = useState('Urban Expansion');
  const [changePercent, setChangePercent] = useState<number>(10);
  const [timeHorizon, setTimeHorizon] = useState('5 Years');
  const [isSimulating, setIsSimulating] = useState(false);
  const [scenarioResult, setScenarioResult] = useState<PolicyScenarioResult | null>(null);

  const runSimulation = async (val?: number) => {
    const value = val !== undefined ? val : changePercent;
    setIsSimulating(true);
    try {
      const res = await apiService.simulatePolicy(district, variable, value, timeHorizon);
      setScenarioResult(res);
    } catch (e) {
      console.warn(e);
    } finally {
      setIsSimulating(false);
    }
  };

  useEffect(() => {
    runSimulation(10);
  }, []);

  return (
    <div id="policy-lab-desktop" className="space-y-6 w-full pb-10">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 font-medium">
            <span>Research & Policy</span>
            <span>/</span>
            <span>Spatial Econometrics Engine</span>
            <span>/</span>
            <span className="text-emerald-700 dark:text-emerald-400 font-bold">Policy Innovation Lab</span>
          </div>
          <h1 className="text-2xl font-extrabold text-zinc-900 dark:text-white mt-1">
            Rural Land Policy Innovation Sandbox
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Model zoning interventions, green belt preservation thresholds, and cadastral conversion impacts across Karnataka.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <TrustBadge status="research_model" customText="MARKOVIAN SIMULATION MODEL" size="md" />
        </div>
      </div>

      {/* 2-Column Grid: Control Configuration (5 cols) + Scenario Projections (7 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Parameter Controls */}
        <div className="lg:col-span-5 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm p-6 space-y-4">
          <h3 className="font-extrabold text-sm text-zinc-900 dark:text-white uppercase tracking-wider flex items-center gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-3">
            <Sliders className="w-4 h-4 text-emerald-700" />
            Simulation Parameters
          </h3>

          <div className="space-y-4 text-xs">
            <div>
              <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1.5 uppercase text-[10px]">
                Target District
              </label>
              <select
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 font-semibold outline-none focus:ring-2 focus:ring-emerald-600"
              >
                <option value="Bengaluru Urban">Bengaluru Urban (Pilot Hub)</option>
                <option value="Bengaluru Rural">Bengaluru Rural</option>
                <option value="Tumakuru">Tumakuru</option>
                <option value="Mysuru">Mysuru</option>
                <option value="Mandya">Mandya</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1.5 uppercase text-[10px]">
                Policy Variable Intervention
              </label>
              <select
                value={variable}
                onChange={(e) => setVariable(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 font-semibold outline-none focus:ring-2 focus:ring-emerald-600"
              >
                <option value="Urban Expansion">Urban Expansion Corridor (+%)</option>
                <option value="Commercial Zoning">Commercial Land Conversion Cap (%)</option>
                <option value="Waterbody Buffer">Lake & Catchment Protection Buffer (meters)</option>
                <option value="Solar Infrastructure">Solar Agro-voltaic Land Reservation (%)</option>
              </select>
            </div>

            <div>
              <div className="flex justify-between font-bold mb-1.5">
                <span className="text-zinc-700 dark:text-zinc-300 text-[10px] uppercase">Intervention Magnitude:</span>
                <span className="font-mono text-emerald-700 font-bold">+{changePercent}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="50"
                step="5"
                value={changePercent}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setChangePercent(val);
                  runSimulation(val);
                }}
                className="w-full accent-emerald-700"
              />
            </div>

            <div>
              <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1.5 uppercase text-[10px]">
                Simulation Horizon
              </label>
              <div className="grid grid-cols-3 gap-2">
                {['3 Years', '5 Years', '10 Years'].map((hz) => (
                  <button
                    key={hz}
                    type="button"
                    onClick={() => {
                      setTimeHorizon(hz);
                      runSimulation();
                    }}
                    className={`py-2 rounded-xl font-bold transition-colors ${
                      timeHorizon === hz
                        ? 'bg-emerald-700 text-white'
                        : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    {hz}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Dynamic Projections & Output */}
        <div className="lg:col-span-7 space-y-6">
          {scenarioResult ? (
            <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-5">
              <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3">
                <h3 className="font-extrabold text-sm text-zinc-900 dark:text-white uppercase tracking-wider">
                  Modelled Impact Projections ({scenarioResult.scenarioName})
                </h3>
                <span className="text-xs font-mono text-emerald-700 dark:text-emerald-400 font-bold">
                  Horizon: {timeHorizon}
                </span>
              </div>

              {/* Projections Key Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700 space-y-1">
                  <span className="text-[10px] font-bold uppercase text-zinc-500">Agri Land Reduction</span>
                  <p className="text-2xl font-extrabold text-amber-700 font-mono">
                    -{scenarioResult.agriLossPercent}%
                  </p>
                  <span className="text-[11px] text-zinc-500">
                    Est. {scenarioResult.agriLossHectares} Hectares converted
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700 space-y-1">
                  <span className="text-[10px] font-bold uppercase text-zinc-500">Projected GP Revenue</span>
                  <p className="text-2xl font-extrabold text-emerald-700 font-mono">
                    +₹{scenarioResult.revenueGainCr} Cr
                  </p>
                  <span className="text-[11px] text-zinc-500">
                    Annual property & conversion tax yield
                  </span>
                </div>
              </div>

              {/* Policy Recommendations */}
              <div className="space-y-2">
                <h4 className="font-bold text-xs uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
                  AI Policy Recommendations & Mitigations
                </h4>
                <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60 text-xs text-emerald-950 dark:text-emerald-200 leading-relaxed">
                  {scenarioResult.recommendation}
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => navigateTo('ai_research_assistant')}
                  className="px-4 py-2 rounded-xl bg-purple-700 hover:bg-purple-600 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Draft Formal Policy Whitepaper with AI →</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center py-16 text-zinc-400 text-xs">
              Calculating simulation metrics...
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
