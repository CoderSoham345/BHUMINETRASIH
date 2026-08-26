import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { MapPin, ShieldCheck, Sparkles, ChevronRight, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const OnboardingScreen: React.FC = () => {
  const { navigateTo, t } = useApp();
  const [slide, setSlide] = useState(0);

  const slides = [
    {
      id: 1,
      title: t.onboarding1Title,
      description: t.onboarding1Desc,
      icon: MapPin,
      badge: 'LGD Village Directory',
      color: 'from-emerald-700 to-emerald-900',
      iconBg: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300',
    },
    {
      id: 2,
      title: t.onboarding2Title,
      description: t.onboarding2Desc,
      icon: ShieldCheck,
      badge: 'Blockchain Audit Trail',
      color: 'from-blue-700 to-indigo-950',
      iconBg: 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300',
    },
    {
      id: 3,
      title: t.onboarding3Title,
      description: t.onboarding3Desc,
      icon: Sparkles,
      badge: 'AI & Policy Evidence',
      color: 'from-purple-700 to-zinc-900',
      iconBg: 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300',
    },
  ];

  const handleNext = () => {
    if (slide < slides.length - 1) {
      setSlide(slide + 1);
    } else {
      navigateTo('language_select');
    }
  };

  const handleSkip = () => {
    navigateTo('language_select');
  };

  const current = slides[slide];
  const Icon = current.icon;

  return (
    <div
      id="onboarding-screen"
      className="flex-1 flex flex-col justify-between bg-white dark:bg-zinc-950 p-6 select-none"
    >
      {/* Top Skip Bar */}
      <div className="flex items-center justify-between pt-2">
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-emerald-600" />
          <span className="text-xs font-bold tracking-wider text-emerald-800 dark:text-emerald-400">
            BHUMI-NETRA
          </span>
        </div>

        <button
          id="onboarding-skip-btn"
          onClick={handleSkip}
          className="text-xs font-semibold text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 px-2 py-1 rounded-md"
        >
          {t.skipBtn}
        </button>
      </div>

      {/* Main Animated Card */}
      <div className="my-auto py-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide}
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -25 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="flex flex-col items-center text-center"
          >
            {/* Visual Icon Illustration */}
            <div className="relative mb-6">
              <div className="w-28 h-28 rounded-3xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/50 flex items-center justify-center shadow-inner">
                <div className={`w-20 h-20 rounded-2xl ${current.iconBg} flex items-center justify-center shadow-md`}>
                  <Icon className="w-10 h-10 stroke-[1.8]" />
                </div>
              </div>
              <span className="absolute -bottom-2.5 bg-emerald-800 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-xs">
                {current.badge}
              </span>
            </div>

            {/* Title & Description */}
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white mb-3 max-w-xs leading-snug">
              {current.title}
            </h2>

            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 max-w-xs leading-relaxed">
              {current.description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Controls */}
      <div className="pb-4 space-y-4">
        {/* Step Indicators */}
        <div className="flex justify-center items-center gap-2">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setSlide(idx)}
              className={`h-2 rounded-full transition-all ${
                idx === slide
                  ? 'w-6 bg-emerald-700 dark:bg-emerald-500'
                  : 'w-2 bg-zinc-300 dark:bg-zinc-700'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Action Button */}
        <button
          id="onboarding-next-btn"
          onClick={handleNext}
          className="w-full py-3 px-4 bg-emerald-800 hover:bg-emerald-700 active:scale-98 text-white font-bold rounded-xl text-sm flex items-center justify-center gap-2 shadow-md transition-all"
        >
          <span>{slide === slides.length - 1 ? t.chooseLanguage : t.continueBtn}</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
