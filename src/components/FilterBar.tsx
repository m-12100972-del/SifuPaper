import React from 'react';
import { Filter, RotateCcw, Search } from 'lucide-react';
import {
  PAPER_OPTIONS,
  SPM_SUBJECTS,
  SUBJECT_DISPLAY_LABELS,
  YEAR_OPTIONS,
  type FilterState,
  type Language,
  type PaperType,
  type SPMSubject,
  type SPMYearSource,
} from '../types';
import type { Translations } from '../i18n/translations';

interface FilterBarProps {
  filters: FilterState;
  onChange: (next: FilterState) => void;
  onReset: () => void;
  language: Language;
  t: Translations;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  filters,
  onChange,
  onReset,
  language,
  t,
}) => {
  const hasActiveFilters =
    filters.subject !== 'ALL' ||
    filters.paper !== 'ALL' ||
    filters.year !== 'ALL' ||
    filters.search.trim().length > 0;

  return (
    <section className="no-print rounded-2xl border border-slate-200 bg-white p-4 shadow-card sm:p-5">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-700">
          <Filter className="h-3.5 w-3.5" />
          <span>{t.subjectLabel} &amp; Smart Filters</span>
        </div>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {t.clearFilters}
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
        {/* Fast Search Bar */}
        <div className="relative sm:col-span-2 lg:col-span-4">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={filters.search}
            onChange={(e) => onChange({ ...filters, search: e.target.value })}
            placeholder={t.searchPlaceholder}
            aria-label={t.searchPlaceholder}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-400 transition focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          />
        </div>

        {/* Subject Dropdown (all 16 official SPM KSSM subjects) */}
        <div className="sm:col-span-2 lg:col-span-4">
          <select
            value={filters.subject}
            onChange={(e) =>
              onChange({
                ...filters,
                subject: e.target.value as SPMSubject | 'ALL',
              })
            }
            aria-label={t.subjectLabel}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-800 transition focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          >
            <option value="ALL">{t.allSubjects}</option>
            {SPM_SUBJECTS.map((subj) => {
              const meta = SUBJECT_DISPLAY_LABELS[subj];
              return (
                <option
                  key={subj}
                  value={subj}
                  className={meta.isTamil ? 'font-tamil' : ''}
                >
                  {language === 'bm' ? meta.bm : meta.en}
                </option>
              );
            })}
          </select>
        </div>

        {/* Paper Filter */}
        <div className="lg:col-span-2">
          <select
            value={filters.paper}
            onChange={(e) =>
              onChange({
                ...filters,
                paper: e.target.value as PaperType | 'ALL',
              })
            }
            aria-label={t.paperLabel}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-800 transition focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          >
            <option value="ALL">{t.allPapers}</option>
            {PAPER_OPTIONS.map((p) => (
              <option key={p} value={p}>
                {p === 'Paper 1' ? t.paper1 : t.paper2}
              </option>
            ))}
          </select>
        </div>

        {/* Year / Source Filter */}
        <div className="lg:col-span-2">
          <select
            value={filters.year}
            onChange={(e) =>
              onChange({
                ...filters,
                year: e.target.value as SPMYearSource | 'ALL',
              })
            }
            aria-label={t.yearLabel}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-800 transition focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          >
            <option value="ALL">{t.allYears}</option>
            {YEAR_OPTIONS.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>
      </div>
    </section>
  );
};
