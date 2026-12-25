import React, { useState } from 'react';
import { BookOpenCheck, Loader2, Shield, UserCheck, X } from 'lucide-react';
import type { UserProfile } from '../types';
import type { Translations } from '../i18n/translations';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import { localSignIn, localSignUp } from '../lib/storage';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthenticated: (profile: UserProfile) => void;
  t: Translations;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onAuthenticated,
  t,
}) => {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotice(null);
    setLoading(true);

    try {
      if (isSupabaseConfigured && supabase) {
        if (mode === 'signin') {
          const { data, error: signInErr } = await supabase.auth.signInWithPassword({
            email: email.trim(),
            password,
          });
          if (signInErr) throw signInErr;
          if (data.user) {
            const { data: profileRow } = await supabase
              .from('profiles')
              .select('role, full_name')
              .eq('id', data.user.id)
              .single();
            onAuthenticated({
              id: data.user.id,
              email: data.user.email || email.trim(),
              role: (profileRow?.role as UserProfile['role']) || 'student',
              full_name: profileRow?.full_name || undefined,
            });
            onClose();
          }
        } else {
          const { data, error: signUpErr } = await supabase.auth.signUp({
            email: email.trim(),
            password,
            options: { data: { full_name: fullName.trim() } },
          });
          if (signUpErr) throw signUpErr;
          if (data.session && data.user) {
            onAuthenticated({
              id: data.user.id,
              email: data.user.email || email.trim(),
              role: 'student',
              full_name: fullName.trim() || undefined,
            });
            onClose();
          } else {
            setNotice('Account created! Please check your email to confirm your signup.');
          }
        }
      } else {
        const profile =
          mode === 'signin'
            ? localSignIn(email, password)
            : localSignUp(email, password, fullName);
        onAuthenticated(profile);
        onClose();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickDemo = (demoEmail: string, demoPassword: string) => {
    setError(null);
    setNotice(null);
    try {
      const profile = localSignIn(demoEmail, demoPassword);
      onAuthenticated(profile);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Demo login failed.');
    }
  };

  return (
    <div className="no-print fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div
        role="dialog"
        aria-modal="true"
        className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between bg-gradient-to-br from-brand-700 to-brand-600 px-6 py-5 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
              <BookOpenCheck className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold">
                {mode === 'signin' ? t.authTitleSignIn : t.authTitleSignUp}
              </h2>
              <p className="text-xs text-brand-100">
                {isSupabaseConfigured ? t.supabaseConnectedBadge : t.localPreviewBadge}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.authClose}
            className="rounded-lg p-1 text-brand-100 transition hover:bg-white/15 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          {/* Quick Demo Accounts (only in Local Preview Mode) */}
          {!isSupabaseConfigured && (
            <div className="mb-5 rounded-xl border border-brand-200 bg-brand-50/70 p-3.5">
              <p className="mb-2.5 text-[11px] font-medium leading-relaxed text-brand-900">
                {t.authDemoHint}
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleQuickDemo('student@sifupaper.my', 'student123')}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-brand-200 bg-white px-3 py-2 text-xs font-bold text-brand-700 shadow-sm transition hover:bg-brand-50"
                >
                  <UserCheck className="h-3.5 w-3.5" />
                  <span>{t.authQuickStudent}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickDemo('admin@sifupaper.my', 'admin123')}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-bold text-amber-900 shadow-sm transition hover:bg-amber-100"
                >
                  <Shield className="h-3.5 w-3.5" />
                  <span>{t.authQuickAdmin}</span>
                </button>
              </div>
              <div className="mt-2 flex justify-between px-1 font-mono text-[10px] text-slate-500">
                <span>student@sifupaper.my</span>
                <span>admin@sifupaper.my</span>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3.5">
            {mode === 'signup' && (
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  {t.authFullNameLabel}
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                  placeholder="Nur Aisyah binti Ahmad"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                />
              </div>
            )}

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                {t.authEmailLabel}
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="name@school.edu.my"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                {t.authPasswordLabel}
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
              />
            </div>

            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                {error}
              </div>
            )}
            {notice && (
              <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700">
                {notice}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-brand-700 disabled:opacity-60"
            >
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>{mode === 'signin' ? t.signIn : t.signUp}</span>
            </button>
          </form>

          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={() => {
                setMode(mode === 'signin' ? 'signup' : 'signin');
                setError(null);
                setNotice(null);
              }}
              className="text-xs font-semibold text-brand-700 hover:underline"
            >
              {mode === 'signin' ? t.authSwitchToSignUp : t.authSwitchToSignIn}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
