import React, { useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Lock,
  Plus,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {
  SUBJECT_DISPLAY_LABELS,
  isTamilSubject,
  type Language,
  type Question,
} from '../types';
import type { Translations } from '../i18n/translations';
import { MathText } from './MathText';

interface QuestionCardProps {
  question: Question;
  displayIndex: number;
  language: Language;
  isSelected: boolean;
  isAuthenticated: boolean;
  isAdmin: boolean;
  onToggleSelect: (question: Question) => void;
  onAskAiTutor: (question: Question) => void;
  onRequireAuth: () => void;
  onCopyBlocked: () => void;
  onDelete?: (question: Question) => void;
  t: Translations;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  displayIndex,
  language,
  isSelected,
  isAuthenticated,
  isAdmin,
  onToggleSelect,
  onAskAiTutor,
  onRequireAuth,
  onCopyBlocked,
  onDelete,
  t,
}) => {
  const [showAnswer, setShowAnswer] = useState(false);

  const meta = SUBJECT_DISPLAY_LABELS[question.subject];
  const isTamil = isTamilSubject(question.subject);

  // Tamil Subjects Rule: ALWAYS display Tamil Unicode script regardless of BM or EN mode.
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

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    onCopyBlocked();
  };

  const handleCopy = (e: React.ClipboardEvent) => {
    e.preventDefault();
    onCopyBlocked();
  };

  const handleToggleAnswer = () => {
    if (!isAuthenticated) {
      onRequireAuth();
      return;
    }
    setShowAnswer((prev) => !prev);
  };

  return (
    <article
      onContextMenu={handleContextMenu}
      onCopy={handleCopy}
      className={`protected-question group rounded-2xl border bg-white p-5 transition-all sm:p-6 ${
        isSelected
          ? 'border-emerald-300 ring-2 ring-emerald-100 shadow-card-hover'
          : 'border-slate-200/90 shadow-card hover:border-brand-200 hover:shadow-card-hover'
      }`}
    >
      {/* Top Meta Badges */}
      <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex h-6 min-w-[1.5rem] items-center justify-center rounded-md bg-slate-900 px-1.5 font-mono text-[11px] font-bold text-white">
            #{displayIndex}
          </span>
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ${meta.colorClass} ${
              isTamil ? 'font-tamil' : ''
            }`}
          >
            {language === 'bm' ? meta.bm : meta.en}
          </span>
          <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700 ring-1 ring-slate-200">
            {question.paper === 'Paper 1' ? t.paper1 : t.paper2}
          </span>
          <span className="inline-flex items-center rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700 ring-1 ring-brand-200">
            {question.year}
          </span>
          <span className="hidden rounded-md bg-slate-50 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-500 ring-1 ring-slate-200/70 sm:inline-flex">
            {question.code}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center rounded-lg bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-800 ring-1 ring-amber-200">
            {t.markUnit(question.marks)}
          </span>
          {isAdmin && onDelete && (
            <button
              type="button"
              onClick={() => onDelete(question)}
              title={t.deleteQuestion}
              className="rounded-lg p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Topic line */}
      <div className="mb-3 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
        <span className={isTamil ? 'font-tamil-strict text-slate-600' : ''}>
          <strong className="font-semibold text-slate-700">Topic:</strong>{' '}
          {question.topic}
        </span>
        {isTamil && (
          <span className="inline-flex items-center rounded-full bg-red-50 px-2 py-0.5 text-[10px] font-semibold text-red-700 ring-1 ring-red-200">
            {t.tamilScriptBadge}
          </span>
        )}
      </div>

      {/* Question Body (KaTeX + Noto Sans Tamil) */}
      <div className="rounded-xl border border-slate-100 bg-slate-50/60 px-4 py-3.5 text-[15px] text-slate-800">
        <MathText content={questionText} isTamil={isTamil} />
      </div>

      {/* Collapsible Answer Scheme */}
      {showAnswer && isAuthenticated && (
        <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50/60 px-4 py-3.5">
          <div className="mb-2 text-xs font-bold uppercase tracking-wider text-emerald-800">
            {t.answerSchemeTitle}
          </div>
          <div className="text-sm text-slate-800">
            <MathText content={answerText} isTamil={isTamil} />
          </div>
        </div>
      )}

      {/* Action Footer */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-100 pt-3.5">
        <div className="flex flex-wrap items-center gap-2">
          {/* View Answer / Skema Jawapan */}
          <button
            type="button"
            onClick={handleToggleAnswer}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition ${
              isAuthenticated
                ? showAnswer
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700'
                : 'border-slate-200 bg-slate-50 text-slate-500 hover:border-brand-300 hover:text-brand-700'
            }`}
          >
            {isAuthenticated ? (
              showAnswer ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )
            ) : (
              <Lock className="h-3.5 w-3.5 text-amber-600" />
            )}
            <span>{showAnswer && isAuthenticated ? t.hideAnswer : t.viewAnswer}</span>
          </button>

          {/* Ask AI Tutor */}
          <button
            type="button"
            onClick={() => onAskAiTutor(question)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-brand-200 bg-brand-50 px-3 py-2 text-xs font-semibold text-brand-700 transition hover:border-brand-300 hover:bg-brand-100"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{t.askAiTutor}</span>
          </button>
        </div>

        {/* + Add to Worksheet Toggle */}
        <button
          type="button"
          onClick={() => onToggleSelect(question)}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold shadow-sm transition ${
            isSelected
              ? 'bg-emerald-600 text-white hover:bg-emerald-700'
              : 'bg-brand-600 text-white hover:bg-brand-700'
          }`}
        >
          {isSelected ? (
            <>
              <Check className="h-3.5 w-3.5" />
              <span>{t.addedToWorksheet}</span>
            </>
          ) : (
            <>
              <Plus className="h-3.5 w-3.5" />
              <span>{t.addToWorksheet}</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
};
