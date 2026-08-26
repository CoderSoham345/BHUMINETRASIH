import React from 'react';
import { useApp } from '../../context/AppContext';
import { Language } from '../../types';
import { Globe, Check, ChevronRight } from 'lucide-react';

export const LanguageSelectScreen: React.FC = () => {
  const { language, setLanguage, navigateTo, t } = useApp();

  const options: { code: Language; name: string; native: string; symbol: string; desc: string }[] = [
    {
      code: 'en',
      name: 'English',
      native: 'English',
      symbol: 'A',
      desc: 'National Official Interface',
    },
    {
      code: 'hi',
      name: 'Hindi',
      native: 'हिन्दी',
      symbol: 'स',
      desc: 'भारत सरकार की राजभाषा',
    },
    {
      code: 'mr',
      name: 'Marathi',
      native: 'मराठी',
      symbol: 'स',
      desc: 'महाराष्ट्र राज्य प्रशासन',
    },
    {
      code: 'kn',
      name: 'Kannada',
      native: 'ಕನ್ನಡ',
      symbol: 'ಕ',
      desc: 'ಕರ್ನಾಟಕ ಪೈಲಟ್ ರಾಜ್ಯ ಅಧಿಕೃತ ಭಾಷೆ',
    },
  ];

  return (
    <div
      id="language-select-screen"
      className="flex-1 flex flex-col justify-between bg-white dark:bg-zinc-950 p-6 select-none"
    >
      {/* Header */}
      <div className="pt-2 text-center">
        <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 mx-auto flex items-center justify-center mb-3">
          <Globe className="w-6 h-6" />
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white">
          {t.chooseLanguage}
        </h2>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
          Select your preferred language • भाषा चुनें • ಭಾಷೆ ಆಯ್ಕೆ
        </p>
      </div>

      {/* Language Options List */}
      <div className="space-y-2.5 my-auto max-w-sm mx-auto w-full">
        {options.map((opt) => {
          const isSelected = language === opt.code;
          return (
            <button
              key={opt.code}
              id={`lang-option-${opt.code}`}
              onClick={() => setLanguage(opt.code)}
              className={`w-full p-3.5 rounded-2xl border text-left flex items-center justify-between transition-all duration-200 ${
                isSelected
                  ? 'border-emerald-700 bg-emerald-50/90 dark:bg-emerald-950/50 dark:border-emerald-500 ring-2 ring-emerald-600/20 shadow-sm'
                  : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/40 hover:bg-zinc-100 dark:hover:bg-zinc-800/60'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm shadow-xs ${
                    isSelected
                      ? 'bg-emerald-700 text-white'
                      : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
                  }`}
                >
                  {opt.symbol}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-sm text-zinc-900 dark:text-white">
                      {opt.native}
                    </span>
                    <span className="text-xs text-zinc-500 dark:text-zinc-400">
                      ({opt.name})
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-tight">
                    {opt.desc}
                  </p>
                </div>
              </div>

              {isSelected && (
                <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Continue */}
      <div className="pb-4">
        <button
          id="language-continue-btn"
          onClick={() => navigateTo('login')}
          className="w-full py-3 px-4 bg-emerald-800 hover:bg-emerald-700 active:scale-98 text-white font-bold rounded-xl text-sm flex items-center justify-center gap-2 shadow-md transition-all"
        >
          <span>{t.continueBtn}</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
