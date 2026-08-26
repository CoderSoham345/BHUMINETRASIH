import React, { useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Shield, Sparkles, Database, ChevronRight, Layers } from 'lucide-react';
import { motion } from 'motion/react';

export const SplashScreen: React.FC = () => {
  const { navigateTo, t } = useApp();

  useEffect(() => {
    const timer = setTimeout(() => {
      // Auto transition after 3.2s
      navigateTo('onboarding');
    }, 3200);
    return () => clearTimeout(timer);
  }, [navigateTo]);

  return (
    <div
      id="splash-screen"
      className="flex-1 flex flex-col justify-between items-center bg-gradient-to-b from-[#0A382A] via-[#0F4A38] to-[#06241B] text-white p-6 relative overflow-hidden select-none"
    >
      {/* Background Subtle Geometric / Cadastral Grid lines */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-pattern" width="36" height="36" patternUnits="userSpaceOnUse">
              <path d="M 36 0 L 0 0 0 36" fill="none" stroke="#FFFFFF" strokeWidth="0.75" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-pattern)" />
        </svg>
      </div>

      {/* Top Header info */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full text-center pt-6 z-10"
      >
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-900/80 border border-emerald-500/30 text-[11px] font-medium text-emerald-200 shadow-inner">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
          <span>SIH 2026 Prototype • {t.sihCode}</span>
        </div>
      </motion.div>

      {/* Center Branding & Logo */}
      <div className="flex flex-col items-center text-center my-auto z-10 max-w-xs">
        {/* Emblem & Logo Icon */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="relative mb-6"
        >
          <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-emerald-600 to-emerald-800 p-0.5 shadow-2xl ring-4 ring-emerald-500/20 flex items-center justify-center">
            <div className="w-full h-full bg-[#0F4A38] rounded-[22px] flex flex-col items-center justify-center relative overflow-hidden">
              {/* Decorative motif */}
              <div className="absolute -right-4 -bottom-4 w-16 h-16 bg-emerald-500/20 rounded-full blur-sm" />
              <Layers className="w-10 h-10 text-emerald-300 stroke-[1.75]" />
              <div className="flex items-center gap-1 mt-1">
                <span className="w-1 h-1 rounded-full bg-amber-400" />
                <span className="w-1 h-1 rounded-full bg-emerald-300" />
                <span className="w-1 h-1 rounded-full bg-white" />
              </div>
            </div>
          </div>

          <div className="absolute -bottom-2 -right-2 bg-amber-400 text-zinc-950 p-1.5 rounded-full shadow-lg">
            <Shield className="w-4 h-4" />
          </div>
        </motion.div>

        {/* Title & Taglines */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-1.5 font-serif">
            {t.appName}
          </h1>

          <div className="h-0.5 w-12 bg-amber-400 mx-auto my-2 rounded-full" />

          <p className="text-sm font-semibold text-emerald-200 tracking-wide mb-2 leading-snug">
            {t.tagline}
          </p>

          <p className="text-xs text-emerald-300/80 font-serif italic mb-4">
            भूमि शासन • पारदर्शिता • विश्वास
          </p>

          {/* Core pillar chips */}
          <div className="flex flex-wrap justify-center gap-1.5 text-[10px] text-emerald-100/90 font-medium">
            <span className="bg-emerald-900/60 px-2 py-0.5 rounded border border-emerald-700/40">Blockchain</span>
            <span className="bg-emerald-900/60 px-2 py-0.5 rounded border border-emerald-700/40">GIS Cadastre</span>
            <span className="bg-emerald-900/60 px-2 py-0.5 rounded border border-emerald-700/40">Gemini AI</span>
            <span className="bg-emerald-900/60 px-2 py-0.5 rounded border border-emerald-700/40">Evidence Based</span>
          </div>
        </motion.div>
      </div>

      {/* Bottom Ministry & Direct Continue */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="w-full flex flex-col items-center gap-3 z-10 pb-4"
      >
        <div className="text-center">
          <p className="text-[11px] font-bold text-emerald-100">{t.ministryName}</p>
          <p className="text-[10px] text-emerald-300/80">{t.govOfIndia}</p>
        </div>

        <button
          id="splash-continue-btn"
          onClick={() => navigateTo('onboarding')}
          className="w-full max-w-xs py-2.5 px-4 bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg transition-all"
        >
          <span>{t.getStarted}</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </motion.div>
    </div>
  );
};
