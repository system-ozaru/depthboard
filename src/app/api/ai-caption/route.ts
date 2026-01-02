import { NextRequest, NextResponse } from 'next/server';

const OPENROUTER_API_KEY = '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';
const MODEL = 'deepseek/deepseek-chat';

export async function POST(request: NextRequest) {
  try {
    const { caption } = await request.json();

    if (!caption) {
      return NextResponse.json(
        { error: 'Caption is required' },
        { status: 400 }
      );
    }

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://growlark.app',
        'X-Title': 'Growlark Caption Optimizer',
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          {
            role: 'system',
            content: `You are an expert social media content strategist specializing in Instagram Reels and viral content. Your task is to improve captions to maximize engagement, views, and shares.

Guidelines:
- Keep the core message but make it more compelling
- Add relevant trending hashtags (3-5 max)
- Include a call-to-action when appropriate
- Use emojis strategically but don't overdo it
- Make it hook-worthy in the first line
- Keep it concise but impactful
- Maintain the original tone and intent

Only respond with the improved caption, nothing else.`
          },
          {
            role: 'user',
            content: `Improve this Instagram caption for better engagement:\n\n${caption}`
          }
        ],
        max_tokens: 500,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('OpenRouter API error:', errorText);
      throw new Error('Failed to call OpenRouter API');
    }

    const data = await response.json();
    const improvedCaption = data.choices?.[0]?.message?.content?.trim();

    if (!improvedCaption) {
      throw new Error('No caption returned from AI');
    }

    return NextResponse.json({ improvedCaption });
  } catch (error) {
    console.error('AI caption improvement error:', error);
    
    // Fallback response with a mock improvement
    const { caption } = await request.clone().json().catch(() => ({ caption: '' }));
    const fallbackCaption = caption 
      ? `${caption}\n\n🔥 Don't miss this! Drop a 💬 if you agree!\n\n#viral #trending #fyp #explore #reels`
      : 'Check this out! 🔥 #viral #trending';
    
    return NextResponse.json({ improvedCaption: fallbackCaption });
  }
}






