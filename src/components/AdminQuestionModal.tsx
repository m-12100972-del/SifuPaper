import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  FileJson,
  Loader2,
  Plus,
  Upload,
  X,
} from 'lucide-react';
import {
  PAPER_OPTIONS,
  SPM_SUBJECTS,
  SUBJECT_DISPLAY_LABELS,
  YEAR_OPTIONS,
  type PaperType,
  type Question,
  type QuestionInput,
  type SPMSubject,
  type SPMYearSource,
} from '../types';
import type { Translations } from '../i18n/translations';
import {
  bulkInsertQuestions,
  insertQuestion,
  parseCsvToObjects,
  validateQuestionArray,
  type BulkValidationResult,
} from '../lib/storage';
import { MathText } from './MathText';

interface AdminQuestionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onQuestionsAdded: (added: Question[]) => void;
  t: Translations;
}

const SAMPLE_JSON_TEMPLATE: QuestionInput[] = [
  {
    code: 'MT-2025-P2-901',
    subject: 'Matematik Tambahan (Additional Mathematics)',
    paper: 'Paper 2',
    year: '2025 SPM',
    topic: 'Pembezaan / Differentiation',
    marks: 4,
    question_bm:
      'Diberi $y = 3x^3 - 6x + 4$. Cari kecerunan tangen kepada lengkung itu pada titik $x = 2$. [4 markah]',
    question_en:
      'Given $y = 3x^3 - 6x + 4$. Find the gradient of the tangent to the curve at $x = 2$. [4 marks]',
    answer_scheme:
      '$\\dfrac{dy}{dx} = 9x^2 - 6$  [K2]\nPada $x = 2$, $\\dfrac{dy}{dx} = 9(2)^2 - 6 = 30$  [N2]',
    answer_scheme_en:
      '$\\dfrac{dy}{dx} = 9x^2 - 6$  [M2]\nAt $x = 2$, $\\dfrac{dy}{dx} = 9(2)^2 - 6 = 30$  [A2]',
  },
  {
    code: 'BT-2025-P2-902',
    subject: 'Bahasa Tamil',
    paper: 'Paper 2',
    year: '2025 SPM',
    topic: 'திருக்குறள் / அறத்துப்பால்',
    marks: 4,
    question_bm:
      '"அகர முதல எழுத்தெல்லாம் ஆதி பகவன் முதற்றே உலகு." இக்குறளின் பொருளை விளக்குக. [4 மதிப்பெண்கள்]',
    question_en:
      '"அகர முதல எழுத்தெல்லாம் ஆதி பகவன் முதற்றே உலகு." இக்குறளின் பொருளை விளக்குக. [4 மதிப்பெண்கள்]',
    answer_scheme:
      'எழுத்துக்களுக்கெல்லாம் அகரம் முதலாக இருப்பது போல, இவ்வுலகிற்கு இறைவன் முதலாக உள்ளார் என்பது இதன் பொருளாகும்.',
    answer_scheme_en:
      'எழுத்துக்களுக்கெல்லாம் அகரம் முதலாக இருப்பது போல, இவ்வுலகிற்கு இறைவன் முதலாக உள்ளார் என்பது இதன் பொருளாகும்.',
  },
];

const SAMPLE_CSV_TEMPLATE = [
  'code,subject,paper,year,topic,marks,question_bm,question_en,answer_scheme,answer_scheme_en',
  '"FZ-2024-P1-903","Fizik (Physics)","Paper 1","2024 SPM","Tekanan / Pressure",2,"Hitungkan tekanan jika daya $100\\text{ N}$ dikenakan ke atas luas $0.5\\text{ m}^2$.","Calculate the pressure when a force of $100\\text{ N}$ acts on an area of $0.5\\text{ m}^2$.","$P = F/A = 100/0.5 = 200\\text{ Pa}$","$P = F/A = 100/0.5 = 200\\text{ Pa}$"',
].join('\n');

function downloadTextFile(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export const AdminQuestionModal: React.FC<AdminQuestionModalProps> = ({
  isOpen,
  onClose,
  onQuestionsAdded,
  t,
}) => {
  const [tab, setTab] = useState<'single' | 'bulk'>('single');

  // Single form state
  const [subject, setSubject] = useState<SPMSubject>(
    'Matematik Tambahan (Additional Mathematics)'
  );
  const [paper, setPaper] = useState<PaperType>('Paper 2');
  const [year, setYear] = useState<SPMYearSource>('2025 SPM');
  const [code, setCode] = useState('');
  const [topic, setTopic] = useState('');
  const [marks, setMarks] = useState(4);
  const [questionBm, setQuestionBm] = useState('');
  const [questionEn, setQuestionEn] = useState('');
  const [answerScheme, setAnswerScheme] = useState('');
  const [answerSchemeEn, setAnswerSchemeEn] = useState('');
  const [savingSingle, setSavingSingle] = useState(false);
  const [singleMessage, setSingleMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  // Bulk import state
  const [rawJson, setRawJson] = useState('');
  const [validation, setValidation] = useState<BulkValidationResult | null>(null);
  const [parseError, setParseError] = useState<string | null>(null);
  const [importing, setImporting] = useState(false);
  const [importProgress, setImportProgress] = useState<{
    done: number;
    total: number;
  } | null>(null);
  const [bulkSuccess, setBulkSuccess] = useState<string | null>(null);

  if (!isOpen) return null;

  const isTamil = subject === 'Bahasa Tamil' || subject === 'Kesusasteraan Tamil';

  const handleSaveSingle = async (e: React.FormEvent) => {
    e.preventDefault();
    setSingleMessage(null);
    setSavingSingle(true);
    try {
      const added = await insertQuestion({
        code: code.trim() || undefined,
        subject,
        paper,
        year,
        topic,
        marks,
        question_bm: questionBm,
        question_en: isTamil ? questionBm : questionEn || questionBm,
        answer_scheme: answerScheme,
        answer_scheme_en: isTamil ? answerScheme : answerSchemeEn || undefined,
      });
      onQuestionsAdded([added]);
      setSingleMessage({ type: 'success', text: t.adminSavedSuccess });
      setCode('');
      setTopic('');
      setQuestionBm('');
      setQuestionEn('');
      setAnswerScheme('');
      setAnswerSchemeEn('');
    } catch (err) {
      setSingleMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to save question.',
      });
    } finally {
      setSavingSingle(false);
    }
  };

  const validateRawText = (text: string, isCsv = false) => {
    setParseError(null);
    setBulkSuccess(null);
    const trimmed = text.trim();
    if (!trimmed) {
      setValidation(null);
      return;
    }

    try {
      if (isCsv) {
        const objects = parseCsvToObjects(trimmed);
        if (objects.length === 0) {
          setParseError('CSV file appears empty or missing header row.');
          setValidation(null);
          return;
        }
        setValidation(validateQuestionArray(objects));
      } else {
        const parsed = JSON.parse(trimmed) as unknown;
        const arr = Array.isArray(parsed)
          ? parsed
          : parsed && typeof parsed === 'object' && 'questions' in parsed && Array.isArray((parsed as { questions: unknown[] }).questions)
            ? (parsed as { questions: unknown[] }).questions
            : null;
        if (!arr) {
          setParseError('JSON must be an array of question objects.');
          setValidation(null);
          return;
        }
        setValidation(validateQuestionArray(arr));
      }
    } catch (err) {
      setParseError(
        `Invalid ${isCsv ? 'CSV' : 'JSON'}: ${
          err instanceof Error ? err.message : 'Syntax error'
        }`
      );
      setValidation(null);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const isCsv = file.name.toLowerCase().endsWith('.csv');
    const reader = new FileReader();
    reader.onload = () => {
      const content = String(reader.result ?? '');
      if (!isCsv) setRawJson(content);
      validateRawText(content, isCsv);
    };
    reader.readAsText(file, 'utf-8');
    e.target.value = '';
  };

  const handleBulkImport = async () => {
    if (!validation || validation.valid.length === 0) return;
    setImporting(true);
    setBulkSuccess(null);
    setParseError(null);
    setImportProgress({ done: 0, total: validation.valid.length });
    try {
      const added = await bulkInsertQuestions(validation.valid, (done, total) => {
        setImportProgress({ done, total });
      });
      onQuestionsAdded(added);
      setBulkSuccess(t.adminImportSuccess(added.length));
      setValidation(null);
      setRawJson('');
    } catch (err) {
      setParseError(err instanceof Error ? err.message : 'Bulk import failed.');
    } finally {
      setImporting(false);
    }
  };

  return (
    <div className="no-print fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-slate-900/55 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div
        role="dialog"
        aria-modal="true"
        className="relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-900 px-6 py-4 text-white">
          <div>
            <h2 className="font-display text-lg font-bold">{t.adminModalTitle}</h2>
            <p className="text-xs text-slate-300">
              Admin-only RLS protected &bull; Scales smoothly for 2,000+ questions
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-300 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-200 bg-slate-50 px-6 pt-3">
          <button
            type="button"
            onClick={() => setTab('single')}
            className={`inline-flex items-center gap-1.5 border-b-2 px-4 py-2.5 text-xs font-bold transition ${
              tab === 'single'
                ? 'border-brand-600 text-brand-700'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Plus className="h-3.5 w-3.5" />
            <span>{t.adminTabSingle}</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('bulk')}
            className={`inline-flex items-center gap-1.5 border-b-2 px-4 py-2.5 text-xs font-bold transition ${
              tab === 'bulk'
                ? 'border-brand-600 text-brand-700'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <FileJson className="h-3.5 w-3.5" />
            <span>{t.adminTabBulk}</span>
          </button>
        </div>

        {/* Body */}
        <div className="custom-scrollbar flex-1 overflow-y-auto p-6">
          {tab === 'single' ? (
            <form onSubmit={handleSaveSingle} className="space-y-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {t.subjectLabel}
                  </label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value as SPMSubject)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
                  >
                    {SPM_SUBJECTS.map((s) => (
                      <option key={s} value={s}>
                        {SUBJECT_DISPLAY_LABELS[s].bm}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {t.paperLabel}
                  </label>
                  <select
                    value={paper}
                    onChange={(e) => setPaper(e.target.value as PaperType)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
                  >
                    {PAPER_OPTIONS.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {t.yearLabel}
                  </label>
                  <select
                    value={year}
                    onChange={(e) => setYear(e.target.value as SPMYearSource)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
                  >
                    {YEAR_OPTIONS.map((y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {t.adminTopicLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="e.g. Pengamiran / Integration"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {t.adminMarksLabel}
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    max={100}
                    value={marks}
                    onChange={(e) => setMarks(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Code
                  </label>
                  <input
                    type="text"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="Auto"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {t.adminQuestionBmLabel} *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={questionBm}
                    onChange={(e) => setQuestionBm(e.target.value)}
                    placeholder="Gunakan $...$ untuk formula KaTeX..."
                    className={`w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm ${
                      isTamil ? 'font-tamil-strict' : ''
                    }`}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {t.adminQuestionEnLabel}
                  </label>
                  <textarea
                    rows={4}
                    value={isTamil ? questionBm : questionEn}
                    disabled={isTamil}
                    onChange={(e) => setQuestionEn(e.target.value)}
                    placeholder={
                      isTamil
                        ? 'Tamil subjects automatically stay in Tamil Unicode.'
                        : 'English translation (optional, falls back to BM)...'
                    }
                    className={`w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm disabled:opacity-70 ${
                      isTamil ? 'font-tamil-strict' : ''
                    }`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {t.adminAnswerSchemeLabel} *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={answerScheme}
                    onChange={(e) => setAnswerScheme(e.target.value)}
                    placeholder="Skema jawapan / marking rubric..."
                    className={`w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm ${
                      isTamil ? 'font-tamil-strict' : ''
                    }`}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {t.adminAnswerSchemeEnLabel}
                  </label>
                  <textarea
                    rows={3}
                    value={isTamil ? answerScheme : answerSchemeEn}
                    disabled={isTamil}
                    onChange={(e) => setAnswerSchemeEn(e.target.value)}
                    placeholder="English answer scheme (optional)..."
                    className={`w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm disabled:opacity-70 ${
                      isTamil ? 'font-tamil-strict' : ''
                    }`}
                  />
                </div>
              </div>

              {questionBm.trim() && (
                <div className="rounded-xl border border-brand-100 bg-brand-50/40 p-3.5">
                  <div className="mb-1 text-[11px] font-bold uppercase tracking-wider text-brand-700">
                    Live KaTeX / Unicode Preview
                  </div>
                  <MathText content={questionBm} isTamil={isTamil} className="text-sm text-slate-800" />
                </div>
              )}

              {singleMessage && (
                <div
                  className={`flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-semibold ${
                    singleMessage.type === 'success'
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                      : 'border-red-200 bg-red-50 text-red-700'
                  }`}
                >
                  {singleMessage.type === 'success' ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : (
                    <AlertCircle className="h-4 w-4" />
                  )}
                  <span>{singleMessage.text}</span>
                </div>
              )}

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={savingSingle}
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-brand-700 disabled:opacity-60"
                >
                  {savingSingle ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Plus className="h-4 w-4" />
                  )}
                  <span>{t.adminSaveQuestion}</span>
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-4">
              {/* Template Downloads & File Upload */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      downloadTextFile(
                        'sifupaper-template.json',
                        JSON.stringify(SAMPLE_JSON_TEMPLATE, null, 2),
                        'application/json'
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-brand-200 bg-white px-3 py-2 text-xs font-bold text-brand-700 shadow-sm hover:bg-brand-50"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>{t.adminDownloadJsonTemplate}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      downloadTextFile(
                        'sifupaper-template.csv',
                        SAMPLE_CSV_TEMPLATE,
                        'text/csv;charset=utf-8'
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm hover:bg-slate-100"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>{t.adminDownloadCsvTemplate}</span>
                  </button>
                </div>

                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-slate-800">
                  <Upload className="h-3.5 w-3.5" />
                  <span>{t.adminUploadFileLabel}</span>
                  <input
                    type="file"
                    accept=".json,.csv,application/json,text/csv"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Raw JSON Paste */}
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="text-xs font-semibold text-slate-700">
                    {t.adminPasteJsonLabel}
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      const sample = JSON.stringify(SAMPLE_JSON_TEMPLATE, null, 2);
                      setRawJson(sample);
                      validateRawText(sample, false);
                    }}
                    className="text-xs font-semibold text-brand-700 hover:underline"
                  >
                    Load Sample JSON
                  </button>
                </div>
                <textarea
                  rows={8}
                  value={rawJson}
                  onChange={(e) => {
                    setRawJson(e.target.value);
                    setBulkSuccess(null);
                  }}
                  placeholder='[{"subject":"Sejarah","paper":"Paper 2","year":"2025 SPM","topic":"...","marks":4,"question_bm":"...","question_en":"...","answer_scheme":"..."}]'
                  className="w-full rounded-xl border border-slate-200 bg-slate-950 p-3.5 font-mono text-xs text-slate-100 placeholder-slate-500 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => validateRawText(rawJson, false)}
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-800 hover:bg-slate-50"
                >
                  {t.adminValidatePreview}
                </button>
                {validation && (
                  <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-emerald-800 ring-1 ring-emerald-200">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {t.adminValidCount(validation.valid.length)}
                    </span>
                    {validation.errors.length > 0 && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-3 py-1 text-red-700 ring-1 ring-red-200">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {t.adminInvalidCount(validation.errors.length)}
                      </span>
                    )}
                  </div>
                )}
              </div>

              {parseError && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                  {parseError}
                </div>
              )}

              {validation && validation.errors.length > 0 && (
                <div className="custom-scrollbar max-h-32 overflow-y-auto rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
                  {validation.errors.slice(0, 20).map((err, i) => (
                    <div key={i}>• {err}</div>
                  ))}
                  {validation.errors.length > 20 && (
                    <div className="mt-1 font-semibold">
                      ...and {validation.errors.length - 20} more errors.
                    </div>
                  )}
                </div>
              )}

              {bulkSuccess && (
                <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-800">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>{bulkSuccess}</span>
                </div>
              )}

              {importing && importProgress && (
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-slate-600">
                    <span>Importing batches...</span>
                    <span>
                      {importProgress.done} / {importProgress.total}
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full bg-brand-600 transition-all"
                      style={{
                        width: `${Math.round(
                          (importProgress.done / Math.max(importProgress.total, 1)) * 100
                        )}%`,
                      }}
                    />
                  </div>
                </div>
              )}

              <div className="flex justify-end">
                <button
                  type="button"
                  disabled={!validation || validation.valid.length === 0 || importing}
                  onClick={() => void handleBulkImport()}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {importing ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Upload className="h-4 w-4" />
                  )}
                  <span>
                    {t.adminImportButton(validation?.valid.length ?? 0)}
                  </span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
