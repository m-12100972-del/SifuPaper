import React from 'react';
import { FileSpreadsheet, Printer, Trash2 } from 'lucide-react';
import type { Translations } from '../i18n/translations';

interface FloatingWorksheetBarProps {
  count: number;
  totalMarks: number;
  onOpenPreview: () => void;
  onClear: () => void;
  t: Translations;
}

export const FloatingWorksheetBar: React.FC<FloatingWorksheetBarProps> = ({
  count,
  totalMarks,
  onOpenPreview,
  onClear,
  t,
}) => {
  if (count === 0) return null;

  return (
    <div className="no-print fixed bottom-4 left-1/2 z-40 w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-brand-500/30 bg-slate-900/95 px-4 py-3 text-white shadow-2xl backdrop-blur-md sm:px-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white shadow-inner">
            <FileSpreadsheet className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <p className="text-sm font-bold tracking-tight">
              {t.floatingBarSummary(count, totalMarks)}
            </p>
            <p className="text-[11px] text-slate-300">
              A4 PDF &bull; Watermarked &bull; Break-inside protected
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onClear}
            title={t.clearSelection}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-2 text-xs font-semibold text-slate-300 transition hover:bg-slate-700 hover:text-white"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{t.clearSelection}</span>
          </button>
          <button
            type="button"
            onClick={onOpenPreview}
            className="inline-flex items-center gap-1.5 rounded-xl bg-brand-500 px-4 py-2 text-xs font-bold text-white shadow-md transition hover:bg-brand-400"
          >
            <Printer className="h-4 w-4" />
            <span>{t.previewAndPrint}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
