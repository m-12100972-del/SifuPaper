import type { Language } from '../types';

export interface Translations {
  brandTagline: string;
  worksheetCart: string;
  signIn: string;
  signUp: string;
  signOut: string;
  addQuestion: string;
  localPreviewBadge: string;
  supabaseConnectedBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  guestBannerTitle: string;
  guestBannerDesc: string;
  guestBannerCta: string;
  allSubjects: string;
  allPapers: string;
  paper1: string;
  paper2: string;
  allYears: string;
  searchPlaceholder: string;
  clearFilters: string;
  subjectLabel: string;
  paperLabel: string;
  yearLabel: string;
  totalQuestionsFound: (count: number) => string;
  showingRange: (start: number, end: number, total: number) => string;
  markUnit: (marks: number) => string;
  viewAnswer: string;
  hideAnswer: string;
  answerSchemeTitle: string;
  answerLockedHint: string;
  askAiTutor: string;
  addToWorksheet: string;
  addedToWorksheet: string;
  noQuestionsTitle: string;
  noQuestionsDesc: string;
  prevPage: string;
  nextPage: string;
  pageOf: (page: number, totalPages: number) => string;
  floatingBarSummary: (count: number, marks: number) => string;
  previewAndPrint: string;
  clearSelection: string;
  dailyViewsLabel: string;
  dailyExportsLabel: string;
  viewLimitTitle: string;
  viewLimitDesc: string;
  exportLimitToast: string;
  copyBlockedToast: string;
  tamilScriptBadge: string;
  // Auth Modal
  authTitleSignIn: string;
  authTitleSignUp: string;
  authEmailLabel: string;
  authPasswordLabel: string;
  authFullNameLabel: string;
  authSwitchToSignUp: string;
  authSwitchToSignIn: string;
  authDemoHint: string;
  authQuickStudent: string;
  authQuickAdmin: string;
  authClose: string;
  // AI Tutor Drawer
  aiTutorTitle: string;
  aiTutorSubtitle: string;
  aiTutorWelcome: string;
  aiTutorPlaceholder: string;
  aiTutorSend: string;
  aiTutorThinking: string;
  aiTutorQuickHints: string[];
  aiTutorProviderLocal: string;
  aiTutorProviderLive: string;
  // Admin Modal
  adminModalTitle: string;
  adminTabSingle: string;
  adminTabBulk: string;
  adminCodeLabel: string;
  adminTopicLabel: string;
  adminMarksLabel: string;
  adminQuestionBmLabel: string;
  adminQuestionEnLabel: string;
  adminAnswerSchemeLabel: string;
  adminAnswerSchemeEnLabel: string;
  adminSaveQuestion: string;
  adminSavedSuccess: string;
  adminDownloadJsonTemplate: string;
  adminDownloadCsvTemplate: string;
  adminUploadFileLabel: string;
  adminPasteJsonLabel: string;
  adminValidatePreview: string;
  adminValidCount: (count: number) => string;
  adminInvalidCount: (count: number) => string;
  adminImportButton: (count: number) => string;
  adminImportSuccess: (count: number) => string;
  // Worksheet Builder
  worksheetBackToBank: string;
  worksheetTitle: string;
  worksheetSubtitle: string;
  worksheetHeaderSettings: string;
  worksheetSchoolName: string;
  worksheetExamTitle: string;
  worksheetSubjectField: string;
  worksheetTimeAllowed: string;
  worksheetStudentName: string;
  worksheetClassField: string;
  worksheetInstructions: string;
  worksheetIncludeAnswers: string;
  worksheetPrintPdf: string;
  worksheetEmptyTitle: string;
  worksheetEmptyDesc: string;
  worksheetMoveUp: string;
  worksheetMoveDown: string;
  worksheetRemove: string;
  worksheetTotalMarks: string;
  worksheetTotalQuestions: string;
  worksheetAnswerPageTitle: string;
  worksheetWatermarkNote: string;
  worksheetEndOfPaper: string;
  // Roles
  roleAdmin: string;
  roleStudent: string;
  roleTeacher: string;
  backToTop: string;
  deleteQuestionConfirm: string;
  deleteQuestion: string;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  bm: {
    brandTagline: 'Bank Soalan SPM & Tutor AI',
    worksheetCart: 'Lembaran',
    signIn: 'Log Masuk',
    signUp: 'Daftar',
    signOut: 'Log Keluar',
    addQuestion: 'Tambah Soalan',
    localPreviewBadge: 'Mod Pratonton Tempatan',
    supabaseConnectedBadge: 'Supabase Disambungkan',
    heroTitle: 'Bank Soalan SPM (KSSM) Dwibahasa',
    heroSubtitle:
      'Merangkumi semua 16 subjek rasmi KSSM dengan sokongan formula KaTeX, skrip Tamil Unicode, Tutor AI langkah demi langkah, dan penjana kertas soalan A4.',
    guestBannerTitle: 'Pratonton Tetamu: 5 soalan dipaparkan',
    guestBannerDesc:
      'Log masuk atau daftar secara percuma untuk membuka akses penuh ke semua 2,000+ soalan SPM, Skema Jawapan rasmi, dan penjana lembaran kerja tanpa had.',
    guestBannerCta: 'Log Masuk untuk Buka Semua',
    allSubjects: 'Semua Subjek (16)',
    allPapers: 'Semua Kertas',
    paper1: 'Kertas 1',
    paper2: 'Kertas 2',
    allYears: 'Semua Tahun / Sumber',
    searchPlaceholder: 'Cari kata kunci, topik, atau kod soalan (cth: MT-2024)...',
    clearFilters: 'Set Semula',
    subjectLabel: 'Subjek KSSM',
    paperLabel: 'Kertas',
    yearLabel: 'Tahun / Sumber',
    totalQuestionsFound: (n) => `${n} soalan ditemui`,
    showingRange: (start, end, total) => `Memaparkan ${start}–${end} daripada ${total} soalan`,
    markUnit: (m) => `[${m} markah]`,
    viewAnswer: 'Lihat Skema Jawapan',
    hideAnswer: 'Sembunyi Skema Jawapan',
    answerSchemeTitle: 'Skema Jawapan Rasmi / Rubrik Pemarkahan',
    answerLockedHint: 'Sila log masuk untuk melihat skema jawapan penuh.',
    askAiTutor: 'Tanya Tutor AI',
    addToWorksheet: 'Tambah ke Lembaran',
    addedToWorksheet: 'Ditambah',
    noQuestionsTitle: 'Tiada soalan sepadan',
    noQuestionsDesc: 'Cuba tukar subjek, kertas, tahun, atau kata kunci carian anda.',
    prevPage: 'Sebelumnya',
    nextPage: 'Seterusnya',
    pageOf: (p, t) => `Halaman ${p} / ${t}`,
    floatingBarSummary: (c, m) => `Pratonton & Cetak Lembaran (${c} soalan | ${m} jumlah markah)`,
    previewAndPrint: 'Pratonton & Cetak',
    clearSelection: 'Kosongkan',
    dailyViewsLabel: 'Paparan Harian',
    dailyExportsLabel: 'Eksport PDF',
    viewLimitTitle: 'Had Paparan Harian Dicapai',
    viewLimitDesc:
      'Anda telah mencapai had keselamatan 100 paparan soalan hari ini bagi melindungi hak cipta bank soalan. Sila cuba semula esok.',
    exportLimitToast:
      'Had maksimum 5 eksport / cetakan lembaran kerja sehari telah dicapai. Cuba lagi esok.',
    copyBlockedToast:
      'Kandungan soalan dilindungi. Gunakan fungsi Lembaran Kerja rasmi untuk mencetak.',
    tamilScriptBadge: 'Skrip Tamil Unicode (Noto Sans Tamil)',
    authTitleSignIn: 'Log Masuk ke SifuPaper',
    authTitleSignUp: 'Daftar Akaun Baharu',
    authEmailLabel: 'Alamat E-mel',
    authPasswordLabel: 'Kata Laluan',
    authFullNameLabel: 'Nama Penuh',
    authSwitchToSignUp: 'Belum ada akaun? Daftar sekarang',
    authSwitchToSignIn: 'Sudah mempunyai akaun? Log masuk',
    authDemoHint: 'Mod Pratonton Tempatan aktif. Anda boleh log masuk menggunakan akaun demo di bawah atau daftar e-mel baharu:',
    authQuickStudent: 'Demo Pelajar',
    authQuickAdmin: 'Demo Admin',
    authClose: 'Tutup',
    aiTutorTitle: 'Tutor AI SifuPaper',
    aiTutorSubtitle: 'Bimbingan SPM langkah demi langkah (titik akhir pelayan selamat)',
    aiTutorWelcome:
      'Salam sejahtera! Saya boleh bantu merungkai soalan SPM ini langkah demi langkah tanpa terus merosakkan latihan anda. Tekan butang pantas atau taip soalan anda di bawah.',
    aiTutorPlaceholder: 'Tanya langkah, rumus, atau kata kunci markah...',
    aiTutorSend: 'Hantar',
    aiTutorThinking: 'Tutor AI sedang menyediakan panduan...',
    aiTutorQuickHints: [
      'Berikan langkah pertama',
      'Apakah rumus / konsep utama?',
      'Terangkan pembahagian markah',
      'Kesilapan biasa pelajar',
    ],
    aiTutorProviderLocal: 'Panduan Tempatan Selamat',
    aiTutorProviderLive: 'AI Pelayan Aktif',
    adminModalTitle: 'Pengurus Soalan Admin',
    adminTabSingle: 'Soalan Tunggal',
    adminTabBulk: 'Import Pukal (JSON / CSV)',
    adminCodeLabel: 'Kod Soalan (pilihan, dijana automatik jika kosong)',
    adminTopicLabel: 'Topik / Bab KSSM',
    adminMarksLabel: 'Markah',
    adminQuestionBmLabel: 'Teks Soalan (Bahasa Melayu / Tamil)',
    adminQuestionEnLabel: 'Teks Soalan (English / Tamil)',
    adminAnswerSchemeLabel: 'Skema Jawapan (BM / Tamil)',
    adminAnswerSchemeEnLabel: 'Skema Jawapan (EN - pilihan)',
    adminSaveQuestion: 'Simpan Soalan ke Bank',
    adminSavedSuccess: 'Soalan berjaya ditambah!',
    adminDownloadJsonTemplate: 'Muat Turun Templat JSON',
    adminDownloadCsvTemplate: 'Muat Turun Templat CSV',
    adminUploadFileLabel: 'Muat naik fail .json atau .csv',
    adminPasteJsonLabel: 'Atau tampal JSON mentah terus di sini',
    adminValidatePreview: 'Sahkan & Pratonton',
    adminValidCount: (n) => `Sah: ${n} soalan sedia diimport`,
    adminInvalidCount: (n) => `${n} baris mempunyai ralat skema`,
    adminImportButton: (n) => `Import ${n} Soalan Secara Pukal`,
    adminImportSuccess: (n) => `${n} soalan berjaya diimport ke pangkalan data!`,
    worksheetBackToBank: 'Kembali ke Bank Soalan',
    worksheetTitle: 'Pembina Lembaran Kerja & Pratonton Cetak A4',
    worksheetSubtitle: 'Susun semula soalan, sunting kepala kertas SPM rasmi, dan eksport ke PDF bersih.',
    worksheetHeaderSettings: 'Tetapan Kepala Kertas SPM',
    worksheetSchoolName: 'Nama Sekolah',
    worksheetExamTitle: 'Tajuk Peperiksaan / Ujian',
    worksheetSubjectField: 'Mata Pelajaran',
    worksheetTimeAllowed: 'Masa Dibenarkan',
    worksheetStudentName: 'Label Nama Murid',
    worksheetClassField: 'Label Kelas',
    worksheetInstructions: 'Arahan Calon',
    worksheetIncludeAnswers: 'Sertakan Skema Jawapan di Halaman Terakhir Berasingan',
    worksheetPrintPdf: 'Cetak / Simpan sebagai PDF',
    worksheetEmptyTitle: 'Lembaran kerja anda masih kosong',
    worksheetEmptyDesc: 'Pilih soalan daripada Bank Soalan menggunakan butang "+ Tambah ke Lembaran".',
    worksheetMoveUp: 'Naik',
    worksheetMoveDown: 'Turun',
    worksheetRemove: 'Buang',
    worksheetTotalMarks: 'Jumlah Markah',
    worksheetTotalQuestions: 'Bilangan Soalan',
    worksheetAnswerPageTitle: 'SKEMA JAWAPAN / MARKING SCHEME',
    worksheetWatermarkNote: 'Tera air keselamatan pepenjuru dipaparkan pada setiap halaman cetakan PDF.',
    worksheetEndOfPaper: 'KERTAS SOALAN TAMAT',
    roleAdmin: 'Admin',
    roleStudent: 'Pelajar',
    roleTeacher: 'Guru',
    backToTop: 'Ke Atas',
    deleteQuestionConfirm: 'Padam soalan ini daripada bank soalan?',
    deleteQuestion: 'Padam',
  },
  en: {
    brandTagline: 'SPM Question Bank & AI Tutor',
    worksheetCart: 'Worksheet',
    signIn: 'Sign In',
    signUp: 'Sign Up',
    signOut: 'Sign Out',
    addQuestion: 'Add Question',
    localPreviewBadge: 'Local Preview Mode',
    supabaseConnectedBadge: 'Supabase Connected',
    heroTitle: 'Bilingual Malaysian SPM (KSSM) Question Bank',
    heroSubtitle:
      'All 16 official KSSM subjects with crisp KaTeX math rendering, Tamil Unicode support, step-by-step AI Tutor, and A4 Exam Worksheet Generator.',
    guestBannerTitle: 'Guest Preview: showing 5 sample questions',
    guestBannerDesc:
      'Sign in or create a free account to unlock all 2,000+ SPM questions, official Answer Schemes, and A4 PDF worksheet exports.',
    guestBannerCta: 'Sign In to Unlock All',
    allSubjects: 'All Subjects (16)',
    allPapers: 'All Papers',
    paper1: 'Paper 1',
    paper2: 'Paper 2',
    allYears: 'All Years / Sources',
    searchPlaceholder: 'Search by keyword, topic, or question code (e.g. MT-2024)...',
    clearFilters: 'Reset',
    subjectLabel: 'KSSM Subject',
    paperLabel: 'Paper',
    yearLabel: 'Year / Source',
    totalQuestionsFound: (n) => `${n} questions found`,
    showingRange: (start, end, total) => `Showing ${start}–${end} of ${total} questions`,
    markUnit: (m) => `[${m} ${m === 1 ? 'mark' : 'marks'}]`,
    viewAnswer: 'View Answer / Skema Jawapan',
    hideAnswer: 'Hide Answer Scheme',
    answerSchemeTitle: 'Answer Scheme / Marking Rubric',
    answerLockedHint: 'Please sign in to unlock the full answer scheme.',
    askAiTutor: 'Ask AI Tutor',
    addToWorksheet: 'Add to Worksheet',
    addedToWorksheet: 'Added',
    noQuestionsTitle: 'No matching questions',
    noQuestionsDesc: 'Try adjusting your subject, paper, year, or search keyword.',
    prevPage: 'Previous',
    nextPage: 'Next',
    pageOf: (p, t) => `Page ${p} / ${t}`,
    floatingBarSummary: (c, m) => `Preview & Print Worksheet (${c} questions | ${m} total marks)`,
    previewAndPrint: 'Preview & Print',
    clearSelection: 'Clear',
    dailyViewsLabel: 'Daily Views',
    dailyExportsLabel: 'PDF Exports',
    viewLimitTitle: 'Daily View Limit Reached',
    viewLimitDesc:
      'You have reached the anti-scraping safety limit of 100 question views today. Please come back tomorrow to continue revising.',
    exportLimitToast:
      'Daily limit reached (max 5 worksheet exports per day). Please try again tomorrow.',
    copyBlockedToast:
      'Question content is protected. Use the official Worksheet Builder to print.',
    tamilScriptBadge: 'Tamil Unicode Script (Noto Sans Tamil)',
    authTitleSignIn: 'Sign In to SifuPaper',
    authTitleSignUp: 'Create Your Account',
    authEmailLabel: 'Email Address',
    authPasswordLabel: 'Password',
    authFullNameLabel: 'Full Name',
    authSwitchToSignUp: "Don't have an account? Sign up",
    authSwitchToSignIn: 'Already have an account? Sign in',
    authDemoHint:
      'Local Preview Mode is active. Sign in instantly with a demo account below or register a new email:',
    authQuickStudent: 'Demo Student',
    authQuickAdmin: 'Demo Admin',
    authClose: 'Close',
    aiTutorTitle: 'SifuPaper AI Tutor',
    aiTutorSubtitle: 'Step-by-step SPM exam guidance (secure server-side endpoint)',
    aiTutorWelcome:
      'Hi! I can guide you through this SPM question step by step without spoiling your practice. Choose a quick prompt or ask your own question below.',
    aiTutorPlaceholder: 'Ask about a step, formula, or mark keyword...',
    aiTutorSend: 'Send',
    aiTutorThinking: 'AI Tutor is preparing your step-by-step guidance...',
    aiTutorQuickHints: [
      'Give me the first step',
      'What formula / concept applies?',
      'Explain the mark allocation',
      'Common student mistakes',
    ],
    aiTutorProviderLocal: 'Secure Local Guidance',
    aiTutorProviderLive: 'Live Server AI',
    adminModalTitle: 'Admin Question Manager',
    adminTabSingle: 'Single Question',
    adminTabBulk: 'Bulk Import (JSON / CSV)',
    adminCodeLabel: 'Question Code (optional, auto-generated if empty)',
    adminTopicLabel: 'KSSM Topic / Chapter',
    adminMarksLabel: 'Marks',
    adminQuestionBmLabel: 'Question Text (Bahasa Melayu / Tamil)',
    adminQuestionEnLabel: 'Question Text (English / Tamil)',
    adminAnswerSchemeLabel: 'Answer Scheme (BM / Tamil)',
    adminAnswerSchemeEnLabel: 'Answer Scheme (EN - optional)',
    adminSaveQuestion: 'Save Question to Bank',
    adminSavedSuccess: 'Question saved successfully!',
    adminDownloadJsonTemplate: 'Download Sample JSON Template',
    adminDownloadCsvTemplate: 'Download Sample CSV Template',
    adminUploadFileLabel: 'Upload .json or .csv file',
    adminPasteJsonLabel: 'Or paste raw JSON directly here',
    adminValidatePreview: 'Validate & Preview',
    adminValidCount: (n) => `Valid: ${n} questions ready to import`,
    adminInvalidCount: (n) => `${n} rows have schema errors`,
    adminImportButton: (n) => `Import ${n} Questions`,
    adminImportSuccess: (n) => `${n} questions imported into the database!`,
    worksheetBackToBank: 'Back to Question Bank',
    worksheetTitle: 'Worksheet Builder & A4 Print Preview',
    worksheetSubtitle: 'Reorder questions, edit the official SPM header, and export a clean A4 PDF.',
    worksheetHeaderSettings: 'Official SPM Exam Header',
    worksheetSchoolName: 'School Name',
    worksheetExamTitle: 'Exam / Assessment Title',
    worksheetSubjectField: 'Subject',
    worksheetTimeAllowed: 'Time Allowed',
    worksheetStudentName: 'Student Name Field',
    worksheetClassField: 'Class Field',
    worksheetInstructions: 'Instructions to Candidates',
    worksheetIncludeAnswers: 'Include Answer Scheme on Separate Last Page',
    worksheetPrintPdf: 'Print / Save as PDF',
    worksheetEmptyTitle: 'Your worksheet is empty',
    worksheetEmptyDesc: 'Select questions from the Question Bank using the "+ Add to Worksheet" button.',
    worksheetMoveUp: 'Up',
    worksheetMoveDown: 'Down',
    worksheetRemove: 'Remove',
    worksheetTotalMarks: 'Total Marks',
    worksheetTotalQuestions: 'Questions',
    worksheetAnswerPageTitle: 'ANSWER SCHEME / SKEMA JAWAPAN',
    worksheetWatermarkNote: 'Diagonal security watermark is stamped across every printed PDF page.',
    worksheetEndOfPaper: 'END OF QUESTION PAPER',
    roleAdmin: 'Admin',
    roleStudent: 'Student',
    roleTeacher: 'Teacher',
    backToTop: 'Back to Top',
    deleteQuestionConfirm: 'Delete this question from the question bank?',
    deleteQuestion: 'Delete',
  },
};
