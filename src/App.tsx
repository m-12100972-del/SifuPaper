import { useCallback, useEffect, useMemo, useState } from 'react';import { Analytics } from '@vercel/analytics/react';

import {
  AlertTriangle,
  ArrowUp,
  BookOpen,
  CheckCircle2,
  Crown,
  ExternalLink,
  Lock,
  ShieldAlert,
  Sparkles,
  X,
} from 'lucide-react';
import {
  DAILY_VIEW_LIMIT,
  GUEST_PREVIEW_LIMIT,
  QUESTIONS_PER_PAGE,
  SPM_SUBJECTS,
  type FilterState,
  type Language,
  type Question,
  type UsageQuota,
  type UserProfile,
} from './types';
import { TRANSLATIONS } from './i18n/translations';
import { isSupabaseConfigured, supabase } from './lib/supabase';
import {
  deleteQuestion,
  fetchQuestions,
  getLocalSession,
  saveLocalSession,
} from './lib/storage';
import {
  consumeWorksheetExport,
  getUsageQuota,
  recordQuestionViews,
} from './lib/usageQuota';
import { Navbar } from './components/Navbar';
import { FilterBar } from './components/FilterBar';
import { QuestionCard } from './components/QuestionCard';
import { Pagination } from './components/Pagination';
import { FloatingWorksheetBar } from './components/FloatingWorksheetBar';
import { AiTutorDrawer } from './components/AiTutorDrawer';
import { AuthModal } from './components/AuthModal';
import { AdminQuestionModal } from './components/AdminQuestionModal';
import { WorksheetBuilder } from './components/WorksheetBuilder';

const INITIAL_FILTERS: FilterState = {
  subject: 'ALL',
  paper: 'ALL',
  year: 'ALL',
  search: '',
};

const WORKSHEET_STORAGE_KEY = 'sifupaper_worksheet_ids_v1';

const TOYYIBPAY_MONTHLY_URL = 'https://toyyibpay.com';
const TOYYIBPAY_SEASON_URL = 'https://toyyibpay.com';
const ADMIN_WHATSAPP = '60123456789';

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [viewMode, setViewMode] = useState<'bank' | 'worksheet'>('bank');
  const [user, setUser] = useState<UserProfile | null>(null);
  const [authReady, setAuthReady] = useState(false);

  const [allQuestions, setAllQuestions] = useState<Question[]>([]);
  const [loadingQuestions, setLoadingQuestions] = useState(true);
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);
  const [currentPage, setCurrentPage] = useState(1);

  const [selectedIds, setSelectedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(WORKSHEET_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [quota, setQuota] = useState<UsageQuota | null>(null);
  const [viewLimitBlocked, setViewLimitBlocked] = useState(false);

  const [aiQuestion, setAiQuestion] = useState<Question | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [proModalOpen, setProModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'season'>('season');
  const [toast, setToast] = useState<{
    message: string;
    tone: 'warning' | 'info' | 'success';
  } | null>(null);

  const t = TRANSLATIONS[language];
  const isProUser = Boolean(user?.is_pro || user?.role === 'admin');

  const showToast = useCallback(
    (message: string, tone: 'warning' | 'info' | 'success' = 'info') => {
      setToast({ message, tone });
      window.setTimeout(() => {
        setToast((prev) => (prev?.message === message ? null : prev));
      }, 3600);
    },
    []
  );

  useEffect(() => {
    try {
      localStorage.setItem(WORKSHEET_STORAGE_KEY, JSON.stringify(selectedIds));
    } catch {
      // ignore
    }
  }, [selectedIds]);

  useEffect(() => {
    let active = true;

    async function initAuth() {
      if (isSupabaseConfigured && supabase) {
        const client = supabase;
        const { data } = await client.auth.getSession();
        const sessionUser = data.session?.user;
        if (sessionUser && active) {
          const { data: profileRow } = await client
            .from('profiles')
            .select('role, full_name, is_pro')
            .eq('id', sessionUser.id)
            .single();
          setUser({
            id: sessionUser.id,
            email: sessionUser.email || '',
            role: (profileRow?.role as UserProfile['role']) || 'student',
            full_name: profileRow?.full_name || undefined,
            is_pro: Boolean(profileRow?.is_pro),
          });
        }
        if (active) setAuthReady(true);

        const { data: listener } = client.auth.onAuthStateChange(
          async (_event, session) => {
            if (!session?.user) {
              setUser(null);
              return;
            }
            const { data: profileRow } = await client
              .from('profiles')
              .select('role, full_name, is_pro')
              .eq('id', session.user.id)
              .single();
            setUser({
              id: session.user.id,
              email: session.user.email || '',
              role: (profileRow?.role as UserProfile['role']) || 'student',
              full_name: profileRow?.full_name || undefined,
              is_pro: Boolean(profileRow?.is_pro),
            });
          }
        );

        return () => listener.subscription.unsubscribe();
      } else {
        const localUser = getLocalSession();
        if (active) {
          setUser(localUser);
          setAuthReady(true);
        }
      }
      return undefined;
    }

    const cleanupPromise = initAuth();
    return () => {
      active = false;
      void cleanupPromise.then((fn) => fn?.());
    };
  }, []);

  const loadQuestions = useCallback(async () => {
    setLoadingQuestions(true);
    try {
      const list = await fetchQuestions();
      setAllQuestions(list);
    } finally {
      setLoadingQuestions(false);
    }
  }, []);

  useEffect(() => {
    if (!authReady) return;
    void loadQuestions();
  }, [authReady, user?.id, loadQuestions]);

  useEffect(() => {
    if (!user) {
      setQuota(null);
      setViewLimitBlocked(false);
      return;
    }
    if (isProUser) {
      setViewLimitBlocked(false);
      return;
    }
    const current = getUsageQuota(user.id);
    setQuota(current);
    setViewLimitBlocked(current.views >= DAILY_VIEW_LIMIT);
  }, [user, isProUser]);

  const accessibleQuestions = useMemo(() => {
    if (user) return allQuestions;
    const previews = allQuestions.filter((q) => q.is_preview);
    if (previews.length >= GUEST_PREVIEW_LIMIT) {
      return previews.slice(0, GUEST_PREVIEW_LIMIT);
    }
    return allQuestions.slice(0, GUEST_PREVIEW_LIMIT);
  }, [allQuestions, user]);

  const filteredQuestions = useMemo(() => {
    const query = filters.search.trim().toLowerCase();
    return accessibleQuestions.filter((q) => {
      if (filters.subject !== 'ALL' && q.subject !== filters.subject) return false;
      if (filters.paper !== 'ALL' && q.paper !== filters.paper) return false;
      if (filters.year !== 'ALL' && q.year !== filters.year) return false;
      if (query) {
        const haystack = [
          q.code,
          q.subject,
          q.topic,
          q.year,
          q.paper,
          q.question_bm,
          q.question_en,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });
  }, [accessibleQuestions, filters]);

  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredQuestions.length / QUESTIONS_PER_PAGE)
  );
  const safePage = Math.min(currentPage, totalPages);

  const pageQuestions = useMemo(() => {
    const start = (safePage - 1) * QUESTIONS_PER_PAGE;
    return filteredQuestions.slice(start, start + QUESTIONS_PER_PAGE);
  }, [filteredQuestions, safePage]);

  useEffect(() => {
    if (!user || isProUser || viewMode !== 'bank' || pageQuestions.length === 0) return;
    const ids = pageQuestions.map((q) => q.id);
    const { quota: updated, allowed } = recordQuestionViews(user.id, ids);
    setQuota(updated);
    setViewLimitBlocked(!allowed);
  }, [user, isProUser, viewMode, pageQuestions]);

  const selectedQuestions = useMemo(() => {
    const byId = new Map(allQuestions.map((q) => [q.id, q]));
    return selectedIds
      .map((id) => byId.get(id))
      .filter((q): q is Question => Boolean(q));
  }, [allQuestions, selectedIds]);

  const totalWorksheetMarks = useMemo(
    () => selectedQuestions.reduce((sum, q) => sum + q.marks, 0),
    [selectedQuestions]
  );

  const selectedIdSet = useMemo(() => new Set(selectedIds), [selectedIds]);

  const handleToggleSelect = (question: Question) => {
    setSelectedIds((prev) =>
      prev.includes(question.id)
        ? prev.filter((id) => id !== question.id)
        : [...prev, question.id]
    );
  };

  const handleMoveUp = (index: number) => {
    if (index <= 0) return;
    setSelectedIds((prev) => {
      const next = [...prev];
      [next[index - 1], next[index]] = [next[index], next[index - 1]];
      return next;
    });
  };

  const handleMoveDown = (index: number) => {
    setSelectedIds((prev) => {
      if (index >= prev.length - 1) return prev;
      const next = [...prev];
      [next[index], next[index + 1]] = [next[index + 1], next[index]];
      return next;
    });
  };

  const handleRemoveFromWorksheet = (questionId: string) => {
    setSelectedIds((prev) => prev.filter((id) => id !== questionId));
  };

  const handlePrintExport = async (): Promise<boolean> => {
    if (!user) {
      showToast(t.answerLockedHint, 'info');
      setAuthModalOpen(true);
      return false;
    }
    if (isProUser) {
      return true;
    }
    const result = await consumeWorksheetExport(user.id);
    setQuota(result.quota);
    if (!result.allowed) {
      showToast(t.exportLimitToast, 'warning');
      setProModalOpen(true);
      return false;
    }
    return true;
  };

  const handleSignOut = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    } else {
      saveLocalSession(null);
    }
    setUser(null);
    setAdminModalOpen(false);
    showToast(
      language === 'bm' ? 'Anda telah log keluar.' : 'Signed out successfully.',
      'info'
    );
  };

  const handleDeleteQuestion = async (question: Question) => {
    if (user?.role !== 'admin') return;
    if (!window.confirm(t.deleteQuestionConfirm)) return;
    try {
      await deleteQuestion(question.id);
      setAllQuestions((prev) => prev.filter((q) => q.id !== question.id));
      setSelectedIds((prev) => prev.filter((id) => id !== question.id));
      showToast(
        language === 'bm' ? 'Soalan dipadam.' : 'Question deleted.',
        'success'
      );
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : 'Delete failed.',
        'warning'
      );
    }
  };

  const handleQuestionsAdded = (added: Question[]) => {
    setAllQuestions((prev) => {
      const incomingIds = new Set(added.map((q) => q.id));
      const incomingCodes = new Set(added.map((q) => q.code));
      const existing = prev.filter(
        (q) => !incomingIds.has(q.id) && !incomingCodes.has(q.code)
      );
      return [...added, ...existing];
    });
    setCurrentPage(1);
    showToast(
      added.length === 1
        ? t.adminSavedSuccess
        : t.adminImportSuccess(added.length),
      'success'
    );
  };

  const whatsappReceiptUrl = useMemo(() => {
    const planLabel =
      selectedPlan === 'monthly'
        ? 'SifuPaper Pro Monthly (RM10)'
        : 'SifuPaper Pro SPM 2026 Pass (RM49)';
    const msg = encodeURIComponent(
      'Hi SifuPaper Admin! Saya telah membuat bayaran untuk ' +
        planLabel +
        '. Email akaun: ' +
        (user?.email || '(Sila isi email anda)')
    );
    return 'https://wa.me' + ADMIN_WHATSAPP + '?text=' + msg;
  }, [selectedPlan, user?.email]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar
        language={language}
        onLanguageChange={setLanguage}
        user={user}
        worksheetCount={selectedQuestions.length}
        onOpenWorksheet={() => setViewMode('worksheet')}
        onOpenAuth={() => setAuthModalOpen(true)}
        onSignOut={() => void handleSignOut()}
        onOpenAdmin={() => setAdminModalOpen(true)}
        onGoHome={() => setViewMode('bank')}
        quota={quota}
        isSupabaseConnected={isSupabaseConfigured}
        t={t}
      />

      {viewMode === 'worksheet' ? (
        <WorksheetBuilder
          questions={selectedQuestions}
          language={language}
          user={user}
          quota={quota}
          onBack={() => setViewMode('bank')}
          onMoveUp={handleMoveUp}
          onMoveDown={handleMoveDown}
          onRemove={handleRemoveFromWorksheet}
          onPrintExport={handlePrintExport}
          t={t}
        />
      ) : (
        <main className="mx-auto max-w-7xl px-4 pb-28 pt-6 sm:px-6">
          {/* Compact Academic Hero */}
          <section className="no-print mb-5 overflow-hidden rounded-3xl border border-brand-200/80 bg-gradient-to-br from-brand-800 via-brand-700 to-brand-600 px-6 py-7 text-white shadow-lg sm:px-8 sm:py-8">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <div className="mb-2.5 flex flex-wrap items-center gap-2">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-brand-50 backdrop-blur-sm">
                    <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                    <span>
                      KSSM 2021–2025 &bull; {SPM_SUBJECTS.length} Official Subjects
                    </span>
                  </div>

                  {isProUser ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3 py-1 text-xs font-extrabold text-amber-950 shadow-sm">
                      <Crown className="h-3.5 w-3.5" />
                      <span>SIFUPAPER PRO ACTIVE</span>
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setProModalOpen(true)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3.5 py-1 text-xs font-extrabold text-amber-950 shadow-sm transition hover:bg-amber-300"
                    >
                      <Crown className="h-3.5 w-3.5" />
                      <span>
                        {language === 'bm'
                          ? 'Naik Taraf ke Pro (RM10/bln)'
                          : 'Upgrade to Pro (RM10/mo)'}
                      </span>
                    </button>
                  )}
                </div>

                <h1 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                  {t.heroTitle}
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-brand-100">
                  {t.heroSubtitle}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2.5 sm:gap-3 lg:min-w-[300px]">
                <div className="rounded-2xl bg-white/10 p-3 text-center backdrop-blur-sm">
                  <div className="font-display text-xl font-extrabold sm:text-2xl">
                    {SPM_SUBJECTS.length}
                  </div>
                  <div className="text-[10px] font-semibold uppercase tracking-wide text-brand-100">
                    Subjects
                  </div>
                </div>
                <div className="rounded-2xl bg-white/10 p-3 text-center backdrop-blur-sm">
                  <div className="font-display text-xl font-extrabold sm:text-2xl">
                    {user ? allQuestions.length : '1,000+'}
                  </div>
                  <div className="text-[10px] font-semibold uppercase tracking-wide text-brand-100">
                    {user ? 'Loaded' : 'Questions'}
                  </div>
                </div>
                <div className="rounded-2xl bg-white/10 p-3 text-center backdrop-blur-sm">
                  <div className="font-display text-xl font-extrabold sm:text-2xl">
                    A4
                  </div>
                  <div className="text-[10px] font-semibold uppercase tracking-wide text-brand-100">
                    PDF Export
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Guest Preview Limit Banner */}
          {!user && (
            <div className="no-print mb-5 flex flex-col items-start justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                  <Lock className="h-4 w-4" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-amber-950">
                    {t.guestBannerTitle}
                  </h2>
                  <p className="mt-0.5 text-xs text-amber-900/80">
                    {t.guestBannerDesc}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setAuthModalOpen(true)}
                className="shrink-0 rounded-xl bg-amber-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-amber-700"
              >
                {t.guestBannerCta}
              </button>
            </div>
          )}

          {/* Smart Filter Bar */}
          <FilterBar
            filters={filters}
            onChange={setFilters}
            onReset={() => setFilters(INITIAL_FILTERS)}
            language={language}
            t={t}
          />

          {/* Results Summary Header */}
          <div className="no-print mt-5 mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
              <BookOpen className="h-4 w-4 text-brand-600" />
              <span>{t.totalQuestionsFound(filteredQuestions.length)}</span>
              {totalPages > 1 && (
                <span className="rounded-full bg-slate-200/80 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                  {t.pageOf(safePage, totalPages)}
                </span>
              )}
            </div>
            <div className="text-[11px] font-medium text-slate-500">
              Anti-scraping protected &bull; Right-click &amp; bulk copy disabled
            </div>
          </div>

          {/* Daily View Limit Gate */}
          {viewLimitBlocked && !isProUser ? (
            <div className="rounded-2xl border border-red-200 bg-white px-6 py-14 text-center shadow-card">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-red-600">
                <ShieldAlert className="h-6 w-6" />
              </div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                {t.viewLimitTitle}
              </h2>
              <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-600">
                {t.viewLimitDesc}
              </p>
              <button
                type="button"
                onClick={() => setProModalOpen(true)}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-extrabold text-amber-950 shadow-sm transition hover:bg-amber-400"
              >
                <Crown className="h-4 w-4" />
                <span>Unlock Unlimited Views with SifuPaper Pro</span>
              </button>
            </div>
          ) : loadingQuestions ? (
            <div className="space-y-4">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-44 animate-pulse rounded-2xl border border-slate-200 bg-white p-6"
                >
                  <div className="mb-3 flex gap-2">
                    <div className="h-5 w-28 rounded-full bg-slate-200" />
                    <div className="h-5 w-16 rounded-full bg-slate-100" />
                  </div>
                  <div className="h-20 w-full rounded-xl bg-slate-100" />
                </div>
              ))}
            </div>
          ) : pageQuestions.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
              <h2 className="font-display text-lg font-bold text-slate-900">
                {t.noQuestionsTitle}
              </h2>
              <p className="mt-1 text-sm text-slate-500">{t.noQuestionsDesc}</p>
            </div>
          ) : (
            <div className="space-y-4">
              {pageQuestions.map((question, idx) => (
                <QuestionCard
                  key={question.id}
                  question={question}
                  displayIndex={(safePage - 1) * QUESTIONS_PER_PAGE + idx + 1}
                  language={language}
                  isSelected={selectedIdSet.has(question.id)}
                  isAuthenticated={Boolean(user)}
                  isAdmin={user?.role === 'admin'}
                  onToggleSelect={handleToggleSelect}
                  onAskAiTutor={(q) => setAiQuestion(q)}
                  onRequireAuth={() => setAuthModalOpen(true)}
                  onCopyBlocked={() => showToast(t.copyBlockedToast, 'warning')}
                  onDelete={(q) => void handleDeleteQuestion(q)}
                  t={t}
                />
              ))}
            </div>
          )}

          {/* Pagination */}
          {(!viewLimitBlocked || isProUser) && !loadingQuestions && (
            <Pagination
              currentPage={safePage}
              totalPages={totalPages}
              totalItems={filteredQuestions.length}
              pageSize={QUESTIONS_PER_PAGE}
              onPageChange={(page) => {
                setCurrentPage(page);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              t={t}
            />
          )}

          {/* Subtle Footer */}
          <footer className="no-print mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 text-xs text-slate-500">
            <p>
              &copy; {new Date().getFullYear()} <strong>SifuPaper</strong> &mdash;
              Malaysian SPM (KSSM) Question Bank, AI Tutor &amp; Worksheet Generator.
            </p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1 font-semibold text-brand-700 hover:underline"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>{t.backToTop}</span>
            </button>
          </footer>
        </main>
      )}

      {/* Floating Bottom Worksheet Bar */}
      {viewMode === 'bank' && (
        <FloatingWorksheetBar
          count={selectedQuestions.length}
          totalMarks={totalWorksheetMarks}
          onOpenPreview={() => setViewMode('worksheet')}
          onClear={() => setSelectedIds([])}
          t={t}
        />
      )}

      {/* Slide-over AI Tutor Drawer */}
      <AiTutorDrawer
        question={aiQuestion}
        language={language}
        onClose={() => setAiQuestion(null)}
        t={t}
      />

      {/* Sign In / Sign Up Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onAuthenticated={(profile) => {
          setUser(profile);
          showToast(
            language === 'bm'
              ? 'Selamat datang, ' + profile.email
              : 'Welcome, ' + profile.email,
            'success'
          );
        }}
        t={t}
      />

      {/* Admin Question Manager Modal */}
      {user?.role === 'admin' && (
        <AdminQuestionModal
          isOpen={adminModalOpen}
          onClose={() => setAdminModalOpen(false)}
          onQuestionsAdded={handleQuestionsAdded}
          t={t}
        />
      )}

      {/* SifuPaper Pro Upgrade Modal */}
      {proModalOpen && (
        <div className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl">
            <div className="bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-400 px-6 py-5 text-amber-950">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Crown className="h-6 w-6" />
                  <h2 className="font-display text-xl font-extrabold">
                    SifuPaper Pro
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setProModalOpen(false)}
                  className="rounded-full bg-amber-950/10 p-1.5 text-amber-950 hover:bg-amber-950/20"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-1 text-xs font-semibold text-amber-950/85">
                {language === 'bm'
                  ? 'Buka akses tanpa had kepada 1,000+ Soalan SPM KSSM, Tutor AI & Eksport PDF A4'
                  : 'Unlock unlimited access to 1,000+ SPM KSSM Questions, AI Tutor & A4 PDF Exports'}
              </p>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setSelectedPlan('monthly')}
                  className={`rounded-2xl border-2 p-4 text-left transition ${
                    selectedPlan === 'monthly'
                      ? 'border-amber-500 bg-amber-50/60'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="text-xs font-bold uppercase text-slate-500">
                    Monthly Plan
                  </div>
                  <div className="mt-1 font-display text-2xl font-extrabold text-slate-900">
                    RM10{' '}
                    <span className="text-xs font-medium text-slate-500">
                      / bulan
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600">
                    Sesuai untuk ulang kaji bulanan &amp; ujian percubaan.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedPlan('season')}
                  className={`relative rounded-2xl border-2 p-4 text-left transition ${
                    selectedPlan === 'season'
                      ? 'border-amber-500 bg-amber-50/60'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <span className="absolute right-3 top-3 rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-bold text-white">
                    JIMAT 50%
                  </span>
                  <div className="text-xs font-bold uppercase text-amber-700">
                    SPM 2026 Season Pass
                  </div>
                  <div className="mt-1 font-display text-2xl font-extrabold text-slate-900">
                    RM49{' '}
                    <span className="text-xs font-medium text-slate-500">
                      / sekali bayar
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600">
                    Akses penuh sehingga tamat peperiksaan SPM 2026!
                  </p>
                </button>
              </div>

              <ul className="mt-5 space-y-2 text-xs font-medium text-slate-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  <span>
                    Unlimited Step-by-Step AI Tutor (BM, English &amp; Tamil)
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  <span>
                    Unlimited A4 Exam Worksheet PDF Exports (Pelajar &amp; Guru)
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  <span>Tiada had tontonan harian (Unlimited Daily Views)</span>
                </li>
              </ul>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                <a
                  href={
                    selectedPlan === 'monthly'
                      ? TOYYIBPAY_MONTHLY_URL
                      : TOYYIBPAY_SEASON_URL
                  }
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand-700 px-4 py-3 text-xs font-extrabold text-white shadow-sm transition hover:bg-brand-800"
                >
                  <span>
                    Pay via FPX / DuitNow (
                    {selectedPlan === 'monthly' ? 'RM10' : 'RM49'})
                  </span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <a
                  href={whatsappReceiptUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-800 transition hover:bg-emerald-100"
                >
                  <span>Hantar Resit WhatsApp</span>
                </a>
              </div>
              <p className="mt-2.5 text-center text-[11px] text-slate-500">
                Akaun Pro diaktifkan dalam masa 5 minit selepas pengesahan resit.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="no-print fixed bottom-24 right-4 z-[60] max-w-sm">
          <div
            className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs font-semibold shadow-lg ${
              toast.tone === 'warning'
                ? 'border-amber-300 bg-amber-50 text-amber-950'
                : toast.tone === 'success'
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                  : 'border-brand-200 bg-brand-50 text-brand-900'
            }`}
          >
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{toast.message}</span>
          </div>
        </div>
      )}
      import { Analytics } from '@vercel/analytics/react';

    </div>
  );
}
