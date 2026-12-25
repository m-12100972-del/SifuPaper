export type Language = 'bm' | 'en';

export type UserRole = 'student' | 'teacher' | 'admin';

export type PaperType = 'Paper 1' | 'Paper 2';

export type SPMYearSource =
  | '2025 SPM'
  | '2024 SPM'
  | '2023 SPM'
  | '2022 SPM'
  | '2021 SPM'
  | 'Percubaan Negeri';

export type SPMSubject =
  | 'Bahasa Melayu'
  | 'Bahasa Inggeris (CEFR)'
  | 'Matematik (Mathematics)'
  | 'Matematik Tambahan (Additional Mathematics)'
  | 'Sejarah'
  | 'Sains (Science)'
  | 'Fizik (Physics)'
  | 'Kimia (Chemistry)'
  | 'Biologi (Biology)'
  | 'Pendidikan Moral'
  | 'Pendidikan Islam'
  | 'Prinsip Perakaunan'
  | 'Ekonomi'
  | 'Perniagaan'
  | 'Bahasa Tamil'
  | 'Kesusasteraan Tamil';

export interface Question {
  id: string;
  code: string;
  subject: SPMSubject;
  paper: PaperType;
  topic: string;
  year: SPMYearSource;
  question_bm: string;
  question_en: string;
  marks: number;
  answer_scheme: string;
  answer_scheme_en?: string;
  is_preview?: boolean;
  created_at: string;
}

export interface QuestionInput {
  code?: string;
  subject: SPMSubject;
  paper: PaperType;
  topic: string;
  year: SPMYearSource;
  question_bm: string;
  question_en: string;
  marks: number;
  answer_scheme: string;
  answer_scheme_en?: string;
  is_preview?: boolean;
}

export interface UserProfile {
  id: string;
  email: string;
  role: UserRole;
  full_name?: string;
  is_pro?: boolean;
}

export interface FilterState {
  subject: SPMSubject | 'ALL';
  paper: PaperType | 'ALL';
  year: SPMYearSource | 'ALL';
  search: string;
}

export interface WorksheetHeader {
  schoolName: string;
  examTitle: string;
  subjectLabel: string;
  timeAllowed: string;
  studentNameLabel: string;
  classLabel: string;
  instructions: string;
  includeAnswerScheme: boolean;
}

export interface UsageQuota {
  date: string;
  views: number;
  exports: number;
  viewedIds: string[];
}

export interface AiChatMessage {
  role: 'user' | 'assistant';
  text: string;
  provider?: string;
  timestamp: string;
}

export const SPM_SUBJECTS: readonly SPMSubject[] = [
  'Bahasa Melayu',
  'Bahasa Inggeris (CEFR)',
  'Matematik (Mathematics)',
  'Matematik Tambahan (Additional Mathematics)',
  'Sejarah',
  'Sains (Science)',
  'Fizik (Physics)',
  'Kimia (Chemistry)',
  'Biologi (Biology)',
  'Pendidikan Moral',
  'Pendidikan Islam',
  'Prinsip Perakaunan',
  'Ekonomi',
  'Perniagaan',
  'Bahasa Tamil',
  'Kesusasteraan Tamil',
] as const;

export const PAPER_OPTIONS: readonly PaperType[] = ['Paper 1', 'Paper 2'] as const;

export const YEAR_OPTIONS: readonly SPMYearSource[] = [
  '2025 SPM',
  '2024 SPM',
  '2023 SPM',
  '2022 SPM',
  '2021 SPM',
  'Percubaan Negeri',
] as const;

export const SUBJECT_DISPLAY_LABELS: Record<
  SPMSubject,
  { bm: string; en: string; shortCode: string; colorClass: string; isTamil?: boolean }
> = {
  'Bahasa Melayu': {
    bm: 'Bahasa Melayu',
    en: 'Bahasa Melayu',
    shortCode: 'BM',
    colorClass: 'bg-sky-50 text-sky-700 ring-sky-200',
  },
  'Bahasa Inggeris (CEFR)': {
    bm: 'Bahasa Inggeris (CEFR)',
    en: 'English (CEFR)',
    shortCode: 'BI',
    colorClass: 'bg-indigo-50 text-indigo-700 ring-indigo-200',
  },
  'Matematik (Mathematics)': {
    bm: 'Matematik',
    en: 'Mathematics',
    shortCode: 'MM',
    colorClass: 'bg-blue-50 text-blue-700 ring-blue-200',
  },
  'Matematik Tambahan (Additional Mathematics)': {
    bm: 'Matematik Tambahan',
    en: 'Additional Mathematics',
    shortCode: 'MT',
    colorClass: 'bg-violet-50 text-violet-700 ring-violet-200',
  },
  Sejarah: {
    bm: 'Sejarah',
    en: 'History (Sejarah)',
    shortCode: 'SJ',
    colorClass: 'bg-amber-50 text-amber-800 ring-amber-200',
  },
  'Sains (Science)': {
    bm: 'Sains',
    en: 'Science',
    shortCode: 'SC',
    colorClass: 'bg-teal-50 text-teal-700 ring-teal-200',
  },
  'Fizik (Physics)': {
    bm: 'Fizik',
    en: 'Physics',
    shortCode: 'FZ',
    colorClass: 'bg-cyan-50 text-cyan-700 ring-cyan-200',
  },
  'Kimia (Chemistry)': {
    bm: 'Kimia',
    en: 'Chemistry',
    shortCode: 'KM',
    colorClass: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  },
  'Biologi (Biology)': {
    bm: 'Biologi',
    en: 'Biology',
    shortCode: 'BG',
    colorClass: 'bg-green-50 text-green-700 ring-green-200',
  },
  'Pendidikan Moral': {
    bm: 'Pendidikan Moral',
    en: 'Moral Education',
    shortCode: 'PM',
    colorClass: 'bg-rose-50 text-rose-700 ring-rose-200',
  },
  'Pendidikan Islam': {
    bm: 'Pendidikan Islam',
    en: 'Islamic Education',
    shortCode: 'PI',
    colorClass: 'bg-lime-50 text-lime-800 ring-lime-200',
  },
  'Prinsip Perakaunan': {
    bm: 'Prinsip Perakaunan',
    en: 'Principles of Accounting',
    shortCode: 'PA',
    colorClass: 'bg-slate-100 text-slate-700 ring-slate-300',
  },
  Ekonomi: {
    bm: 'Ekonomi',
    en: 'Economics',
    shortCode: 'EK',
    colorClass: 'bg-orange-50 text-orange-700 ring-orange-200',
  },
  Perniagaan: {
    bm: 'Perniagaan',
    en: 'Business Studies',
    shortCode: 'PN',
    colorClass: 'bg-fuchsia-50 text-fuchsia-700 ring-fuchsia-200',
  },
  'Bahasa Tamil': {
    bm: 'Bahasa Tamil (தமிழ் மொழி)',
    en: 'Bahasa Tamil (தமிழ் மொழி)',
    shortCode: 'BT',
    colorClass: 'bg-red-50 text-red-700 ring-red-200',
    isTamil: true,
  },
  'Kesusasteraan Tamil': {
    bm: 'Kesusasteraan Tamil (தமிழ் இலக்கியம்)',
    en: 'Kesusasteraan Tamil (தமிழ் இலக்கியம்)',
    shortCode: 'KT',
    colorClass: 'bg-purple-50 text-purple-700 ring-purple-200',
    isTamil: true,
  },
};

export function isTamilSubject(subject: string): boolean {
  return subject === 'Bahasa Tamil' || subject === 'Kesusasteraan Tamil';
}

export const DAILY_VIEW_LIMIT = 100;
export const DAILY_EXPORT_LIMIT = 5;
export const GUEST_PREVIEW_LIMIT = 5;
export const QUESTIONS_PER_PAGE = 20;
