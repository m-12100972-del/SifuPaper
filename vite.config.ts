import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

interface AiTutorRequestBody {
  question?: {
    code?: string;
    subject?: string;
    paper?: string;
    year?: string;
    topic?: string;
    marks?: number;
    content?: string;
    answerScheme?: string;
  };
  userPrompt?: string;
  language?: 'bm' | 'en';
  history?: Array<{ role: 'user' | 'assistant'; text: string }>;
}

function buildLocalGuidance(body: AiTutorRequestBody): string {
  const q = body.question ?? {};
  const lang = body.language === 'bm' ? 'bm' : 'en';
  const subject = q.subject ?? 'SPM';
  const marks = q.marks ?? 4;
  const topic = q.topic ?? '';
  const userPrompt = (body.userPrompt ?? '').trim();
  const isTamil = subject === 'Bahasa Tamil' || subject === 'Kesusasteraan Tamil';

  if (isTamil) {
    return [
      `### ${subject} — தேர்வு வழிகாட்டி (${marks} மதிப்பெண்கள்)`,
      '',
      `**தலைப்பு:** ${topic || 'பாடத்திட்டக் கருத்து'}`,
      '',
      '#### 1. கேள்வியைப் புரிந்துகொள்ளல்',
      'கேள்வியில் உள்ள முதன்மைச் சொற்களையும் கட்டளைச் சொற்களையும் (விளக்குக, ஒப்பிடுக, காரணங்களைத் தருக) அடையாளம் காணுங்கள்.',
      '',
      '#### 2. பதில் அமைப்பு முறை',
      marks >= 4
        ? `- மொத்தம் **${marks} மதிப்பெண்கள்** என்பதால், தெளிவான ${Math.min(Math.max(Math.ceil(marks / 2), 2), 4)} கருத்துகளை எடுத்துக்காட்டுகளுடன் எழுதுங்கள்.`
        : `- **${marks} மதிப்பெண்களுக்கு** நேரடியான, இலக்கணப் பிழையற்ற சுருக்கமான விடையை எழுதுங்கள்.`,
      '- ஒவ்வொரு கருத்தும் புதிய பத்தியில் அல்லது எண்ணிடப்பட்ட புள்ளிகளில் இருந்தால் திருத்துபவருக்கு எளிதாக இருக்கும்.',
      '',
      '#### 3. முக்கியச் சரிபார்ப்பு',
      userPrompt
        ? `நீங்கள் கேட்ட குறிப்பு: _"${userPrompt}"_ — மேற்கண்ட கருத்தை உங்கள் விடைத் திட்டத்துடன் பொருத்திச் சரிபார்க்கவும்.`
        : 'எழுத்துப் பிழை, சந்திப் பிழை, மற்றும் நிறுத்தற்குறிகளைச் சரிபார்த்து விடையை நிறைவு செய்யுங்கள்.',
      '',
      '> *குறிப்பு: இது உள்ளமைக்கப்பட்ட தேர்வு வழிகாட்டி (Local Preview Mode). முழு AI பதிலுக்கு சேவையகத்தில் `GEMINI_API_KEY` அல்லது `OPENAI_API_KEY` ஐச் சேர்க்கவும்.*',
    ].join('\n');
  }

  if (lang === 'bm') {
    const isMath =
      subject.includes('Matematik') || subject === 'Fizik' || subject === 'Kimia';
    return [
      `### Panduan Tutor SPM — ${subject} (${marks} markah)`,
      '',
      `**Topik:** ${topic || 'Konsep Teras KSSM'}`,
      '',
      '#### Langkah 1: Kenal Pasti Kata Tugas & Maklumat Diberi',
      isMath
        ? '- Senaraikan semua pemboleh ubah, nilai berangka, dan unit yang diberikan dalam soalan.\n- Gariskan perkara yang diminta (contoh: *cari*, *ungkapkan*, *hitungkan*, *buktikan*).'
        : '- Gariskan kata tugas SPM (contoh: *Nyatakan*, *Terangkan*, *Huraikan*, *Bandingkan*, *Bincangkan*).\n- Kaitkan kehendak soalan dengan fakta utama dalam sukatan KSSM.',
      '',
      '#### Langkah 2: Strategi Peruntukan Markah',
      `- Soalan ini bernilai **${marks} markah** — rancang sekurang-kurangnya **${marks} isi penting / langkah kerja** yang tersusun.`,
      isMath
        ? '- Dalam peperiksaan SPM, **markah kaedah (K1)** diberikan untuk rumus atau penggantian yang betul walaupun jawapan akhir tersilap. Sentiasa tunjukkan jalan kerja lengkap!'
        : '- Bagi soalan struktur/esei, gunakan format **Fakta + Huraian + Contoh (F + H + C)** supaya setiap markah mudah diberi oleh pemeriksa.',
      '',
      '#### Langkah 3: Tip Mengelakkan Kesilapan Biasa',
      isMath
        ? '- Semak tanda negatif/positif, pembundaran (biasanya 4 angka bererti atau 2 tempat perpuluhan), dan unit akhir.\n- Gantikan semula jawapan ke dalam persamaan asal jika boleh.'
        : '- Gunakan istilah sains/subjek yang tepat dan elakkan jawapan berbentuk umum tanpa kaitan langsung kepada situasi soalan.',
      '',
      userPrompt
        ? `#### Respons Soalan Anda\nAnda bertanya: _"${userPrompt}"_\n\nFokus pada hubungan langsung antara konsep **${topic}** dengan kata tugas soalan di atas. Buka bahagian **Skema Jawapan** selepas mencuba sendiri untuk menyemak kata kunci pemarkahan sebenar.`
        : '#### Langkah Seterusnya\nCuba tulis rangka jawapan anda sendiri terlebih dahulu, kemudian tanya saya langkah tertentu jika anda tersekat — atau semak **Skema Jawapan** untuk melihat pembahagian markah.',
      '',
      '> *Mod Pratonton Tempatan: Tetapkan `GEMINI_API_KEY` atau `OPENAI_API_KEY` pada pelayan (tanpa awalan `VITE_`) untuk jawapan AI masa nyata yang dianalisis penuh.*',
    ].join('\n');
  }

  const isMath =
    subject.includes('Matematik') || subject === 'Fizik' || subject === 'Kimia';
  return [
    `### SPM Tutor Guidance — ${subject} (${marks} marks)`,
    '',
    `**Topic:** ${topic || 'Core KSSM Concept'}`,
    '',
    '#### Step 1: Decode Command Words & Given Data',
    isMath
      ? '- Extract every variable, numerical value, condition, and unit from the stem.\n- Underline exactly what is asked (*find*, *express*, *calculate*, *prove*, *show that*).'
      : '- Underline the SPM command word (*State*, *Explain*, *Describe*, *Compare*, *Evaluate*).\n- Anchor your recall directly to the KSSM syllabus learning standard.',
    '',
    '#### Step 2: Plan for Full Marks',
    `- This question carries **${marks} marks** — aim for **${marks} distinct, clearly labelled steps or scoring points**.`,
    isMath
      ? '- In SPM marking, **method marks (M1/K1)** are awarded for showing the correct formula and substitution even if an arithmetic slip occurs. Never skip intermediate working!'
      : '- For structured and essay responses, follow **Point + Explanation + Example** so examiners can award every mark cleanly.',
    '',
    '#### Step 3: Common Pitfalls to Avoid',
    isMath
      ? '- Double-check signs, domain restrictions, significant figures (typically 4 s.f. or 2 d.p. for SPM), and final SI units.\n- Verify by substituting your answer back into the original equation when possible.'
      : '- Use precise subject terminology rather than vague everyday phrasing, and tie every point back to the specific scenario in the question.',
    '',
    userPrompt
      ? `#### Addressing Your Question\nYou asked: _"${userPrompt}"_\n\nConnect **${topic}** directly to the requirement above. Attempt the working first, then reveal the **Answer Scheme** to verify the exact examiner keywords.`
      : '#### Next Step\nDraft your attempt first, then ask me about any specific step where you get stuck — or toggle **Answer Scheme** to cross-check the mark breakdown.',
    '',
    '> *Local Preview Mode: Configure `GEMINI_API_KEY` or `OPENAI_API_KEY` server-side (never prefixed with `VITE_`) to enable live AI reasoning.*',
  ].join('\n');
}

async function generateAiTutorReply(body: AiTutorRequestBody): Promise<{
  reply: string;
  provider: string;
}> {
  const geminiKey = process.env.GEMINI_API_KEY;
  const openaiKey = process.env.OPENAI_API_KEY;
  const q = body.question ?? {};
  const lang = body.language === 'bm' ? 'Bahasa Melayu' : 'English';
  const isTamil =
    q.subject === 'Bahasa Tamil' || q.subject === 'Kesusasteraan Tamil';

  const systemPrompt = [
    'You are SifuPaper AI Tutor, an expert Malaysian SPM (KSSM) examiner and teacher.',
    'Give clear, step-by-step exam-focused guidance aligned with Lembaga Peperiksaan Malaysia marking conventions.',
    isTamil
      ? 'IMPORTANT: This is a Tamil subject. Respond primarily in clear Tamil Unicode script.'
      : `Respond in ${lang}.`,
    'Do not immediately dump the final answer unless the student explicitly asks to reveal it; prefer guiding hints, formula setup, and mark-scheme keywords.',
    'Use Markdown headings, bullet points, and LaTeX ($...$) for mathematical expressions where appropriate.',
  ].join(' ');

  const userContext = [
    `Subject: ${q.subject ?? 'N/A'} | Paper: ${q.paper ?? 'N/A'} | Year: ${q.year ?? 'N/A'} | Marks: ${q.marks ?? 'N/A'}`,
    `Topic: ${q.topic ?? 'N/A'}`,
    `Question:\n${q.content ?? ''}`,
    q.answerScheme ? `Reference Answer Scheme (for your guidance only):\n${q.answerScheme}` : '',
    body.userPrompt ? `Student prompt: ${body.userPrompt}` : 'Student prompt: Walk me through how to solve this SPM question step by step.',
  ]
    .filter(Boolean)
    .join('\n\n');

  if (geminiKey) {
    const model = process.env.AI_MODEL || 'gemini-2.0-flash';
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(geminiKey)}`;
    const contents = [
      ...(body.history ?? []).map((h) => ({
        role: h.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: h.text }],
      })),
      { role: 'user', parts: [{ text: userContext }] },
    ];
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemPrompt }] },
        contents,
        generationConfig: { temperature: 0.4, maxOutputTokens: 1024 },
      }),
    });
    if (res.ok) {
      const data = (await res.json()) as {
        candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
      };
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text) return { reply: text, provider: 'gemini' };
    }
  }

  if (openaiKey) {
    const model = process.env.AI_MODEL || 'gpt-4o-mini';
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${openaiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.4,
        max_tokens: 1024,
        messages: [
          { role: 'system', content: systemPrompt },
          ...(body.history ?? []).map((h) => ({
            role: h.role,
            content: h.text,
          })),
          { role: 'user', content: userContext },
        ],
      }),
    });
    if (res.ok) {
      const data = (await res.json()) as {
        choices?: Array<{ message?: { content?: string } }>;
      };
      const text = data.choices?.[0]?.message?.content;
      if (text) return { reply: text, provider: 'openai' };
    }
  }

  return { reply: buildLocalGuidance(body), provider: 'local-fallback' };
}

function aiTutorMiddleware(): Plugin {
  return {
    name: 'sifupaper-ai-tutor-api',
    configureServer(server) {
      server.middlewares.use('/api/ai-tutor', async (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Method not allowed' }));
          return;
        }
        try {
          const chunks: Buffer[] = [];
          for await (const chunk of req) {
            chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
          }
          const raw = Buffer.concat(chunks).toString('utf8');
          const body = (raw ? JSON.parse(raw) : {}) as AiTutorRequestBody;
          const result = await generateAiTutorReply(body);
          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(result));
        } catch (err) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(
            JSON.stringify({
              error: err instanceof Error ? err.message : 'Internal server error',
            })
          );
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), aiTutorMiddleware()],
  server: {
    port: 5173,
    host: true,
  },
});
