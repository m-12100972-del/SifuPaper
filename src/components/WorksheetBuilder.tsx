import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  FileText,
  Printer,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import {
  DAILY_EXPORT_LIMIT,
  isTamilSubject,
  type Language,
  type Question,
  type UsageQuota,
  type UserProfile,
  type WorksheetHeader,
} from '../types';
import type { Translations } from '../i18n/translations';
import { MathText } from './MathText';

interface WorksheetBuilderProps {
  questions: Question[];
  language: Language;
  user: UserProfile | null;
  quota: UsageQuota | null;
  onBack: () => void;
  onMoveUp: (index: number) => void;
  onMoveDown: (index: number) => void;
  onRemove: (questionId: string) => void;
  onPrintExport: () => Promise<boolean>;
  t: Translations;
}

export const WorksheetBuilder: React.FC<WorksheetBuilderProps> = ({
  questions,
  language,
  user,
  quota,
  onBack,
  onMoveUp,
  onMoveDown,
  onRemove,
  onPrintExport,
  t,
}) => {
  const defaultSubject = useMemo(() => {
    if (questions.length === 0) return 'SPM KSSM';
    const unique = Array.from(new Set(questions.map((q) => q.subject)));
    return unique.length === 1 ? unique[0] : 'Pelbagai Subjek / Mixed SPM Subjects';
  }, [questions]);

  const [header, setHeader] = useState<WorksheetHeader>({
    schoolName: 'SEKOLAH MENENGAH KEBANGSAAN (CONTOH)',
    examTitle:
      language === 'bm'
        ? 'UJIAN LATIHAN TOPIKAL SPM 2026'
        : 'SPM TOPICAL PRACTICE ASSESSMENT 2026',
    subjectLabel: defaultSubject,
    timeAllowed: language === 'bm' ? '1 Jam 30 Minit' : '1 Hour 30 Minutes',
    studentNameLabel: language === 'bm' ? 'Nama Murid' : 'Student Name',
    classLabel: language === 'bm' ? 'Kelas / Tingkatan' : 'Class / Form',
    instructions:
      language === 'bm'
        ? 'Jawab semua soalan. Tunjukkan langkah pengiraan yang penting. Kertas soalan ini dijana melalui SifuPaper.'
        : 'Answer all questions. Show all essential working clearly. Generated with SifuPaper.',
    includeAnswerScheme: true,
  });

  const [printing, setPrinting] = useState(false);

  const totalMarks = useMemo(
    () => questions.reduce((sum, q) => sum + q.marks, 0),
    [questions]
  );

  const watermarkEmail = user?.email || 'Guest Preview';
  const watermarkCells = Array.from({ length: 18 }, (_, i) => i);

  const handlePrint = async () => {
    if (questions.length === 0) return;
    setPrinting(true);
    try {
      const allowed = await onPrintExport();
      if (allowed) {
        setTimeout(() => {
          window.print();
        }, 120);
      }
    } finally {
      setPrinting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      {/* Fixed Print-Only Watermark (repeats across every A4 printed page) */}
      <div className="print-only-watermark" aria-hidden="true">
        {watermarkCells.map((i) => (
          <div key={i} className="worksheet-watermark-stamp">
            SifuPaper
            <br />
            <span className="text-[13px] font-semibold">{watermarkEmail}</span>
          </div>
        ))}
      </div>

      {/* Top Action Bar (Hidden in Print) */}
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <button
            type="button"
            onClick={onBack}
            className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-700 hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{t.worksheetBackToBank}</span>
          </button>
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-slate-900">
            {t.worksheetTitle}
          </h1>
          <p className="mt-0.5 text-sm text-slate-500">{t.worksheetSubtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {user && quota && (
            <span className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700">
              {t.dailyExportsLabel}: {quota.exports}/{DAILY_EXPORT_LIMIT}
            </span>
          )}
          <button
            type="button"
            disabled={questions.length === 0 || printing}
            onClick={() => void handlePrint()}
            className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Printer className="h-4 w-4" />
            <span>{t.worksheetPrintPdf}</span>
          </button>
        </div>
      </div>

      {questions.length === 0 ? (
        <div className="no-print rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
            <FileText className="h-6 w-6" />
          </div>
          <h2 className="font-display text-lg font-bold text-slate-900">
            {t.worksheetEmptyTitle}
          </h2>
          <p className="mt-1 text-sm text-slate-500">{t.worksheetEmptyDesc}</p>
          <button
            type="button"
            onClick={onBack}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-brand-700"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{t.worksheetBackToBank}</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Settings Panel (Hidden in Print) */}
          <aside className="no-print space-y-4 lg:col-span-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
              <h2 className="mb-3 font-display text-sm font-bold text-slate-900">
                {t.worksheetHeaderSettings}
              </h2>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">
                    {t.worksheetSchoolName}
                  </label>
                  <input
                    type="text"
                    value={header.schoolName}
                    onChange={(e) =>
                      setHeader({ ...header, schoolName: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-900 focus:border-brand-500 focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">
                    {t.worksheetExamTitle}
                  </label>
                  <input
                    type="text"
                    value={header.examTitle}
                    onChange={(e) =>
                      setHeader({ ...header, examTitle: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-900 focus:border-brand-500 focus:bg-white focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="mb-1 block font-semibold text-slate-700">
                      {t.worksheetSubjectField}
                    </label>
                    <input
                      type="text"
                      value={header.subjectLabel}
                      onChange={(e) =>
                        setHeader({ ...header, subjectLabel: e.target.value })
                      }
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-900 focus:border-brand-500 focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-semibold text-slate-700">
                      {t.worksheetTimeAllowed}
                    </label>
                    <input
                      type="text"
                      value={header.timeAllowed}
                      onChange={(e) =>
                        setHeader({ ...header, timeAllowed: e.target.value })
                      }
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-900 focus:border-brand-500 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="mb-1 block font-semibold text-slate-700">
                      {t.worksheetStudentName}
                    </label>
                    <input
                      type="text"
                      value={header.studentNameLabel}
                      onChange={(e) =>
                        setHeader({ ...header, studentNameLabel: e.target.value })
                      }
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-900 focus:border-brand-500 focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-semibold text-slate-700">
                      {t.worksheetClassField}
                    </label>
                    <input
                      type="text"
                      value={header.classLabel}
                      onChange={(e) =>
                        setHeader({ ...header, classLabel: e.target.value })
                      }
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-900 focus:border-brand-500 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block font-semibold text-slate-700">
                    {t.worksheetInstructions}
                  </label>
                  <textarea
                    rows={2}
                    value={header.instructions}
                    onChange={(e) =>
                      setHeader({ ...header, instructions: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-900 focus:border-brand-500 focus:bg-white focus:outline-none"
                  />
                </div>

                {/* Toggle Answer Scheme Page */}
                <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-brand-200 bg-brand-50/70 p-3">
                  <input
                    type="checkbox"
                    checked={header.includeAnswerScheme}
                    onChange={(e) =>
                      setHeader({
                        ...header,
                        includeAnswerScheme: e.target.checked,
                      })
                    }
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                  />
                  <span className="font-semibold leading-snug text-brand-900">
                    {t.worksheetIncludeAnswers}
                  </span>
                </label>

                <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-[11px] text-amber-900">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                  <span>
                    {t.worksheetWatermarkNote}{' '}
                    <strong className="font-mono">{watermarkEmail}</strong>
                  </span>
                </div>
              </div>
            </div>

            {/* Summary KPIs */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-slate-200 bg-white p-4 text-center shadow-sm">
                <div className="font-display text-2xl font-extrabold text-brand-700">
                  {questions.length}
                </div>
                <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                  {t.worksheetTotalQuestions}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-4 text-center shadow-sm">
                <div className="font-display text-2xl font-extrabold text-slate-900">
                  {totalMarks}
                </div>
                <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                  {t.worksheetTotalMarks}
                </div>
              </div>
            </div>
          </aside>

          {/* Right Live A4 Exam Paper Preview */}
          <main className="lg:col-span-8">
            <div className="worksheet-print-root worksheet-watermark-layer mx-auto max-w-[210mm] rounded-2xl border border-slate-300 bg-white p-6 shadow-xl sm:p-10">
              {/* Screen-only diagonal watermark preview overlay */}
              <div className="worksheet-watermark-overlay" aria-hidden="true">
                {watermarkCells.slice(0, 12).map((i) => (
                  <div key={i} className="worksheet-watermark-stamp">
                    SifuPaper
                    <br />
                    <span className="text-[12px] font-semibold">{watermarkEmail}</span>
                  </div>
                ))}
              </div>

              <div className="relative z-10">
                {/* Official SPM Exam Paper Header */}
                <div className="border-2 border-slate-900 p-4 sm:p-5">
                  <div className="text-center">
                    <p className="font-display text-sm font-extrabold uppercase tracking-wider text-slate-900 sm:text-base">
                      {header.schoolName}
                    </p>
                    <h2 className="mt-1 font-display text-base font-extrabold uppercase tracking-wide text-brand-900 sm:text-lg">
                      {header.examTitle}
                    </h2>
                    <p className="mt-1 text-xs font-bold uppercase tracking-widest text-slate-700">
                      {header.subjectLabel}
                    </p>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-2 border-t border-slate-400 pt-3 text-xs sm:grid-cols-3">
                    <div className="sm:col-span-2">
                      <span className="font-bold">{header.studentNameLabel}:</span>{' '}
                      <span className="inline-block w-48 border-b border-dotted border-slate-700 sm:w-64">
                        &nbsp;
                      </span>
                    </div>
                    <div>
                      <span className="font-bold">{header.classLabel}:</span>{' '}
                      <span className="inline-block w-24 border-b border-dotted border-slate-700">
                        &nbsp;
                      </span>
                    </div>
                  </div>

                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-300 pt-2.5 text-xs">
                    <span>
                      <strong>{t.worksheetTimeAllowed}:</strong> {header.timeAllowed}
                    </span>
                    <span className="rounded border border-slate-900 px-2.5 py-0.5 font-bold">
                      {t.worksheetTotalMarks}: _____ / {totalMarks}
                    </span>
                  </div>
                </div>

                {/* Instructions */}
                <p className="mt-3 border-b border-slate-300 pb-3 text-[11px] italic text-slate-700">
                  <strong>{t.worksheetInstructions}:</strong> {header.instructions}
                </p>

                {/* Questions List */}
                <ol className="mt-5 space-y-6">
                  {questions.map((q, idx) => {
                    const isTamil = isTamilSubject(q.subject);
                    const qText = isTamil
                      ? q.question_bm
                      : language === 'bm'
                        ? q.question_bm
                        : q.question_en || q.question_bm;

                    return (
                      <li
                        key={q.id}
                        className="print-question-item rounded-xl border border-slate-200 bg-white p-4"
                      >
                        <div className="mb-2 flex items-start justify-between gap-3">
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            <span className="font-display text-sm font-extrabold text-slate-900">
                              {idx + 1}.
                            </span>
                            <span className="font-mono text-[10px] font-semibold text-slate-500">
                              [{q.code} &bull; {q.year}]
                            </span>
                            <span className="text-[11px] font-medium text-slate-500">
                              {q.topic}
                            </span>
                          </div>

                          <div className="flex items-center gap-1.5">
                            <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-900">
                              {t.markUnit(q.marks)}
                            </span>

                            {/* Reorder / Remove Buttons (Hidden in Print) */}
                            <div className="no-print ml-1 flex items-center gap-0.5 rounded-lg border border-slate-200 bg-slate-50 p-0.5">
                              <button
                                type="button"
                                disabled={idx === 0}
                                onClick={() => onMoveUp(idx)}
                                title={t.worksheetMoveUp}
                                className="rounded p-1 text-slate-600 hover:bg-white hover:text-brand-700 disabled:opacity-30"
                              >
                                <ArrowUp className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                disabled={idx === questions.length - 1}
                                onClick={() => onMoveDown(idx)}
                                title={t.worksheetMoveDown}
                                className="rounded p-1 text-slate-600 hover:bg-white hover:text-brand-700 disabled:opacity-30"
                              >
                                <ArrowDown className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => onRemove(q.id)}
                                title={t.worksheetRemove}
                                className="rounded p-1 text-slate-500 hover:bg-red-50 hover:text-red-600"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>

                        <div className="pl-5 text-sm leading-relaxed text-slate-900">
                          <MathText content={qText} isTamil={isTamil} />
                        </div>

                        {/* Clean ruled answer space for printed exam feel */}
                        <div className="mt-4 space-y-4 pl-5 pt-2">
                          <div className="border-b border-dotted border-slate-300" />
                          <div className="border-b border-dotted border-slate-300" />
                          {q.marks >= 4 && (
                            <>
                              <div className="border-b border-dotted border-slate-300" />
                              <div className="border-b border-dotted border-slate-300" />
                            </>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ol>

                <div className="mt-8 border-t-2 border-slate-900 pt-3 text-center font-display text-xs font-extrabold tracking-[0.2em] text-slate-900">
                  {t.worksheetEndOfPaper}
                </div>

                {/* Separate Last Page: Answer Scheme */}
                {header.includeAnswerScheme && (
                  <section className="answer-scheme-page-break mt-10 border-t-2 border-dashed border-slate-400 pt-8">
                    <div className="mb-5 border-b-2 border-slate-900 pb-3 text-center">
                      <h2 className="font-display text-base font-extrabold uppercase tracking-wider text-slate-900">
                        {t.worksheetAnswerPageTitle}
                      </h2>
                      <p className="text-xs text-slate-600">
                        {header.examTitle} &bull; {header.subjectLabel}
                      </p>
                    </div>

                    <div className="space-y-4">
                      {questions.map((q, idx) => {
                        const isTamil = isTamilSubject(q.subject);
                        const aText = isTamil
                          ? q.answer_scheme
                          : language === 'bm'
                            ? q.answer_scheme
                            : q.answer_scheme_en || q.answer_scheme;

                        return (
                          <div
                            key={`ans-${q.id}`}
                            className="print-question-item rounded-lg border border-slate-200 bg-slate-50/70 p-3.5"
                          >
                            <div className="mb-1.5 flex items-center justify-between text-xs font-bold text-slate-900">
                              <span>
                                {idx + 1}. {q.code} — {q.topic}
                              </span>
                              <span>{t.markUnit(q.marks)}</span>
                            </div>
                            <div className="text-xs text-slate-800">
                              <MathText content={aText} isTamil={isTamil} />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </section>
                )}

                <footer className="mt-6 flex items-center justify-between border-t border-slate-200 pt-3 text-[10px] text-slate-400">
                  <span>Generated by SifuPaper (SPM KSSM Question Bank)</span>
                  <span className="font-mono">Watermarked: {watermarkEmail}</span>
                </footer>
              </div>
            </div>
          </main>
        </div>
      )}
    </div>
  );
};
