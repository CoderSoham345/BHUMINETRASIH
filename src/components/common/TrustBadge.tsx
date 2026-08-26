import React from 'react';
import { TrustStatus } from '../../types';
import { ShieldCheck, Sparkles, AlertTriangle, CheckCircle2, ShieldAlert } from 'lucide-react';

interface TrustBadgeProps {
  status: TrustStatus;
  customText?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const TrustBadge: React.FC<TrustBadgeProps> = ({
  status,
  customText,
  size = 'sm',
  className = '',
}) => {
  const sizeClasses = {
    sm: 'text-[11px] px-2 py-0.5 font-medium gap-1',
    md: 'text-xs px-2.5 py-1 font-semibold gap-1.5',
    lg: 'text-sm px-3 py-1.5 font-bold gap-2',
  };

  const iconSizes = {
    sm: 'w-3 h-3',
    md: 'w-3.5 h-3.5',
    lg: 'w-4 h-4',
  };

  switch (status) {
    case 'official_source':
      return (
        <span
          id={`trust-badge-official-${Math.random().toString(36).substring(7)}`}
          className={`inline-flex items-center rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-700/50 ${sizeClasses[size]} ${className}`}
        >
          <CheckCircle2 className={iconSizes[size]} />
          <span>{customText || '✓ OFFICIAL SOURCE'}</span>
        </span>
      );

    case 'integrity_verified':
      return (
        <span
          id={`trust-badge-verified-${Math.random().toString(36).substring(7)}`}
          className={`inline-flex items-center rounded-full bg-emerald-600 text-white shadow-xs font-semibold ${sizeClasses[size]} ${className}`}
        >
          <ShieldCheck className={iconSizes[size]} />
          <span>{customText || '✓ INTEGRITY VERIFIED'}</span>
        </span>
      );

    case 'ai_analysis':
      return (
        <span
          id={`trust-badge-ai-${Math.random().toString(36).substring(7)}`}
          className={`inline-flex items-center rounded-full bg-indigo-100 text-indigo-900 border border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800 ${sizeClasses[size]} ${className}`}
        >
          <Sparkles className={`${iconSizes[size]} text-indigo-600 dark:text-indigo-400`} />
          <span>{customText || '✦ AI ANALYSIS'}</span>
        </span>
      );

    case 'prototype_data':
      return (
        <span
          id={`trust-badge-prototype-${Math.random().toString(36).substring(7)}`}
          className={`inline-flex items-center rounded-full bg-amber-100 text-amber-900 border border-amber-300 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-700/50 ${sizeClasses[size]} ${className}`}
        >
          <AlertTriangle className={`${iconSizes[size]} text-amber-700 dark:text-amber-400`} />
          <span>{customText || '⚠ PROTOTYPE DATA'}</span>
        </span>
      );

    case 'modelled_scenario':
      return (
        <span
          id={`trust-badge-modelled-${Math.random().toString(36).substring(7)}`}
          className={`inline-flex items-center rounded-full bg-cyan-100 text-cyan-900 border border-cyan-300 dark:bg-cyan-950/60 dark:text-cyan-300 dark:border-cyan-800 ${sizeClasses[size]} ${className}`}
        >
          <AlertTriangle className={iconSizes[size]} />
          <span>{customText || '⚠ MODELLED SCENARIO'}</span>
        </span>
      );

    case 'needs_review':
      return (
        <span
          id={`trust-badge-review-${Math.random().toString(36).substring(7)}`}
          className={`inline-flex items-center rounded-full bg-orange-100 text-orange-900 border border-orange-300 dark:bg-orange-950/60 dark:text-orange-300 ${sizeClasses[size]} ${className}`}
        >
          <AlertTriangle className={iconSizes[size]} />
          <span>{customText || '⚠ NEEDS REVIEW'}</span>
        </span>
      );

    case 'integrity_mismatch':
      return (
        <span
          id={`trust-badge-mismatch-${Math.random().toString(36).substring(7)}`}
          className={`inline-flex items-center rounded-full bg-red-600 text-white font-bold animate-pulse shadow-sm ${sizeClasses[size]} ${className}`}
        >
          <ShieldAlert className={iconSizes[size]} />
          <span>{customText || '⚠ INTEGRITY MISMATCH'}</span>
        </span>
      );

    default:
      return null;
  }
};
