# SifuPaper

A modern, production-ready **Malaysian SPM (KSSM) Question Bank, AI Tutor & Exam Worksheet Generator** built with React (Vite + TypeScript), Tailwind CSS, Lucide Icons, KaTeX, and Supabase.

## Key Features

1. **Bilingual Interface (`BM | EN`) & Tamil Unicode Compliance**
   - Global toggle switches all UI strings, filters, buttons, and question content between Bahasa Melayu and English.
   - **Bahasa Tamil** and **Kesusasteraan Tamil** questions and answers always render in Tamil Unicode script using **Noto Sans Tamil**, regardless of BM or EN mode.
2. **All 16 Official SPM (KSSM) Subjects & Smart Filters**
   - Subject dropdown covering Bahasa Melayu, Bahasa Inggeris (CEFR), Matematik, Matematik Tambahan, Sejarah, Sains, Fizik, Kimia, Biologi, Pendidikan Moral, Pendidikan Islam, Prinsip Perakaunan, Ekonomi, Perniagaan, Bahasa Tamil (தமிழ் மொழி), and Kesusasteraan Tamil (தமிழ் இலக்கியம்).
   - Filter by Paper (`All`, `Paper 1`, `Paper 2`), Year/Source (`2025 SPM`–`2021 SPM`, `Percubaan Negeri`), and instant keyword/topic/code search.
   - KaTeX math rendering inside questions, answer schemes, and AI Tutor guidance.
3. **Scalable Pagination & Admin Bulk Import (2,000+ Questions)**
   - Renders **20 questions per page** with smooth pagination and live counts.
   - Admin-only **+ Add Question** manager with:
     - **Single Question** form + live KaTeX/Unicode preview.
     - **Bulk Import (JSON / CSV)** with downloadable sample templates, file upload, raw JSON paste, schema validation, live valid/error count preview, and chunked batch inserts.
   - Pre-seeded with **24 realistic SPM questions** covering all 16 subjects.
4. **Exam-Ready Worksheet Builder & A4 Print/PDF Export**
   - Floating bottom bar showing selected question count & total marks.
   - Editable Official SPM Exam Header (School Name, Exam Title, Subject, Time Allowed, Student Name & Class, Instructions, auto-calculated Total Marks).
   - Question reordering (up/down), removal, and optional **Answer Scheme on Separate Last Page**.
   - Clean `@media print` A4 formatting (`break-inside: avoid`, hidden app chrome) and a diagonal security watermark stamped across every printed page with the user's email and `SifuPaper`.
5. **Security, Auth & Anti-Scraping**
   - Complete Supabase SQL schema and strict Row Level Security in [`supabase/schema.sql`](./supabase/schema.sql):
     - Guests see **5 preview questions**.
     - Logged-in students/teachers have **read-only** access.
     - Only **admin** users can insert, update, or delete questions.
   - Graceful fallback to `localStorage` (**Local Preview Mode**) when Supabase keys are not yet configured in `.env`.
   - Demo accounts in Local Preview Mode:
     - Student: `student@sifupaper.my` / `student123`
     - Admin: `admin@sifupaper.my` / `admin123`
   - Anti-copy protections (`user-select: none`, disabled context menu & copy on question cards).
   - Daily per-user usage limits: **100 question views/day** and **5 worksheet exports/day**.
   - Server-side AI Tutor endpoint at `/api/ai-tutor` (Vite dev middleware + serverless handler in [`api/ai-tutor.ts`](./api/ai-tutor.ts)). API keys are never exposed to the browser.

## Getting Started

```bash
cp .env.example .env
npm install
npm run dev
```

### Connecting Supabase
1. Create a Supabase project and run [`supabase/schema.sql`](./supabase/schema.sql) in the SQL Editor.
2. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to `.env`.
3. Sign up in the app, then promote your owner account to admin in SQL:
   ```sql
   update public.profiles set role = 'admin' where email = 'your-email@example.com';
   ```

### Enabling Live AI Tutor
Set `GEMINI_API_KEY` or `OPENAI_API_KEY` in your **server environment** (never prefix with `VITE_`). When unset, `/api/ai-tutor` returns structured local SPM exam guidance so the drawer works immediately out of the box.
