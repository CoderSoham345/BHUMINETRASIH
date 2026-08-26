import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';
import { Shield, User, Sparkles, KeyRound, Phone, ArrowRight, CheckCircle2 } from 'lucide-react';
import { TrustBadge } from '../common/TrustBadge';

export const LoginScreen: React.FC = () => {
  const { navigateTo, setRole, t } = useApp();
  const [mobileNumber, setMobileNumber] = useState('9876543210');
  const [otp, setOtp] = useState('123456');
  const [otpSent, setOtpSent] = useState(false);

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setOtpSent(true);
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    navigateTo('role_select');
  };

  const handleDemoRoleSelect = (role: UserRole) => {
    setRole(role);
    if (role === 'citizen') navigateTo('citizen_dashboard');
    else if (role === 'officer') navigateTo('officer_dashboard');
    else navigateTo('researcher_dashboard');
  };

  return (
    <div
      id="login-screen"
      className="flex-1 flex flex-col justify-between bg-white dark:bg-zinc-950 p-6 select-none"
    >
      {/* Top Branding Header */}
      <div className="pt-2 text-center">
        <div className="w-12 h-12 rounded-2xl bg-emerald-700 text-white mx-auto flex items-center justify-center mb-2.5 shadow-md">
          <Shield className="w-6 h-6" />
        </div>
        <h2 className="text-xl font-bold text-zinc-900 dark:text-white">
          {t.loginTitle}
        </h2>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
          {t.loginSubtitle}
        </p>
        <div className="mt-2 flex justify-center">
          <TrustBadge status="prototype_data" customText="SIH 2026 Prototype Login" />
        </div>
      </div>

      {/* Main Login Card / Form */}
      <div className="my-auto max-w-sm mx-auto w-full space-y-4 py-2">
        <form onSubmit={otpSent ? handleVerify : handleSendOtp} className="space-y-3">
          <div>
            <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
              {t.mobileOrEmail}
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                id="login-phone-input"
                type="text"
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                placeholder="Enter 10-digit mobile number"
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs sm:text-sm font-mono focus:ring-2 focus:ring-emerald-600 outline-none text-zinc-900 dark:text-zinc-100"
              />
            </div>
          </div>

          {otpSent && (
            <div className="animate-in fade-in duration-200">
              <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                {t.enterOtp}
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="login-otp-input"
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="6-digit OTP"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 text-xs sm:text-sm font-mono tracking-widest focus:ring-2 focus:ring-emerald-600 outline-none text-zinc-900 dark:text-zinc-100"
                />
              </div>
              <p className="text-[10px] text-emerald-600 dark:text-emerald-400 mt-1">
                ✓ Demo OTP pre-filled (123456)
              </p>
            </div>
          )}

          <button
            id="login-submit-btn"
            type="submit"
            className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs sm:text-sm shadow-md transition-all active:scale-98 flex items-center justify-center gap-1.5"
          >
            <span>{otpSent ? t.verifyAndEnter : t.sendOtp}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Divider */}
        <div className="relative flex py-2 items-center">
          <div className="flex-grow border-t border-zinc-200 dark:border-zinc-800" />
          <span className="flex-shrink mx-3 text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
            {t.demoLoginAs}
          </span>
          <div className="flex-grow border-t border-zinc-200 dark:border-zinc-800" />
        </div>

        {/* SIH One-Click Demo Mode Roles */}
        <div className="grid grid-cols-3 gap-2">
          <button
            id="demo-login-citizen"
            onClick={() => handleDemoRoleSelect('citizen')}
            className="p-2.5 rounded-xl border border-emerald-200 dark:border-emerald-800/60 bg-emerald-50/70 dark:bg-emerald-950/40 hover:bg-emerald-100 flex flex-col items-center text-center transition-all group"
          >
            <div className="w-8 h-8 rounded-lg bg-emerald-700 text-white flex items-center justify-center mb-1 shadow-xs group-hover:scale-105">
              <User className="w-4 h-4" />
            </div>
            <span className="text-[11px] font-bold text-emerald-900 dark:text-emerald-200">
              Citizen
            </span>
            <span className="text-[9px] text-emerald-700 dark:text-emerald-400">Services</span>
          </button>

          <button
            id="demo-login-officer"
            onClick={() => handleDemoRoleSelect('officer')}
            className="p-2.5 rounded-xl border border-blue-200 dark:border-blue-800/60 bg-blue-50/70 dark:bg-blue-950/40 hover:bg-blue-100 flex flex-col items-center text-center transition-all group"
          >
            <div className="w-8 h-8 rounded-lg bg-blue-800 text-white flex items-center justify-center mb-1 shadow-xs group-hover:scale-105">
              <Shield className="w-4 h-4" />
            </div>
            <span className="text-[11px] font-bold text-blue-900 dark:text-blue-200">
              Officer
            </span>
            <span className="text-[9px] text-blue-700 dark:text-blue-400">Govt Audit</span>
          </button>

          <button
            id="demo-login-researcher"
            onClick={() => handleDemoRoleSelect('researcher')}
            className="p-2.5 rounded-xl border border-purple-200 dark:border-purple-800/60 bg-purple-50/70 dark:bg-purple-950/40 hover:bg-purple-100 flex flex-col items-center text-center transition-all group"
          >
            <div className="w-8 h-8 rounded-lg bg-purple-800 text-white flex items-center justify-center mb-1 shadow-xs group-hover:scale-105">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="text-[11px] font-bold text-purple-900 dark:text-purple-200">
              Analyst
            </span>
            <span className="text-[9px] text-purple-700 dark:text-purple-400">Policy Lab</span>
          </button>
        </div>
      </div>

      {/* Footer Info */}
      <div className="pb-3 text-center">
        <p className="text-[10px] text-zinc-400 leading-tight">
          SIH 2026 Problem Statement SIH26019 • National Digital Platform for Evidence-Based Land Governance
        </p>
      </div>
    </div>
  );
};
