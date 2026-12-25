import React from 'react';
import {
  BookOpenCheck,
  FileSpreadsheet,
  LogIn,
  LogOut,
  Plus,
  ShieldCheck,
  Eye,
  Printer,
} from 'lucide-react';
import {
  DAILY_EXPORT_LIMIT,
  DAILY_VIEW_LIMIT,
  type Language,
  type UsageQuota,
  type UserProfile,
} from '../types';
import type { Translations } from '../i18n/translations';

interface NavbarProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  user: UserProfile | null;
  worksheetCount: number;
  onOpenWorksheet: () => void;
  onOpenAuth: () => void;
  onSignOut: () => void;
  onOpenAdmin: () => void;
  onGoHome: () => void;
  quota: UsageQuota | null;
  isSupabaseConnected: boolean;
  t: Translations;
}

export const Navbar: React.FC<NavbarProps> = ({
  language,
  onLanguageChange,
  user,
  worksheetCount,
  onOpenWorksheet,
  onOpenAuth,
  onSignOut,
  onOpenAdmin,
  onGoHome,
  quota,
  isSupabaseConnected,
  t,
}) => {
  const isAdmin = user?.role === 'admin';

  return (
    <header className="no-print sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Brand */}
        <button
          type="button"
          onClick={onGoHome}
          className="group flex items-center gap-2.5 text-left focus:outline-none"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-700 to-brand-500 text-white shadow-sm transition-transform group-hover:scale-105">
            <BookOpenCheck className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-2">
              <span className="font-display text-xl font-extrabold tracking-tight text-slate-900">
                Sifu<span className="text-brand-600">Paper</span>
              </span>
              <span className="hidden rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-brand-700 ring-1 ring-brand-200 sm:inline-flex">
                SPM KSSM
              </span>
            </div>
            <p className="hidden text-[11px] font-medium text-slate-500 sm:block">
              {t.brandTagline}
            </p>
          </div>
        </button>

        {/* Right Controls */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
          {/* Connection status subtle indicator */}
          <span
            title={isSupabaseConnected ? t.supabaseConnectedBadge : t.localPreviewBadge}
            className={`hidden items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium ring-1 lg:inline-flex ${
              isSupabaseConnected
                ? 'bg-emerald-50 text-emerald-700 ring-emerald-200'
                : 'bg-slate-100 text-slate-600 ring-slate-200'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isSupabaseConnected ? 'bg-emerald-500' : 'bg-amber-500'
              }`}
            />
            {isSupabaseConnected ? 'Supabase' : 'Local Preview'}
          </span>

          {/* Usage Quota pill for logged-in users */}
          {user && quota && (
            <div
              className="hidden items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-medium text-slate-600 xl:flex"
              title={`${t.dailyViewsLabel}: ${quota.views}/${DAILY_VIEW_LIMIT} • ${t.dailyExportsLabel}: ${quota.exports}/${DAILY_EXPORT_LIMIT}`}
            >
              <span className="inline-flex items-center gap-1">
                <Eye className="h-3.5 w-3.5 text-brand-600" />
                {quota.views}/{DAILY_VIEW_LIMIT}
              </span>
              <span className="text-slate-300">|</span>
              <span className="inline-flex items-center gap-1">
                <Printer className="h-3.5 w-3.5 text-brand-600" />
                {quota.exports}/{DAILY_EXPORT_LIMIT}
              </span>
            </div>
          )}

          {/* Prominent BM | EN Language Toggle Pill */}
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center rounded-full border border-brand-200 bg-brand-50/70 p-0.5 shadow-inner"
          >
            <button
              type="button"
              onClick={() => onLanguageChange('bm')}
              className={`rounded-full px-3 py-1 text-xs font-bold transition-all ${
                language === 'bm'
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'text-brand-800 hover:bg-brand-100/70'
              }`}
            >
              BM
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              className={`rounded-full px-3 py-1 text-xs font-bold transition-all ${
                language === 'en'
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'text-brand-800 hover:bg-brand-100/70'
              }`}
            >
              EN
            </button>
          </div>

          {/* Admin-only + Add Question button */}
          {isAdmin && (
            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-slate-800"
            >
              <Plus className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{t.addQuestion}</span>
            </button>
          )}

          {/* Worksheet Cart Badge Button */}
          <button
            type="button"
            onClick={onOpenWorksheet}
            className="relative inline-flex items-center gap-1.5 rounded-lg border border-brand-200 bg-white px-3 py-2 text-xs font-semibold text-brand-700 shadow-sm transition hover:border-brand-300 hover:bg-brand-50"
          >
            <FileSpreadsheet className="h-4 w-4" />
            <span className="hidden sm:inline">{t.worksheetCart}</span>
            <span
              className={`inline-flex min-w-[1.25rem] items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-bold ${
                worksheetCount > 0
                  ? 'bg-brand-600 text-white'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              {worksheetCount}
            </span>
          </button>

          {/* Auth Controls */}
          {user ? (
            <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 pl-2.5 pr-1 py-1">
              <div className="flex flex-col text-right leading-tight">
                <span className="max-w-[140px] truncate text-xs font-semibold text-slate-800 sm:max-w-[180px]">
                  {user.email}
                </span>
                <span className="inline-flex items-center justify-end gap-1 text-[10px] font-semibold uppercase tracking-wide text-brand-700">
                  {isAdmin && <ShieldCheck className="h-3 w-3 text-amber-600" />}
                  {isAdmin
                    ? t.roleAdmin
                    : user.role === 'teacher'
                      ? t.roleTeacher
                      : t.roleStudent}
                </span>
              </div>
              <button
                type="button"
                onClick={onSignOut}
                title={t.signOut}
                className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden md:inline">{t.signOut}</span>
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-brand-700"
            >
              <LogIn className="h-3.5 w-3.5" />
              <span>
                {t.signIn} / {t.signUp}
              </span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
