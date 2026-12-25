import { SEED_QUESTIONS } from '../data/seedQuestions';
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
  type UserProfile,
} from '../types';
import { isSupabaseConfigured, supabase } from './supabase';

const QUESTIONS_KEY = 'sifupaper_questions_v1';
const LOCAL_USERS_KEY = 'sifupaper_local_users_v1';
const LOCAL_SESSION_KEY = 'sifupaper_local_session_v1';

interface LocalAccountRecord {
  id: string;
  email: string;
  passwordHash: string;
  role: 'student' | 'teacher' | 'admin';
  full_name: string;
}

// Lightweight deterministic hash for local preview demo auth (never used for real secrets)
function localPreviewHash(input: string): string {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return `sp_${(hash >>> 0).toString(16)}`;
}

function getDefaultLocalAccounts(): LocalAccountRecord[] {
  return [
    {
      id: 'local-student-001',
      email: 'student@sifupaper.my',
      passwordHash: localPreviewHash('student123'),
      role: 'student',
      full_name: 'Aiman Hakim (Pelajar SPM)',
    },
    {
      id: 'local-admin-001',
      email: 'admin@sifupaper.my',
      passwordHash: localPreviewHash('admin123'),
      role: 'admin',
      full_name: 'Cikgu Sifu (Admin)',
    },
  ];
}

function readLocalAccounts(): LocalAccountRecord[] {
  try {
    const raw = localStorage.getItem(LOCAL_USERS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as LocalAccountRecord[];
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // ignore
  }
  const defaults = getDefaultLocalAccounts();
  localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(defaults));
  return defaults;
}

export function getLocalSession(): UserProfile | null {
  try {
    const raw = localStorage.getItem(LOCAL_SESSION_KEY);
    return raw ? (JSON.parse(raw) as UserProfile) : null;
  } catch {
    return null;
  }
}

export function saveLocalSession(profile: UserProfile | null): void {
  if (!profile) {
    localStorage.removeItem(LOCAL_SESSION_KEY);
    return;
  }
  localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify(profile));
}

export function localSignIn(email: string, password: string): UserProfile {
  const normalized = email.trim().toLowerCase();
  const accounts = readLocalAccounts();
  const match = accounts.find((a) => a.email.toLowerCase() === normalized);
  if (!match || match.passwordHash !== localPreviewHash(password)) {
    throw new Error('Invalid email or password.');
  }
  const profile: UserProfile = {
    id: match.id,
    email: match.email,
    role: match.role,
    full_name: match.full_name,
  };
  saveLocalSession(profile);
  return profile;
}

export function localSignUp(
  email: string,
  password: string,
  fullName: string
): UserProfile {
  const normalized = email.trim().toLowerCase();
  if (!normalized.includes('@')) {
    throw new Error('Please enter a valid email address.');
  }
  if (password.length < 6) {
    throw new Error('Password must be at least 6 characters.');
  }
  const accounts = readLocalAccounts();
  if (accounts.some((a) => a.email.toLowerCase() === normalized)) {
    throw new Error('An account with this email already exists.');
  }
  const newAccount: LocalAccountRecord = {
    id: `local-${crypto.randomUUID()}`,
    email: normalized,
    passwordHash: localPreviewHash(password),
    role: 'student',
    full_name: fullName.trim() || normalized.split('@')[0],
  };
  localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify([...accounts, newAccount]));
  const profile: UserProfile = {
    id: newAccount.id,
    email: newAccount.email,
    role: newAccount.role,
    full_name: newAccount.full_name,
  };
  saveLocalSession(profile);
  return profile;
}

export function generateQuestionCode(
  subject: SPMSubject,
  year: SPMYearSource,
  paper: PaperType,
  indexHint?: number
): string {
  const subCode = SUBJECT_DISPLAY_LABELS[subject]?.shortCode ?? 'SP';
  const yearCode = year.startsWith('20') ? year.slice(0, 4) : 'TR';
  const paperCode = paper === 'Paper 1' ? 'P1' : 'P2';
  const timestamp = Date.now().toString(36).toUpperCase();
  const randomSuffix = Math.random().toString(36).slice(2, 7).toUpperCase();
  const indexPart = String(indexHint ?? 0).padStart(3, '0');
  return `SPM-${subCode}-${yearCode}-${paperCode}-${timestamp}-${randomSuffix}-${indexPart}`;
}

export function readLocalQuestions(): Question[] {
  try {
    const raw = localStorage.getItem(QUESTIONS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Question[];
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // ignore
  }
  localStorage.setItem(QUESTIONS_KEY, JSON.stringify(SEED_QUESTIONS));
  return SEED_QUESTIONS;
}

function writeLocalQuestions(questions: Question[]): void {
  localStorage.setItem(QUESTIONS_KEY, JSON.stringify(questions));
}

export async function fetchQuestions(): Promise<Question[]> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('questions')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.warn('Supabase fetch fallback to localStorage:', error.message);
      return readLocalQuestions();
    }
    return (data ?? []) as Question[];
  }
  return readLocalQuestions();
}

export async function insertQuestion(input: QuestionInput): Promise<Question> {
  const now = new Date().toISOString();
  const code = input.code?.trim() || generateQuestionCode(input.subject, input.year, input.paper);
  const newQuestion: Question = {
    id: crypto.randomUUID(),
    code,
    subject: input.subject,
    paper: input.paper,
    topic: input.topic.trim(),
    year: input.year,
    question_bm: input.question_bm.trim(),
    question_en: input.question_en.trim() || input.question_bm.trim(),
    marks: Number(input.marks),
    answer_scheme: input.answer_scheme.trim(),
    answer_scheme_en: input.answer_scheme_en?.trim() || undefined,
    is_preview: Boolean(input.is_preview),
    created_at: now,
  };

  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('questions')
      .insert({
        code: newQuestion.code,
        subject: newQuestion.subject,
        paper: newQuestion.paper,
        topic: newQuestion.topic,
        year: newQuestion.year,
        question_bm: newQuestion.question_bm,
        question_en: newQuestion.question_en,
        marks: newQuestion.marks,
        answer_scheme: newQuestion.answer_scheme,
        answer_scheme_en: newQuestion.answer_scheme_en ?? null,
        is_preview: newQuestion.is_preview,
      })
      .select('*')
      .single();

    if (error) throw new Error(error.message);
    return data as Question;
  }

  const current = readLocalQuestions();
  writeLocalQuestions([newQuestion, ...current]);
  return newQuestion;
}

export async function bulkInsertQuestions(
  items: QuestionInput[],
  onProgress?: (inserted: number, total: number) => void
): Promise<Question[]> {
  const now = Date.now();
  const seenByCode = new Map<string, Question>();

  items.forEach((input, idx) => {
    const code =
      input.code?.trim() ||
      generateQuestionCode(input.subject, input.year, input.paper, idx + 1);
    const preparedItem: Question = {
      id: crypto.randomUUID(),
      code,
      subject: input.subject,
      paper: input.paper,
      topic: input.topic.trim(),
      year: input.year,
      question_bm: input.question_bm.trim(),
      question_en: input.question_en.trim() || input.question_bm.trim(),
      marks: Number(input.marks),
      answer_scheme: input.answer_scheme.trim(),
      answer_scheme_en: input.answer_scheme_en?.trim() || undefined,
      is_preview: Boolean(input.is_preview),
      created_at: new Date(now - idx * 1000).toISOString(),
    };
    // Deduplicate identical custom codes inside the same import batch
    // so PostgreSQL upsert never hits "cannot affect row a second time".
    seenByCode.set(code, preparedItem);
  });

  const prepared = Array.from(seenByCode.values());

  if (isSupabaseConfigured && supabase) {
    const batchSize = 100;
    const insertedAll: Question[] = [];
    for (let i = 0; i < prepared.length; i += batchSize) {
      const batch = prepared.slice(i, i + batchSize).map((q) => ({
        code: q.code,
        subject: q.subject,
        paper: q.paper,
        topic: q.topic,
        year: q.year,
        question_bm: q.question_bm,
        question_en: q.question_en,
        marks: q.marks,
        answer_scheme: q.answer_scheme,
        answer_scheme_en: q.answer_scheme_en ?? null,
        is_preview: q.is_preview ?? false,
      }));
      const { data, error } = await supabase
        .from('questions')
        .upsert(batch, { onConflict: 'code' })
        .select('*');
      if (error) {
        throw new Error(`Batch ${Math.floor(i / batchSize) + 1} failed: ${error.message}`);
      }
      insertedAll.push(...((data ?? []) as Question[]));
      onProgress?.(Math.min(i + batch.length, prepared.length), prepared.length);
    }
    return insertedAll;
  }

  const current = readLocalQuestions();
  const upsertedCodes = new Set(prepared.map((q) => q.code));
  const remaining = current.filter((q) => !upsertedCodes.has(q.code));
  writeLocalQuestions([...prepared, ...remaining]);
  onProgress?.(prepared.length, prepared.length);
  return prepared;
}

export async function deleteQuestion(questionId: string): Promise<void> {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from('questions').delete().eq('id', questionId);
    if (error) throw new Error(error.message);
    return;
  }
  const current = readLocalQuestions();
  writeLocalQuestions(current.filter((q) => q.id !== questionId));
}

export interface BulkValidationResult {
  valid: QuestionInput[];
  errors: string[];
}

function normalizeSubject(raw: string): SPMSubject | null {
  const value = raw.trim().toLowerCase();
  const exact = SPM_SUBJECTS.find((s) => s.toLowerCase() === value);
  if (exact) return exact;
  const aliasMap: Record<string, SPMSubject> = {
    'english': 'Bahasa Inggeris (CEFR)',
    'bahasa inggeris': 'Bahasa Inggeris (CEFR)',
    'mathematics': 'Matematik (Mathematics)',
    'matematik': 'Matematik (Mathematics)',
    'add math': 'Matematik Tambahan (Additional Mathematics)',
    'add maths': 'Matematik Tambahan (Additional Mathematics)',
    'additional mathematics': 'Matematik Tambahan (Additional Mathematics)',
    'matematik tambahan': 'Matematik Tambahan (Additional Mathematics)',
    'science': 'Sains (Science)',
    'sains': 'Sains (Science)',
    'physics': 'Fizik (Physics)',
    'fizik': 'Fizik (Physics)',
    'chemistry': 'Kimia (Chemistry)',
    'kimia': 'Kimia (Chemistry)',
    'biology': 'Biologi (Biology)',
    'biologi': 'Biologi (Biology)',
    'history': 'Sejarah',
  };
  return aliasMap[value] ?? null;
}

function normalizePaper(raw: string): PaperType | null {
  const value = raw.trim().toLowerCase();
  if (value === 'paper 1' || value === 'kertas 1' || value === '1' || value === 'p1') {
    return 'Paper 1';
  }
  if (value === 'paper 2' || value === 'kertas 2' || value === '2' || value === 'p2') {
    return 'Paper 2';
  }
  return PAPER_OPTIONS.find((p) => p.toLowerCase() === value) ?? null;
}

function normalizeYear(raw: string): SPMYearSource | null {
  const value = raw.trim().toLowerCase();
  const exact = YEAR_OPTIONS.find((y) => y.toLowerCase() === value);
  if (exact) return exact;
  if (/^202[1-5]$/.test(value)) return `${value} SPM` as SPMYearSource;
  if (value.includes('percubaan') || value.includes('trial')) return 'Percubaan Negeri';
  return null;
}

export function validateQuestionArray(rows: unknown[]): BulkValidationResult {
  const valid: QuestionInput[] = [];
  const errors: string[] = [];

  rows.forEach((rawRow, idx) => {
    const rowNum = idx + 1;
    if (!rawRow || typeof rawRow !== 'object') {
      errors.push(`Row ${rowNum}: Must be a JSON object.`);
      return;
    }
    const r = rawRow as Record<string, unknown>;
    const subject = normalizeSubject(String(r.subject ?? ''));
    if (!subject) {
      errors.push(`Row ${rowNum}: Invalid subject "${String(r.subject ?? '')}".`);
      return;
    }
    const paper = normalizePaper(String(r.paper ?? ''));
    if (!paper) {
      errors.push(`Row ${rowNum}: Invalid paper "${String(r.paper ?? '')}" (use "Paper 1" or "Paper 2").`);
      return;
    }
    const year = normalizeYear(String(r.year ?? ''));
    if (!year) {
      errors.push(`Row ${rowNum}: Invalid year "${String(r.year ?? '')}".`);
      return;
    }
    const topic = String(r.topic ?? '').trim();
    const question_bm = String(r.question_bm ?? '').trim();
    const question_en = String(r.question_en ?? question_bm).trim();
    const answer_scheme = String(r.answer_scheme ?? '').trim();
    const marks = Number(r.marks);

    if (!topic) {
      errors.push(`Row ${rowNum}: Missing "topic".`);
      return;
    }
    if (!question_bm) {
      errors.push(`Row ${rowNum}: Missing "question_bm".`);
      return;
    }
    if (!Number.isFinite(marks) || marks <= 0 || marks > 100) {
      errors.push(`Row ${rowNum}: "marks" must be a number between 1 and 100.`);
      return;
    }
    if (!answer_scheme) {
      errors.push(`Row ${rowNum}: Missing "answer_scheme".`);
      return;
    }

    valid.push({
      code: r.code ? String(r.code).trim() : undefined,
      subject,
      paper,
      year,
      topic,
      marks,
      question_bm,
      question_en,
      answer_scheme,
      answer_scheme_en: r.answer_scheme_en ? String(r.answer_scheme_en).trim() : undefined,
      is_preview: Boolean(r.is_preview),
    });
  });

  return { valid, errors };
}

export function parseCsvToObjects(csvText: string): Record<string, string>[] {
  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentField = '';
  let inQuotes = false;

  for (let i = 0; i < csvText.length; i++) {
    const ch = csvText[i];
    const next = csvText[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        currentField += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        currentField += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        currentRow.push(currentField);
        currentField = '';
      } else if (ch === '\r' && next === '\n') {
        currentRow.push(currentField);
        rows.push(currentRow);
        currentRow = [];
        currentField = '';
        i++;
      } else if (ch === '\n' || ch === '\r') {
        currentRow.push(currentField);
        rows.push(currentRow);
        currentRow = [];
        currentField = '';
      } else {
        currentField += ch;
      }
    }
  }
  if (currentField.length > 0 || currentRow.length > 0) {
    currentRow.push(currentField);
    rows.push(currentRow);
  }

  const nonEmpty = rows.filter((r) => r.some((cell) => cell.trim() !== ''));
  if (nonEmpty.length < 2) return [];

  const headers = nonEmpty[0].map((h) => h.trim().toLowerCase());
  return nonEmpty.slice(1).map((cells) => {
    const obj: Record<string, string> = {};
    headers.forEach((header, idx) => {
      obj[header] = cells[idx] ?? '';
    });
    return obj;
  });
}
