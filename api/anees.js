import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { message, systemPrompt } = await req.json();
    const apiKey = process.env.OPENROUTER_API_KEY;

    if (!apiKey) {
      return NextResponse.json({ reply: "مفتاح OPENROUTER_API_KEY غير مضاف في إعدادات سيرفر Vercel السريّة." });
    }

    const response = await fetch('https://openrouter.ai', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemma-2-9b-it:free', 
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: message }
        ],
      }),
    });

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content || 'معذرة، واجهت صعوبة في فهم هذا الطلب صوتاً.';
    return NextResponse.json({ reply });

  } catch (error) {
    return NextResponse.json({ reply: 'حدث عطل فني في خادم معالجة الصوت الرقمي.' });
  }
}
