// Serverless production endpoint for /api/ai-tutor (Vercel / Netlify compatible).
// All API keys remain strictly server-side; NEVER expose them in frontend bundles.

interface RequestLike {
  method?: string;
  body?: unknown;
}

interface ResponseLike {
  status: (code: number) => ResponseLike;
  json: (data: unknown) => void;
  setHeader: (name: string, value: string) => void;
}

interface AiTutorPayload {
  question?: {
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

export default async function handler(req: RequestLike, res: ResponseLike) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body = (typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {}) as AiTutorPayload;
    const q = body.question ?? {};
    const lang = body.language === 'bm' ? 'Bahasa Melayu' : 'English';
    const isTamil = q.subject === 'Bahasa Tamil' || q.subject === 'Kesusasteraan Tamil';

    const systemPrompt = [
      'You are SifuPaper AI Tutor, an experienced Malaysian SPM (KSSM) examiner.',
      isTamil
        ? 'Respond primarily in Tamil Unicode script.'
        : `Respond clearly in ${lang}.`,
      'Provide step-by-step exam guidance, formula setup, and marking keywords aligned with SPM marking schemes.',
      'Use Markdown and LaTeX ($...$) where helpful.',
    ].join(' ');

    const userContent = [
      `Subject: ${q.subject ?? 'SPM'} | Paper: ${q.paper ?? ''} | Year: ${q.year ?? ''} | Marks: ${q.marks ?? ''}`,
      `Topic: ${q.topic ?? ''}`,
      `Question:\n${q.content ?? ''}`,
      q.answerScheme ? `Reference Marking Scheme (do not copy verbatim unless asked):\n${q.answerScheme}` : '',
      `Student Question: ${body.userPrompt || 'Please guide me step by step on how to answer this question for full marks.'}`,
    ]
      .filter(Boolean)
      .join('\n\n');

    const geminiKey = process.env.GEMINI_API_KEY;
    if (geminiKey) {
      const model = process.env.AI_MODEL || 'gemini-2.0-flash';
      const upstream = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(geminiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            system_instruction: { parts: [{ text: systemPrompt }] },
            contents: [
              ...(body.history ?? []).map((h) => ({
                role: h.role === 'assistant' ? 'model' : 'user',
                parts: [{ text: h.text }],
              })),
              { role: 'user', parts: [{ text: userContent }] },
            ],
            generationConfig: { temperature: 0.4, maxOutputTokens: 1024 },
          }),
        }
      );

      if (upstream.ok) {
        const data = (await upstream.json()) as {
          candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
        };
        const reply = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (reply) return res.status(200).json({ reply, provider: 'gemini' });
      }
    }

    const openaiKey = process.env.OPENAI_API_KEY;
    if (openaiKey) {
      const model = process.env.AI_MODEL || 'gpt-4o-mini';
      const upstream = await fetch('https://api.openai.com/v1/chat/completions', {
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
            ...(body.history ?? []).map((h) => ({ role: h.role, content: h.text })),
            { role: 'user', content: userContent },
          ],
        }),
      });

      if (upstream.ok) {
        const data = (await upstream.json()) as {
          choices?: Array<{ message?: { content?: string } }>;
        };
        const reply = data.choices?.[0]?.message?.content;
        if (reply) return res.status(200).json({ reply, provider: 'openai' });
      }
    }

    return res.status(200).json({
      provider: 'local-fallback',
      reply:
        body.language === 'bm'
          ? `### Panduan SPM — ${q.subject ?? 'SPM'} (${q.marks ?? ''} markah)\n\nKenal pasti kata tugas soalan dan kaitkan dengan topik **${q.topic ?? ''}**. Tunjukkan langkah kerja / fakta + huraian + contoh yang jelas untuk setiap markah.`
          : `### SPM Guidance — ${q.subject ?? 'SPM'} (${q.marks ?? ''} marks)\n\nIdentify the command word and link it directly to **${q.topic ?? ''}**. Present clear working / Point + Explanation + Example for every mark allocated.`,
    });
  } catch (err) {
    return res.status(500).json({
      error: err instanceof Error ? err.message : 'Unexpected server error',
    });
  }
}
