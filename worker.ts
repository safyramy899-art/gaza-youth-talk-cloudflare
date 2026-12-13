export interface Env {
  ASSETS: { fetch: (request: Request) => Promise<Response> };
  GEMINI_API_KEY?: string;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/chat' && request.method === 'POST') {
      try {
        const body = (await request.json()) as {
          message?: string;
          stageTitle?: string;
          context?: string;
        };

        if (!env.GEMINI_API_KEY) {
          return new Response(
            JSON.stringify({
              reply:
                'مفتاح الذكاء الاصطناعي GEMINI_API_KEY غير مضاف بعد في إعدادات Cloudflare. يمكنكِ المتابعة في التدريبات أو إرسال سؤالك لصندوق المعلمة عبير تنيرة!'
            }),
            { status: 200, headers: { 'Content-Type': 'application/json' } }
          );
        }

        const prompt = `You are a warm, encouraging Grade 7 English Smart Coach created by Teacher Abeer Mahmoud Taneera (أ. عبير محمود تنيرة) in Gaza. Keep explanations very simple (CEFR A1-A2), clear, bilingual (Arabic + simple English), and supportive. Never give direct test answers immediately if the student asks for a hint—guide them gently.
Stage: ${body.stageTitle || 'Grade 7 English'}
Context: ${body.context || ''}
Student question: ${body.message || ''}`;

        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${env.GEMINI_API_KEY}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }]
            })
          }
        );

        const data: any = await res.json();
        const reply =
          data?.candidates?.[0]?.content?.parts?.[0]?.text ||
          'أهلاً بكِ يا بطلة! حاولي قراءة المثال في بطاقة الكلمات ببطء، وإذا احتجتِ مساعدة إضافية أرسلي سؤالك للمعلمة عبير.';

        return new Response(JSON.stringify({ reply }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' }
        });
      } catch (err) {
        return new Response(
          JSON.stringify({
            reply:
              'تعذّر الاتصال بالمساعد الذكي حالياً بسبب الشبكة. يمكنكِ إكمال البطاقات والتحديات بلا إنترنت وسنحفظ تقدمك تلقائياً!'
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      }
    }

    return env.ASSETS.fetch(request);
  }
};
