import React, { useEffect, useRef, useState } from 'react';
import { Bot, Loader2, Send, ShieldCheck, Sparkles, X } from 'lucide-react';
import {
  SUBJECT_DISPLAY_LABELS,
  isTamilSubject,
  type AiChatMessage,
  type Language,
  type Question,
} from '../types';
import type { Translations } from '../i18n/translations';
import { MathText } from './MathText';

interface AiTutorDrawerProps {
  question: Question | null;
  language: Language;
  onClose: () => void;
  t: Translations;
}

export const AiTutorDrawer: React.FC<AiTutorDrawerProps> = ({
  question,
  language,
  onClose,
  t,
}) => {
  const [messages, setMessages] = useState<AiChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [provider, setProvider] = useState<string>('local-fallback');
  const endRef = useRef<HTMLDivElement>(null);

  const isTamil = question ? isTamilSubject(question.subject) : false;

  useEffect(() => {
    if (!question) return;
    setMessages([]);
    setInput('');
    setError(null);
    // Automatically request initial step-by-step SPM guidance via secure server endpoint
    void sendPrompt(
      language === 'bm'
        ? 'Bantu saya memahami soalan SPM ini langkah demi langkah.'
        : 'Walk me through how to approach this SPM question step by step.',
      true
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [question?.id]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  if (!question) return null;

  const meta = SUBJECT_DISPLAY_LABELS[question.subject];
  const questionText = isTamil
    ? question.question_bm
    : language === 'bm'
      ? question.question_bm
      : question.question_en || question.question_bm;

  const answerText = isTamil
    ? question.answer_scheme
    : language === 'bm'
      ? question.answer_scheme
      : question.answer_scheme_en || question.answer_scheme;

  async function sendPrompt(promptText: string, isInitial = false) {
    if (!question) return;
    const trimmed = promptText.trim();
    if (!trimmed) return;

    setError(null);
    const nowTime = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });

    const nextHistory: AiChatMessage[] = isInitial
      ? []
      : [...messages, { role: 'user', text: trimmed, timestamp: nowTime }];

    if (!isInitial) {
      setMessages(nextHistory);
      setInput('');
    }
    setLoading(true);

    try {
      const response = await fetch('/api/ai-tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: {
            code: question.code,
            subject: question.subject,
            paper: question.paper,
            year: question.year,
            topic: question.topic,
            marks: question.marks,
            content: questionText,
            answerScheme: answerText,
          },
          userPrompt: trimmed,
          language,
          history: nextHistory.map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      if (!response.ok) {
        throw new Error(`Server returned HTTP ${response.status}`);
      }
      const data = (await response.json()) as {
        reply?: string;
        provider?: string;
        error?: string;
      };
      if (data.error) throw new Error(data.error);

      setProvider(data.provider || 'local-fallback');
      setMessages([
        ...nextHistory,
        {
          role: 'assistant',
          text: data.reply || 'No guidance returned.',
          provider: data.provider,
          timestamp: new Date().toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          }),
        },
      ]);
    } catch {
      // Graceful client message if preview runs as static build without serverless route
      setProvider('local-fallback');
      setMessages([
        ...nextHistory,
        {
          role: 'assistant',
          provider: 'local-fallback',
          timestamp: new Date().toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          }),
          text:
            language === 'bm'
              ? `### Panduan SPM — ${question.subject} (${question.marks} markah)\n\nKenal pasti kata tugas utama dalam topik **${question.topic}**.\n\n- Tunjukkan setiap langkah pengiraan atau fakta + huraian + contoh dengan jelas.\n- Semak unit akhir, tanda positif/negatif, dan pembundaran mengikut piawaian SPM.\n\n> *Sambungkan titik akhir pelayan \`/api/ai-tutor\` (dalam persekitaran dev Vite atau deployment Vercel) untuk jawapan AI masa nyata. Tiada kunci API didedahkan di bahagian klien.*`
              : `### SPM Guidance — ${question.subject} (${question.marks} marks)\n\nIdentify the key command word tied to **${question.topic}**.\n\n- Show every method step (for M1/K1 marks) or structure your answer as **Point + Explanation + Example**.\n- Verify final units, signs, and significant figures to meet SPM marking standards.\n\n> *Deploy the server-side \`/api/ai-tutor\` route (active automatically in Vite dev server or Vercel) for live AI responses. Zero API keys are exposed client-side.*`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;
    void sendPrompt(input);
  };

  return (
    <div className="no-print fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
      />

      {/* Slide-over Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={t.aiTutorTitle}
        className="relative z-10 flex h-full w-full max-w-lg flex-col bg-white shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 bg-gradient-to-r from-brand-700 to-brand-600 px-5 py-4 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-base font-bold leading-tight">
                {t.aiTutorTitle}
              </h2>
              <p className="mt-0.5 flex items-center gap-1 text-[11px] text-brand-100">
                <ShieldCheck className="h-3.5 w-3.5" />
                {provider === 'local-fallback'
                  ? t.aiTutorProviderLocal
                  : `${t.aiTutorProviderLive} (${provider})`}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-brand-100 transition hover:bg-white/15 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Question Context Summary */}
        <div className="border-b border-slate-200 bg-slate-50 px-5 py-3">
          <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
            <span
              className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 ${meta.colorClass} ${
                isTamil ? 'font-tamil' : ''
              }`}
            >
              {language === 'bm' ? meta.bm : meta.en}
            </span>
            <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-600 ring-1 ring-slate-200">
              {question.code}
            </span>
            <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-bold text-amber-800 ring-1 ring-amber-200">
              {t.markUnit(question.marks)}
            </span>
          </div>
          <div className="custom-scrollbar max-h-28 overflow-y-auto text-xs text-slate-700">
            <MathText content={questionText} isTamil={isTamil} />
          </div>
        </div>

        {/* Chat Messages */}
        <div className="custom-scrollbar flex-1 space-y-4 overflow-y-auto px-5 py-4">
          {messages.length === 0 && !loading && (
            <div className="rounded-xl border border-brand-100 bg-brand-50/50 p-4 text-xs text-slate-700">
              <div className="mb-1 flex items-center gap-1.5 font-bold text-brand-800">
                <Bot className="h-4 w-4" />
                <span>SifuPaper AI</span>
              </div>
              <p>{t.aiTutorWelcome}</p>
            </div>
          )}

          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${
                msg.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              <div
                className={`max-w-[92%] rounded-2xl px-4 py-3 text-sm ${
                  msg.role === 'user'
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'border border-slate-200 bg-slate-50 text-slate-800'
                }`}
              >
                {msg.role === 'assistant' ? (
                  <MathText content={msg.text} isTamil={isTamil} />
                ) : (
                  <p className={isTamil ? 'font-tamil-strict' : ''}>{msg.text}</p>
                )}
                <div
                  className={`mt-1.5 text-[10px] ${
                    msg.role === 'user' ? 'text-brand-100' : 'text-slate-400'
                  }`}
                >
                  {msg.timestamp}
                </div>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs font-medium text-slate-600">
              <Loader2 className="h-4 w-4 animate-spin text-brand-600" />
              <span>{t.aiTutorThinking}</span>
            </div>
          )}

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
              {error}
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* Quick Prompts & Input */}
        <div className="border-t border-slate-200 bg-white px-5 py-3.5">
          <div className="mb-2.5 flex flex-wrap gap-1.5">
            {t.aiTutorQuickHints.map((hint) => (
              <button
                key={hint}
                type="button"
                disabled={loading}
                onClick={() => void sendPrompt(hint)}
                className="rounded-full border border-brand-200 bg-brand-50/70 px-2.5 py-1 text-[11px] font-semibold text-brand-700 transition hover:bg-brand-100 disabled:opacity-50"
              >
                {hint}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.aiTutorPlaceholder}
              className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-brand-600 px-4 text-xs font-bold text-white shadow-sm transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{t.aiTutorSend}</span>
            </button>
          </form>
        </div>
      </aside>
    </div>
  );
};
