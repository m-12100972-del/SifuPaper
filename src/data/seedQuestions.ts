import type { Question } from '../types';

export const SEED_QUESTIONS: Question[] = [
  // 1. Matematik Tambahan (LaTeX - Quadratic & Discriminant) [PREVIEW]
  {
    id: 'seed-mt-001',
    code: 'MT-2024-P2-001',
    subject: 'Matematik Tambahan (Additional Mathematics)',
    paper: 'Paper 2',
    topic: 'Fungsi Kuadratik / Quadratic Functions',
    year: '2024 SPM',
    marks: 5,
    is_preview: true,
    created_at: '2026-01-01T08:00:00Z',
    question_bm:
      'Diberi fungsi kuadratik $f(x) = 2x^2 - 4px + 5p + 2$, dengan keadaan $p$ ialah pemalar.\n\n(a) Ungkapkan $f(x)$ dalam bentuk verteks $a(x-h)^2 + k$. [2 markah]\n\n(b) Cari julat nilai $p$ jika graf $y = f(x)$ sentiasa berada di atas paksi-$x$. [3 markah]',
    question_en:
      'Given the quadratic function $f(x) = 2x^2 - 4px + 5p + 2$, where $p$ is a constant.\n\n(a) Express $f(x)$ in the vertex form $a(x-h)^2 + k$. [2 marks]\n\n(b) Find the range of values of $p$ if the graph of $y = f(x)$ lies strictly above the $x$-axis. [3 marks]',
    answer_scheme:
      '(a) $f(x) = 2(x^2 - 2px) + 5p + 2$\n$= 2[(x - p)^2 - p^2] + 5p + 2$  [K1]\n$= 2(x - p)^2 - 2p^2 + 5p + 2$  [N1]\n\n(b) Sentiasa di atas paksi-$x$ $\\Rightarrow b^2 - 4ac < 0$:\n$(-4p)^2 - 4(2)(5p + 2) < 0$  [K1]\n$16p^2 - 40p - 16 < 0$\n$2p^2 - 5p - 2 < 0$\nMenggunakan rumus kuadratik: $p = \\dfrac{5 \\pm \\sqrt{41}}{4}$  [K1]\n$\\dfrac{5 - \\sqrt{41}}{4} < p < \\dfrac{5 + \\sqrt{41}}{4}$  [N1]',
    answer_scheme_en:
      '(a) $f(x) = 2(x^2 - 2px) + 5p + 2$\n$= 2[(x - p)^2 - p^2] + 5p + 2$  [M1]\n$= 2(x - p)^2 - 2p^2 + 5p + 2$  [A1]\n\n(b) Graph strictly above the $x$-axis $\\Rightarrow b^2 - 4ac < 0$:\n$(-4p)^2 - 4(2)(5p + 2) < 0$  [M1]\n$16p^2 - 40p - 16 < 0 \\Rightarrow 2p^2 - 5p - 2 < 0$\nUsing quadratic formula: $p = \\dfrac{5 \\pm \\sqrt{41}}{4}$  [M1]\n$\\dfrac{5 - \\sqrt{41}}{4} < p < \\dfrac{5 + \\sqrt{41}}{4}$  [A1]',
  },
  // 2. Sejarah [PREVIEW]
  {
    id: 'seed-sj-001',
    code: 'SJ-2024-P2-002',
    subject: 'Sejarah',
    paper: 'Paper 2',
    topic: 'Pembinaan Negara dan Bangsa / Perlembagaan Persekutuan',
    year: '2024 SPM',
    marks: 4,
    is_preview: true,
    created_at: '2026-01-01T08:01:00Z',
    question_bm:
      'Suruhanjaya Reid telah dibentuk untuk merangka Perlembagaan Persekutuan Tanah Melayu yang merdeka pada tahun 1957.\n\nTerangkan dua ciri utama Perlembagaan Persekutuan Tanah Melayu 1957 yang mencerminkan semangat toleransi antara kaum. [4 markah]',
    question_en:
      'The Reid Commission was established to draft the Constitution of the Federation of Malaya prior to independence in 1957.\n\nExplain two key features of the 1957 Federation of Malaya Constitution that reflect the spirit of inter-ethnic compromise. [4 marks]',
    answer_scheme:
      '• **Kewarganegaraan (1m):** Prinsip *jus soli* diterima bagi mereka yang lahir selepas merdeka sebagai tanda tolak ansur kepada kaum bukan Melayu. (1m)\n• **Kedudukan Istimewa & Kepentingan Sah (1m):** Kedudukan istimewa orang Melayu dikekalkan manakala kepentingan sah kaum lain turut dilindungi. (1m)\n• **Bahasa & Agama (1m):** Bahasa Melayu sebagai bahasa kebangsaan dan Islam sebagai agama Persekutuan, namun agama lain bebas diamalkan. (1m)\n*(Terima mana-mana 2 fakta + huraian = 4 markah)*',
    answer_scheme_en:
      '• **Citizenship (1m):** The *jus soli* principle was accepted for those born after independence as a compromise to non-Malay communities. (1m)\n• **Special Position & Legitimate Interests (1m):** The special position of the Malays was safeguarded while legitimate interests of other communities were protected. (1m)\n• **Language & Religion (1m):** Bahasa Melayu as national language and Islam as religion of the Federation, while other religions may be practised in peace. (1m)\n*(Accept any 2 points + explanation = 4 marks)*',
  },
  // 3. Fizik [PREVIEW]
  {
    id: 'seed-fz-001',
    code: 'FZ-2025-P2-003',
    subject: 'Fizik (Physics)',
    paper: 'Paper 2',
    topic: 'Daya dan Gerakan I / Force and Motion I',
    year: '2025 SPM',
    marks: 4,
    is_preview: true,
    created_at: '2026-01-01T08:02:00Z',
    question_bm:
      'Sebuah troli berjisim $2.5\\text{ kg}$ bergerak dengan halaju seragam $4.0\\text{ m s}^{-1}$ sebelum melanggar sebuah troli pegun berjisim $1.5\\text{ kg}$. Selepas perlanggaran, kedua-dua troli itu bercantum dan bergerak bersama-sama.\n\n(a) Nyatakan prinsip fizik yang terlibat dalam situasi ini. [1 markah]\n\n(b) Hitungkan halaju sepunya kedua-dua troli selepas perlanggaran. [3 markah]',
    question_en:
      'A trolley of mass $2.5\\text{ kg}$ moves with a uniform velocity of $4.0\\text{ m s}^{-1}$ before colliding with a stationary trolley of mass $1.5\\text{ kg}$. After the collision, both trolleys stick together and move as one.\n\n(a) State the physics principle involved in this situation. [1 mark]\n\n(b) Calculate the common velocity of both trolleys after the collision. [3 marks]',
    answer_scheme:
      '(a) Prinsip Keabadian Momentum. [1m]\n\n(b) $m_1 u_1 + m_2 u_2 = (m_1 + m_2)v$  [K1]\n$(2.5)(4.0) + (1.5)(0) = (2.5 + 1.5)v$  [K1]\n$10.0 = 4.0v$\n$v = 2.5\\text{ m s}^{-1}$  [N1]',
    answer_scheme_en:
      '(a) Principle of Conservation of Momentum. [1m]\n\n(b) $m_1 u_1 + m_2 u_2 = (m_1 + m_2)v$  [M1]\n$(2.5)(4.0) + (1.5)(0) = (2.5 + 1.5)v$  [M1]\n$10.0 = 4.0v$\n$v = 2.5\\text{ m s}^{-1}$  [A1]',
  },
  // 4. Bahasa Tamil (தமிழ் மொழி) [PREVIEW - ALWAYS TAMIL UNICODE]
  {
    id: 'seed-bt-001',
    code: 'BT-2024-P2-004',
    subject: 'Bahasa Tamil',
    paper: 'Paper 2',
    topic: 'பழமொழி / இலக்கணம் (Peribahasa & Tatabahasa)',
    year: '2024 SPM',
    marks: 4,
    is_preview: true,
    created_at: '2026-01-01T08:03:00Z',
    question_bm:
      'கீழ்க்காணும் பழமொழியின் பொருளைத் தெளிவாக விளக்கி, அதனைச் சூழலுக்கு ஏற்ப ஒரு முழுமையான வாக்கியத்தில் அமைத்து எழுதுக.\n\n"கல்வி கரையில கற்பவர் நாள் சில"  [4 மதிப்பெண்கள்]',
    question_en:
      'கீழ்க்காணும் பழமொழியின் பொருளைத் தெளிவாக விளக்கி, அதனைச் சூழலுக்கு ஏற்ப ஒரு முழுமையான வாக்கியத்தில் அமைத்து எழுதுக.\n\n"கல்வி கரையில கற்பவர் நாள் சில"  [4 மதிப்பெண்கள்]',
    answer_scheme:
      '• **பொருள் (2 மதிப்பெண்கள்):** கல்வி என்பது எல்லை இல்லாத கடல் போன்றது; ஆனால் மனிதனின் வாழ்நாட்கள் மிகவும் குறைவானவை. எனவே கிடைத்த காலத்தை வீணடிக்காமல் பயனுள்ள கல்வியைத் தேர்ந்தெடுத்துக் கற்க வேண்டும்.\n• **வாக்கியம் (2 மதிப்பெண்கள்):** "கல்வி கரையில கற்பவர் நாள் சில" என்பதை உணர்ந்த அருள்மொழி, மாணவப் பருவத்திலேயே நேரத்தைத் திட்டமிட்டு அறிவியல் மற்றும் தமிழ் நூல்களை ஆழ்ந்து கற்றாள்.',
    answer_scheme_en:
      '• **பொருள் (2 மதிப்பெண்கள்):** கல்வி என்பது எல்லை இல்லாத கடல் போன்றது; ஆனால் மனிதனின் வாழ்நாட்கள் மிகவும் குறைவானவை. எனவே கிடைத்த காலத்தை வீணடிக்காமல் பயனுள்ள கல்வியைத் தேர்ந்தெடுத்துக் கற்க வேண்டும்.\n• **வாக்கியம் (2 மதிப்பெண்கள்):** "கல்வி கரையில கற்பவர் நாள் சில" என்பதை உணர்ந்த அருள்மொழி, மாணவப் பருவத்திலேயே நேரத்தைத் திட்டமிட்டு அறிவியல் மற்றும் தமிழ் நூல்களை ஆழ்ந்து கற்றாள்.',
  },
  // 5. Sains [PREVIEW]
  {
    id: 'seed-sc-001',
    code: 'SC-2023-P2-005',
    subject: 'Sains (Science)',
    paper: 'Paper 2',
    topic: 'Teknologi Hijau / Green Technology',
    year: '2023 SPM',
    marks: 3,
    is_preview: true,
    created_at: '2026-01-01T08:04:00Z',
    question_bm:
      'Penggunaan bahan api fosil secara berterusan dalam sektor pengangkutan meningkatkan jejak karbon negara.\n\n(a) Nyatakan satu gas rumah hijau utama yang dibebaskan oleh kenderaan bermotor. [1 markah]\n\n(b) Cadangkan dua langkah berkesan di bawah sektor pengangkutan Teknologi Hijau untuk mengurangkan kesan ini. [2 markah]',
    question_en:
      'Continuous use of fossil fuels in the transportation sector increases the nation’s carbon footprint.\n\n(a) State one major greenhouse gas emitted by motor vehicles. [1 mark]\n\n(b) Suggest two effective measures under the Green Technology transportation sector to reduce this impact. [2 marks]',
    answer_scheme:
      '(a) Karbon dioksida ($\\text{CO}_2$). [1m]\n\n(b) Mana-mana dua:\n1. Menggalakkan penggunaan kenderaan elektrik (EV) atau hibrid. [1m]\n2. Menggunakan pengangkutan awam seperti MRT, LRT dan bas elektrik. [1m]\n3. Menggunakan bahan api bio (biodiesel / bioetanol). [1m]',
    answer_scheme_en:
      '(a) Carbon dioxide ($\\text{CO}_2$). [1m]\n\n(b) Any two:\n1. Promote the use of electric vehicles (EV) or hybrid cars. [1m]\n2. Encourage public transportation such as MRT, LRT, and electric buses. [1m]\n3. Switch to renewable biofuels (biodiesel / bioethanol). [1m]',
  },
  // 6. Matematik Tambahan (Calculus - Integration)
  {
    id: 'seed-mt-002',
    code: 'MT-2025-P2-006',
    subject: 'Matematik Tambahan (Additional Mathematics)',
    paper: 'Paper 2',
    topic: 'Pengamiran / Integration',
    year: '2025 SPM',
    marks: 4,
    created_at: '2026-01-01T08:05:00Z',
    question_bm:
      'Nilaikan kamiran tentu berikut:\n\n$$\\int_{1}^{3} \\left(3x^2 - 4x + \\frac{2}{x^2}\\right) dx$$\n\nTunjukkan semua langkah pengiraan anda dengan jelas. [4 markah]',
    question_en:
      'Evaluate the following definite integral:\n\n$$\\int_{1}^{3} \\left(3x^2 - 4x + \\frac{2}{x^2}\\right) dx$$\n\nShow all your working clearly. [4 marks]',
    answer_scheme:
      '$\\int_{1}^{3} (3x^2 - 4x + 2x^{-2})\\,dx = \\left[x^3 - 2x^2 - \\dfrac{2}{x}\\right]_{1}^{3}$  [K2]\n$= \\left(3^3 - 2(3)^2 - \\dfrac{2}{3}\\right) - \\left(1^3 - 2(1)^2 - \\dfrac{2}{1}\\right)$  [K1]\n$= \\left(27 - 18 - \\dfrac{2}{3}\\right) - (1 - 2 - 2)$\n$= \\dfrac{25}{3} - (-3) = \\dfrac{34}{3}$ atau $11\\dfrac{1}{3}$  [N1]',
    answer_scheme_en:
      '$\\int_{1}^{3} (3x^2 - 4x + 2x^{-2})\\,dx = \\left[x^3 - 2x^2 - \\dfrac{2}{x}\\right]_{1}^{3}$  [M2]\n$= \\left(3^3 - 2(3)^2 - \\dfrac{2}{3}\\right) - \\left(1^3 - 2(1)^2 - \\dfrac{2}{1}\\right)$  [M1]\n$= \\left(27 - 18 - \\dfrac{2}{3}\\right) - (-3) = \\dfrac{34}{3}$ or $11\\dfrac{1}{3}$  [A1]',
  },
  // 7. Bahasa Melayu
  {
    id: 'seed-bm-001',
    code: 'BM-2024-P2-007',
    subject: 'Bahasa Melayu',
    paper: 'Paper 2',
    topic: 'Sistem dan Aplikasi Bahasa / Sintaksis',
    year: '2024 SPM',
    marks: 4,
    created_at: '2026-01-01T08:06:00Z',
    question_bm:
      'Tukarkan ayat aktif di bawah kepada ayat pasif tanpa mengubah maksud asalnya.\n\n(i) Pihak sekolah telah melancarkan program kitar semula pada minggu lalu. [2 markah]\n\n(ii) Saya akan menyiapkan tugasan Sejarah itu sebelum waktu rehat esok. [2 markah]',
    question_en:
      'Tukarkan ayat aktif di bawah kepada ayat pasif tanpa mengubah maksud asalnya.\n\n(i) Pihak sekolah telah melancarkan program kitar semula pada minggu lalu. [2 markah]\n\n(ii) Saya akan menyiapkan tugasan Sejarah itu sebelum waktu rehat esok. [2 markah]',
    answer_scheme:
      '(i) Program kitar semula telah dilancarkan oleh pihak sekolah pada minggu lalu. [2m]\n(ii) Tugasan Sejarah itu akan saya siapkan sebelum waktu rehat esok. [2m]\n*(Perhatikan hukum pasif kata ganti nama diri pertama: objek + kata bantu + KGND1 + kata kerja dasar tanpa imbuhan)*',
  },
  // 8. Bahasa Inggeris (CEFR)
  {
    id: 'seed-bi-001',
    code: 'BI-2024-P1-008',
    subject: 'Bahasa Inggeris (CEFR)',
    paper: 'Paper 1',
    topic: 'Reading & Use of English (Part 2: Cloze)',
    year: '2024 SPM',
    marks: 2,
    created_at: '2026-01-01T08:07:00Z',
    question_bm:
      'Baca petikan ringkas di bawah dan pilih perkataan yang paling tepat untuk setiap tempat kosong.\n\n"Digital literacy is no longer optional; students must learn how to verify online sources carefully _____ avoid spreading misinformation. _____ doing so, they become more responsible digital citizens." [2 markah]',
    question_en:
      'Read the short extract below and choose the best word to fill in each blank.\n\n"Digital literacy is no longer optional; students must learn how to verify online sources carefully _____ avoid spreading misinformation. _____ doing so, they become more responsible digital citizens." [2 marks]',
    answer_scheme:
      '1. **to** (infinitive of purpose: "to avoid spreading misinformation") [1m]\n2. **By** (preposition indicating method before gerund "doing so") [1m]',
    answer_scheme_en:
      '1. **to** (infinitive of purpose: "to avoid spreading misinformation") [1m]\n2. **By** (preposition indicating method before gerund "doing so") [1m]',
  },
  // 9. Matematik (Paper 2 - Linear Inequalities / Matrices)
  {
    id: 'seed-mm-001',
    code: 'MM-2025-P2-009',
    subject: 'Matematik (Mathematics)',
    paper: 'Paper 2',
    topic: 'Matriks / Matrices',
    year: '2025 SPM',
    marks: 4,
    created_at: '2026-01-01T08:08:00Z',
    question_bm:
      'Dengan menggunakan kaedah matriks, selesaikan persamaan linear serentak berikut:\n\n$$3x - 2y = 7$$\n$$x + 4y = 14$$\n\n[4 markah]',
    question_en:
      'Using the matrix method, solve the following simultaneous linear equations:\n\n$$3x - 2y = 7$$\n$$x + 4y = 14$$\n\n[4 marks]',
    answer_scheme:
      '$\\begin{pmatrix} 3 & -2 \\\\ 1 & 4 \\end{pmatrix} \\begin{pmatrix} x \\\\ y \\end{pmatrix} = \\begin{pmatrix} 7 \\\\ 14 \\end{pmatrix}$  [K1]\n\n$\\begin{pmatrix} x \\\\ y \\end{pmatrix} = \\dfrac{1}{3(4) - (-2)(1)} \\begin{pmatrix} 4 & 2 \\\\ -1 & 3 \\end{pmatrix} \\begin{pmatrix} 7 \\\\ 14 \\end{pmatrix}$  [K1]\n\n$= \\dfrac{1}{14} \\begin{pmatrix} 28 + 28 \\\\ -7 + 42 \\end{pmatrix} = \\dfrac{1}{14} \\begin{pmatrix} 56 \\\\ 35 \\end{pmatrix}$\n\n$x = 4,\\quad y = 2.5$  [N2]',
    answer_scheme_en:
      '$\\begin{pmatrix} 3 & -2 \\\\ 1 & 4 \\end{pmatrix} \\begin{pmatrix} x \\\\ y \\end{pmatrix} = \\begin{pmatrix} 7 \\\\ 14 \\end{pmatrix}$  [M1]\n\n$\\begin{pmatrix} x \\\\ y \\end{pmatrix} = \\dfrac{1}{12 + 2} \\begin{pmatrix} 4 & 2 \\\\ -1 & 3 \\end{pmatrix} \\begin{pmatrix} 7 \\\\ 14 \\end{pmatrix} = \\dfrac{1}{14} \\begin{pmatrix} 56 \\\\ 35 \\end{pmatrix}$  [M1]\n\n$x = 4,\\quad y = 2.5$  [A2]',
  },
  // 10. Kimia
  {
    id: 'seed-km-001',
    code: 'KM-2024-P2-010',
    subject: 'Kimia (Chemistry)',
    paper: 'Paper 2',
    topic: 'Konsep Mol, Formula dan Persamaan Kimia',
    year: '2024 SPM',
    marks: 4,
    created_at: '2026-01-01T08:09:00Z',
    question_bm:
      'Zink bertindak balas dengan asid hidroklorik cair mengikut persamaan kimia berikut:\n\n$$\\text{Zn(p)} + 2\\text{HCl(ak)} \\rightarrow \\text{ZnCl}_2\\text{(ak)} + \\text{H}_2\\text{(g)}$$\n\nJika $6.5\\text{ g}$ serbuk zink bertindak balas lengkap dengan asid berlebihan, hitungkan isi padu gas hidrogen yang dibebaskan pada keadaan bilik.\n[Jisim atom relatif: $\\text{Zn} = 65$; Isi padu molar gas pada keadaan bilik $= 24\\text{ dm}^3\\text{ mol}^{-1}$] [4 markah]',
    question_en:
      'Zinc reacts with dilute hydrochloric acid according to the chemical equation:\n\n$$\\text{Zn(s)} + 2\\text{HCl(aq)} \\rightarrow \\text{ZnCl}_2\\text{(aq)} + \\text{H}_2\\text{(g)}$$\n\nIf $6.5\\text{ g}$ of zinc powder reacts completely with excess acid, calculate the volume of hydrogen gas released at room conditions.\n[Relative atomic mass: $\\text{Zn} = 65$; Molar volume of gas at room conditions $= 24\\text{ dm}^3\\text{ mol}^{-1}$] [4 marks]',
    answer_scheme:
      '1. Bilangan mol $\\text{Zn} = \\dfrac{6.5}{65} = 0.1\\text{ mol}$  [1m]\n2. Nisbah mol daripada persamaan: $1\\text{ mol Zn} : 1\\text{ mol H}_2$  [1m]\n3. Maka, bilangan mol $\\text{H}_2 = 0.1\\text{ mol}$  [1m]\n4. Isi padu $\\text{H}_2 = 0.1 \\times 24 = 2.4\\text{ dm}^3$  [1m]',
    answer_scheme_en:
      '1. Moles of $\\text{Zn} = \\dfrac{6.5}{65} = 0.1\\text{ mol}$  [1m]\n2. Mole ratio from equation: $1\\text{ mol Zn} : 1\\text{ mol H}_2$  [1m]\n3. Therefore, moles of $\\text{H}_2 = 0.1\\text{ mol}$  [1m]\n4. Volume of $\\text{H}_2 = 0.1 \\times 24 = 2.4\\text{ dm}^3$  [1m]',
  },
  // 11. Biologi
  {
    id: 'seed-bg-001',
    code: 'BG-2023-P2-011',
    subject: 'Biologi (Biology)',
    paper: 'Paper 2',
    topic: 'Respirasi Sel / Cellular Respiration',
    year: '2023 SPM',
    marks: 4,
    created_at: '2026-01-01T08:10:00Z',
    question_bm:
      'Seorang atlet pecut mengalami kekejangan otot selepas menamatkan larian $400\\text{ m}$ dengan pantas.\n\nTerangkan mengapa sel otot atlet tersebut menjalankan fermentasi asid laktik dan nyatakan satu persamaan ringkas bagi proses tersebut. [4 markah]',
    question_en:
      'A sprinter experiences muscle cramps after completing an intense $400\\text{ m}$ race.\n\nExplain why the athlete’s muscle cells undergo lactic acid fermentation and state the word equation for the process. [4 marks]',
    answer_scheme:
      '• Semasa aktiviti cergas, kadar pengambilan oksigen tidak mencukupi untuk menampung keperluan respirasi aerob (berlaku hutang oksigen). [1m]\n• Sel otot memecahkan glukosa secara tidak lengkap dalam ketiadaan oksigen. [1m]\n• Hanya $2\\text{ ATP}$ (sedikit tenaga) dihasilkan bagi setiap molekul glukosa. [1m]\n• Persamaan perkataan: $\\text{Glukosa} \\rightarrow \\text{Asid laktik} + \\text{Tenaga (150 kJ / 2 ATP)}$. [1m]',
    answer_scheme_en:
      '• During vigorous exercise, oxygen supply cannot meet the demand for aerobic respiration (oxygen debt occurs). [1m]\n• Muscle cells break down glucose incompletely in the absence of oxygen. [1m]\n• Only $2\\text{ ATP}$ of energy is produced per glucose molecule. [1m]\n• Word equation: $\\text{Glucose} \\rightarrow \\text{Lactic acid} + \\text{Energy (150 kJ / 2 ATP)}$. [1m]',
  },
  // 12. Kesusasteraan Tamil (தமிழ் இலக்கியம்) - ALWAYS TAMIL UNICODE
  {
    id: 'seed-kt-001',
    code: 'KT-2024-P2-012',
    subject: 'Kesusasteraan Tamil',
    paper: 'Paper 2',
    topic: 'திருக்குறள் / அறத்துப்பால் (Tirukkural)',
    year: '2024 SPM',
    marks: 6,
    created_at: '2026-01-01T08:11:00Z',
    question_bm:
      'கீழ்க்காணும் திருக்குறளைப் படித்து, அதன் கருத்தையும் இன்றைய மாணவர் சமுதாயத்திற்கு அதனின் முக்கியத்துவத்தையும் விவரித்து எழுதுக.\n\n"கற்க கசடறக் கற்பவை கற்றபின்\nநிற்க அதற்குத் தக."  [6 மதிப்பெண்கள்]',
    question_en:
      'கீழ்க்காணும் திருக்குறளைப் படித்து, அதன் கருத்தையும் இன்றைய மாணவர் சமுதாயத்திற்கு அதனின் முக்கியத்துவத்தையும் விவரித்து எழுதுக.\n\n"கற்க கசடறக் கற்பவை கற்றபின்\nநிற்க அதற்குத் தக."  [6 மதிப்பெண்கள்]',
    answer_scheme:
      '• **குறள் பொருள் (2 மதிப்பெண்கள்):** கற்க வேண்டிய நல்ல நூல்களைக் குற்றமின்றித் தெளிவாகக் கற்க வேண்டும்; அவ்வாறு கற்ற பின்னர், அந்தக் கல்விக்கு ஏற்ப நன்னெறியில் நடக்க வேண்டும்.\n• **இன்றைய மாணவருக்கு முக்கியத்துவம் (4 மதிப்பெண்கள்):**\n  1. மனப்பாடம் செய்வதைத் தாண்டிப் பொருள் உணர்ந்து ஆழமாகக் கற்பது அவசியம்.\n  2. கற்ற ஒழுக்கத்தை அன்றாட வாழ்க்கையிலும் இணையப் பயன்பாட்டிலும் கடைப்பிடிக்க வேண்டும்.\n  3. நேர்மை, பொறுமை மற்றும் சமூகப் பொறுப்புணர்வு கொண்ட தலைமுறையை உருவாக்கும்.',
    answer_scheme_en:
      '• **குறள் பொருள் (2 மதிப்பெண்கள்):** கற்க வேண்டிய நல்ல நூல்களைக் குற்றமின்றித் தெளிவாகக் கற்க வேண்டும்; அவ்வாறு கற்ற பின்னர், அந்தக் கல்விக்கு ஏற்ப நன்னெறியில் நடக்க வேண்டும்.\n• **இன்றைய மாணவருக்கு முக்கியத்துவம் (4 மதிப்பெண்கள்):**\n  1. மனப்பாடம் செய்வதைத் தாண்டிப் பொருள் உணர்ந்து ஆழமாகக் கற்பது அவசியம்.\n  2. கற்ற ஒழுக்கத்தை அன்றாட வாழ்க்கையிலும் இணையப் பயன்பாட்டிலும் கடைப்பிடிக்க வேண்டும்.\n  3. நேர்மை, பொறுமை மற்றும் சமூகப் பொறுப்புணர்வு கொண்ட தலைமுறையை உருவாக்கும்.',
  },
  // 13. Pendidikan Moral
  {
    id: 'seed-pm-001',
    code: 'PM-2023-P2-013',
    subject: 'Pendidikan Moral',
    paper: 'Paper 2',
    topic: 'Integriti / Tanggungjawab Digital',
    year: '2023 SPM',
    marks: 4,
    created_at: '2026-01-01T08:12:00Z',
    question_bm:
      'Rakan anda berkongsi sekeping gambar tanpa kebenaran individu berkenaan di media sosial.\n\nNyatakan dua nilai universal yang patut diamalkan oleh rakan anda dan huraikan tindakan beretika yang wajar diambil. [4 markah]',
    question_en:
      'Your friend shares a photograph of another student on social media without permission.\n\nState two universal moral values your friend should practise and explain the ethical actions that should be taken. [4 marks]',
    answer_scheme:
      '• **Nilai (2m):** Hormat, Bertanggungjawab, Kejujuran, atau Hemah Tinggi. *(Mana-mana 2 nilai)*\n• **Huraian Tindakan (2m):**\n  1. Memadamkan hantaran tersebut dengan segera bagi menjaga privasi dan maruah individu. [1m]\n  2. Memohon maaf secara ikhlas dan mendapatkan kebenaran sebelum memuat naik sebarang kandungan pada masa hadapan. [1m]',
    answer_scheme_en:
      '• **Values (2m):** Respect, Responsibility, Honesty, or Good Conduct. *(Any 2 valid values)*\n• **Ethical Actions (2m):**\n  1. Immediately delete the post to protect the individual’s privacy and dignity. [1m]\n  2. Offer a sincere apology and always seek consent before posting content online in the future. [1m]',
  },
  // 14. Pendidikan Islam
  {
    id: 'seed-pi-001',
    code: 'PI-2024-P2-014',
    subject: 'Pendidikan Islam',
    paper: 'Paper 2',
    topic: 'Akidah / Prinsip Wasatiyyah',
    year: '2024 SPM',
    marks: 4,
    created_at: '2026-01-01T08:13:00Z',
    question_bm:
      'Islam menuntut umatnya mengamalkan prinsip *Wasatiyyah* (kesederhanaan) dalam kehidupan harian.\n\n(a) Nyatakan maksud *Wasatiyyah* dari segi istilah. [2 markah]\n\n(b) Jelaskan dua cara seorang pelajar boleh mengamalkan prinsip *Wasatiyyah* dalam pengurusan masa. [2 markah]',
    question_en:
      'Islam encourages Muslims to practise the principle of *Wasatiyyah* (moderation) in daily life.\n\n(a) State the meaning of *Wasatiyyah* in terminology. [2 marks]\n\n(b) Explain two ways a student can practise *Wasatiyyah* in time management. [2 marks]',
    answer_scheme:
      '(a) Pendekatan yang sederhana, seimbang, adil dan cemerlang dalam setiap tindakan mengikut landasan syarak. [2m]\n\n(b) Mana-mana dua:\n1. Mengimbangi masa antara ulang kaji pelajaran, ibadah, dan aktiviti riadah. [1m]\n2. Tidak berlebih-lebihan menggunakan peranti digital hingga mengabaikan tanggungjawab belajar dan rehat. [1m]',
    answer_scheme_en:
      '(a) A balanced, moderate, fair, and excellent approach in every action guided by Islamic principles. [2m]\n\n(b) Any two:\n1. Balance time between academic revision, worship, and physical recreation. [1m]\n2. Avoid excessive screen time that compromises study or adequate rest. [1m]',
  },
  // 15. Prinsip Perakaunan
  {
    id: 'seed-pa-001',
    code: 'PA-2024-P2-015',
    subject: 'Prinsip Perakaunan',
    paper: 'Paper 2',
    topic: 'Persamaan Perakaunan & Akaun Untung Rugi',
    year: '2024 SPM',
    marks: 4,
    created_at: '2026-01-01T08:14:00Z',
    question_bm:
      'Perniagaan Suria mempunyai maklumat kewangan berikut pada 31 Disember 2024:\n• Jualan bersih: RM84,000\n• Inventori awal: RM12,000\n• Belian bersih: RM49,500\n• Inventori akhir: RM9,500\n\nHitungkan:\n(a) Kos Jualan. [2 markah]\n(b) Untung Kasar. [2 markah]',
    question_en:
      'Suria Enterprise recorded the following financial data on 31 December 2024:\n• Net sales: RM84,000\n• Opening inventory: RM12,000\n• Net purchases: RM49,500\n• Closing inventory: RM9,500\n\nCalculate:\n(a) Cost of Sales. [2 marks]\n(b) Gross Profit. [2 marks]',
    answer_scheme:
      '(a) Kos Jualan = Inventori Awal + Belian Bersih − Inventori Akhir  [1m]\n$= \\text{RM}12,000 + \\text{RM}49,500 - \\text{RM}9,500 = \\text{RM}52,000$  [1m]\n\n(b) Untung Kasar = Jualan Bersih − Kos Jualan  [1m]\n$= \\text{RM}84,000 - \\text{RM}52,000 = \\text{RM}32,000$  [1m]',
    answer_scheme_en:
      '(a) Cost of Sales = Opening Inventory + Net Purchases − Closing Inventory  [1m]\n$= \\text{RM}12,000 + \\text{RM}49,500 - \\text{RM}9,500 = \\text{RM}52,000$  [1m]\n\n(b) Gross Profit = Net Sales − Cost of Sales  [1m]\n$= \\text{RM}84,000 - \\text{RM}52,000 = \\text{RM}32,000$  [1m]',
  },
  // 16. Ekonomi
  {
    id: 'seed-ek-001',
    code: 'EK-2023-P2-016',
    subject: 'Ekonomi',
    paper: 'Paper 2',
    topic: 'Keanjalan Harga Permintaan / Price Elasticity of Demand',
    year: '2023 SPM',
    marks: 4,
    created_at: '2026-01-01T08:15:00Z',
    question_bm:
      'Apabila harga sekotak jus buah naik daripada $\\text{RM}5.00$ kepada $\\text{RM}6.00$, kuantiti yang diminta turun daripada $200$ kotak kepada $140$ kotak.\n\nHitungkan nilai keanjalan harga permintaan ($E_d$) dan tafsirkan jenis keanjalan tersebut. [4 markah]',
    question_en:
      'When the price of a box of fruit juice increases from $\\text{RM}5.00$ to $\\text{RM}6.00$, the quantity demanded falls from $200$ boxes to $140$ boxes.\n\nCalculate the price elasticity of demand ($E_d$) and interpret the type of elasticity. [4 marks]',
    answer_scheme:
      '$$E_d = \\frac{\\%\\Delta Q}{\\%\\Delta P} = \\frac{(140 - 200)/200}{(6 - 5)/5}$$\n[K1]\n$= \\dfrac{-0.30}{0.20} = -1.5$  [N2]\n\nTafsiran: $|E_d| = 1.5 > 1$, maka permintaan adalah **anjal** (peratus perubahan kuantiti diminta melebihi peratus perubahan harga). [1m]',
    answer_scheme_en:
      '$$E_d = \\frac{\\%\\Delta Q}{\\%\\Delta P} = \\frac{(140 - 200)/200}{(6 - 5)/5}$$\n[M1]\n$= \\dfrac{-0.30}{0.20} = -1.5$  [A2]\n\nInterpretation: $|E_d| = 1.5 > 1$, so demand is **price elastic** (percentage change in quantity demanded exceeds percentage change in price). [1m]',
  },
  // 17. Perniagaan
  {
    id: 'seed-pn-001',
    code: 'PN-2022-P2-017',
    subject: 'Perniagaan',
    paper: 'Paper 2',
    topic: 'Tujuan Perniagaan & Pemilikan',
    year: '2022 SPM',
    marks: 4,
    created_at: '2026-01-01T08:16:00Z',
    question_bm:
      'Encik Daniel bercadang mengembangkan perniagaan kafenya dari milikan tunggal kepada Syarikat Sendirian Berhad (Sdn. Bhd.).\n\nJelaskan dua kelebihan pertukaran bentuk milikan perniagaan ini kepada beliau. [4 markah]',
    question_en:
      'Encik Daniel plans to convert his café business from a sole proprietorship into a Private Limited Company (Sdn. Bhd.).\n\nExplain two advantages of this change in business ownership. [4 marks]',
    answer_scheme:
      '• **Liabiliti Terhad (2m):** Harta peribadi pemilik dilindungi sekiranya syarikat mengalami kerugian atau muflis; risiko terhad kepada jumlah modal yang dilaburkan sahaja.\n• **Modal Lebih Besar / Berterusan (2m):** Lebih mudah menambah modal melalui terbitan syer kepada pemegang saham (hingga 50 orang) dan kewujudan perniagaan adalah berterusan walaupun berlaku kematian pemilik.',
    answer_scheme_en:
      '• **Limited Liability (2m):** Personal assets of owners are protected if the company incurs losses; liability is limited to the capital invested.\n• **Larger Capital & Continuity (2m):** Easier to raise expansion capital by issuing shares (up to 50 shareholders) and the business enjoys perpetual succession.',
  },
  // 18. Matematik (Paper 1 - Indices)
  {
    id: 'seed-mm-002',
    code: 'MM-2022-P1-018',
    subject: 'Matematik (Mathematics)',
    paper: 'Paper 1',
    topic: 'Indeks dan Logaritma / Indices',
    year: '2022 SPM',
    marks: 2,
    created_at: '2026-01-01T08:17:00Z',
    question_bm:
      'Permudahkan:\n\n$$\\frac{(2m^3n^{-1})^2}{4m^4n^{-5}}$$\n\n[2 markah]',
    question_en:
      'Simplify:\n\n$$\\frac{(2m^3n^{-1})^2}{4m^4n^{-5}}$$\n\n[2 marks]',
    answer_scheme:
      '$= \\dfrac{4m^6n^{-2}}{4m^4n^{-5}}$  [K1]\n$= m^{6-4}n^{-2-(-5)} = m^2n^3$  [N1]',
    answer_scheme_en:
      '$= \\dfrac{4m^6n^{-2}}{4m^4n^{-5}}$  [M1]\n$= m^{6-4}n^{-2-(-5)} = m^2n^3$  [A1]',
  },
  // 19. Sejarah (Percubaan Negeri)
  {
    id: 'seed-sj-002',
    code: 'SJ-TR-P1-019',
    subject: 'Sejarah',
    paper: 'Paper 1',
    topic: 'Kesedaran Pembinaan Negara / Nasionalisme',
    year: 'Percubaan Negeri',
    marks: 1,
    created_at: '2026-01-01T08:18:00Z',
    question_bm:
      'Apakah tujuan utama pembentukan Negeri-Negeri Melayu Bersekutu (NNMB) pada tahun 1896 oleh pihak British?\n\nA. Memansuhkan kuasa raja-raja Melayu\nB. Menyeragamkan pentadbiran dan menjimatkan kos\nC. Membentuk negara persekutuan yang merdeka\nD. Menghapuskan pengaruh pedagang asing\n\n[1 markah]',
    question_en:
      'What was the main objective of forming the Federated Malay States (FMS) in 1896 by the British?\n\nA. Abolishing the sovereignty of Malay rulers\nB. Standardising administration and reducing costs\nC. Forming an independent federal nation\nD. Eliminating foreign merchant influence\n\n[1 mark]',
    answer_scheme:
      '**Jawapan: B** — Menyeragamkan pentadbiran, memperkukuh kawalan ekonomi, dan menjimatkan kos pentadbiran antara Perak, Selangor, Negeri Sembilan, dan Pahang. [1m]',
    answer_scheme_en:
      '**Answer: B** — To standardise administration, strengthen economic control, and reduce administrative costs across Perak, Selangor, Negeri Sembilan, and Pahang. [1m]',
  },
  // 20. Fizik (Electricity - Percubaan Negeri)
  {
    id: 'seed-fz-002',
    code: 'FZ-TR-P2-020',
    subject: 'Fizik (Physics)',
    paper: 'Paper 2',
    topic: 'Keelektrikan / Electricity',
    year: 'Percubaan Negeri',
    marks: 3,
    created_at: '2026-01-01T08:19:00Z',
    question_bm:
      'Dua perintang berintangan $6\\,\\Omega$ dan $12\\,\\Omega$ disambungkan secara selari kepada bekalan kuasa $12\\text{ V}$. Hitungkan:\n\n(a) Rintangan berkesan litar tersebut. [2 markah]\n(b) Jumlah arus yang mengalir dari bekalan kuasa. [1 markah]',
    question_en:
      'Two resistors of resistance $6\\,\\Omega$ and $12\\,\\Omega$ are connected in parallel to a $12\\text{ V}$ power supply. Calculate:\n\n(a) The effective resistance of the circuit. [2 marks]\n(b) The total current flowing from the power supply. [1 mark]',
    answer_scheme:
      '(a) $\\dfrac{1}{R} = \\dfrac{1}{6} + \\dfrac{1}{12} = \\dfrac{3}{12}$  [K1]\n$R = 4\\,\\Omega$  [N1]\n\n(b) $I = \\dfrac{V}{R} = \\dfrac{12}{4} = 3\\text{ A}$  [N1]',
    answer_scheme_en:
      '(a) $\\dfrac{1}{R} = \\dfrac{1}{6} + \\dfrac{1}{12} = \\dfrac{3}{12}$  [M1]\n$R = 4\\,\\Omega$  [A1]\n\n(b) $I = \\dfrac{V}{R} = \\dfrac{12}{4} = 3\\text{ A}$  [A1]',
  },
  // 21. Kimia (Paper 1 - Periodic Table)
  {
    id: 'seed-km-002',
    code: 'KM-2021-P1-021',
    subject: 'Kimia (Chemistry)',
    paper: 'Paper 1',
    topic: 'Jadual Berkala Unsur / Periodic Table',
    year: '2021 SPM',
    marks: 1,
    created_at: '2026-01-01T08:20:00Z',
    question_bm:
      'Mengapakah kereaktifan unsur Kumpulan 1 meningkat apabila menuruni kumpulan?\n\nA. Bilangan proton berkurang\nB. Daya tarikan nukleus ke atas elektron valens semakin lemah\nC. Jejari atom semakin mengecil\nD. Keelektronegatifan semakin bertambah\n\n[1 markah]',
    question_en:
      'Why does the reactivity of Group 1 elements increase when going down the group?\n\nA. Number of protons decreases\nB. Electrostatic attraction between nucleus and valence electron weakens\nC. Atomic radius decreases\nD. Electronegativity increases\n\n[1 mark]',
    answer_scheme:
      '**Jawapan: B** — Pertambahan petala berisi elektron menjadikan saiz atom lebih besar dan daya tarikan nukleus terhadap elektron valens lebih lemah, menyebabkan elektron lebih mudah dilepaskan. [1m]',
    answer_scheme_en:
      '**Answer: B** — Increasing number of electron shells makes the atomic radius larger, weakening the attraction between the nucleus and valence electron so it is more easily lost. [1m]',
  },
  // 22. Bahasa Tamil Paper 1 (Tamil Unicode)
  {
    id: 'seed-bt-002',
    code: 'BT-2025-P1-022',
    subject: 'Bahasa Tamil',
    paper: 'Paper 1',
    topic: 'வலிமிகும் இடங்கள் (Tatabahasa Tamil)',
    year: '2025 SPM',
    marks: 2,
    created_at: '2026-01-01T08:21:00Z',
    question_bm:
      'கீழ்க்காணும் தொடர்களில் சரியாக வலிமிகும் இடம் அமைந்துள்ள வாக்கியத்தைத் தேர்ந்தெடுத்து, அதற்கான இலக்கணக் காரணத்தைக் குறிப்பிடுக.\n\n(i) அந்த + பையன் = அந்தப் பையன்\n(ii) அவை + பெரியவை = அவைப் பெரியவை\n\n[2 மதிப்பெண்கள்]',
    question_en:
      'கீழ்க்காணும் தொடர்களில் சரியாக வலிமிகும் இடம் அமைந்துள்ள வாக்கியத்தைத் தேர்ந்தெடுத்து, அதற்கான இலக்கணக் காரணத்தைக் குறிப்பிடுக.\n\n(i) அந்த + பையன் = அந்தப் பையன்\n(ii) அவை + பெரியவை = அவைப் பெரியவை\n\n[2 மதிப்பெண்கள்]',
    answer_scheme:
      '• **சரியான விடை (1 மதிப்பெண்):** (i) அந்தப் பையன்.\n• **இலக்கணக் காரணம் (1 மதிப்பெண்):** "அந்த, இந்த, எந்த" ஆகிய சுட்டு மற்றும் வினாப் பெயரெச்சங்களின் பின் வரும் வல்லினம் மிகும்.',
    answer_scheme_en:
      '• **சரியான விடை (1 மதிப்பெண்):** (i) அந்தப் பையன்.\n• **இலக்கணக் காரணம் (1 மதிப்பெண்):** "அந்த, இந்த, எந்த" ஆகிய சுட்டு மற்றும் வினாப் பெயரெச்சங்களின் பின் வரும் வல்லினம் மிகும்.',
  },
  // 23. Matematik Tambahan (Logarithms)
  {
    id: 'seed-mt-003',
    code: 'MT-2021-P1-023',
    subject: 'Matematik Tambahan (Additional Mathematics)',
    paper: 'Paper 1',
    topic: 'Indeks, Surd dan Logaritma / Logarithms',
    year: '2021 SPM',
    marks: 3,
    created_at: '2026-01-01T08:22:00Z',
    question_bm:
      'Selesaikan persamaan logaritma berikut:\n\n$$\\log_2 (x + 5) - \\log_2 (x - 1) = 2$$\n\n[3 markah]',
    question_en:
      'Solve the following logarithmic equation:\n\n$$\\log_2 (x + 5) - \\log_2 (x - 1) = 2$$\n\n[3 marks]',
    answer_scheme:
      '$\\log_2 \\left(\\dfrac{x + 5}{x - 1}\\right) = 2$  [K1]\n$\\dfrac{x + 5}{x - 1} = 2^2 = 4$  [K1]\n$x + 5 = 4x - 4 \\Rightarrow 3x = 9 \\Rightarrow x = 3$  [N1]',
    answer_scheme_en:
      '$\\log_2 \\left(\\dfrac{x + 5}{x - 1}\\right) = 2$  [M1]\n$\\dfrac{x + 5}{x - 1} = 2^2 = 4$  [M1]\n$x + 5 = 4x - 4 \\Rightarrow 3x = 9 \\Rightarrow x = 3$  [A1]',
  },
  // 24. Bahasa Melayu (Paper 1 - Peribahasa)
  {
    id: 'seed-bm-002',
    code: 'BM-2023-P1-024',
    subject: 'Bahasa Melayu',
    paper: 'Paper 1',
    topic: 'Peribahasa Melayu',
    year: '2023 SPM',
    marks: 2,
    created_at: '2026-01-01T08:23:00Z',
    question_bm:
      'Nyatakan satu peribahasa yang paling sesuai dengan situasi berikut:\n\n"Aina berusaha menabung sedikit demi sedikit setiap hari sehingga akhirnya dia mampu membeli sebuah komputer riba untuk kegunaan pelajarannya." [2 markah]',
    question_en:
      'Nyatakan satu peribahasa yang paling sesuai dengan situasi berikut:\n\n"Aina berusaha menabung sedikit demi sedikit setiap hari sehingga akhirnya dia mampu membeli sebuah komputer riba untuk kegunaan pelajarannya." [2 markah]',
    answer_scheme:
      '• **Sikit-sikit, lama-lama jadi bukit.** [2m]\n*(Terima juga: Sehari selembar benang, lama-lama menjadi kain.)*',
  },
];
