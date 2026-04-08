import { NextResponse } from 'next/server';
import { GoogleGenerativeAI, SchemaType } from "@google/generative-ai";
import { supabase } from '@/lib/supabase';

// Initialize Gemini API
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

const SYSTEM_PROMPT = `
You are an expert startup consultant. Analyze the given startup idea and return a structured JSON object with the fields: 
- problem: a concise summary of the core problem being solved.
- customer: the target customer persona.
- market: a brief market overview or opportunity size.
- competitor: an array of exactly 3 competitors with a one-line differentiation each.
- tech_stack: an array of 4–6 practical technologies for building the MVP.
- risk_level: a rating (Low, Medium, High).
- profitability_score: an integer between 0–100.
- justification: a one-sentence justification for the profitability score.

Rules:
- Keep answers concise and realistic.
- Return ONLY JSON.
`;

export async function POST(req: Request) {
  try {
    const { title, description } = await req.json();

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { message: 'Gemini API Key missing. Please set GEMINI_API_KEY in environment variables.' },
        { status: 500 }
      );
    }

    // Switch to Gemini 2.5 Flash-Lite for speed and cost-effectiveness
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash-lite" });

    const prompt = `${SYSTEM_PROMPT}\n\nInput: ${JSON.stringify({ title, description })}`;

    // Generate content using the base method
    const result_gen = await model.generateContent(prompt);
    const response = await result_gen.response;
    let text = response.text();

    // Clean response: remove markdown code blocks if present
    const cleanedText = text.replace(/```json/g, '').replace(/```/g, '').trim();
    const result = JSON.parse(cleanedText);

    // Save to Supabase if credentials exist
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      try {
        const { error } = await supabase.from('reports').insert([
          {
            title,
            description,
            problem: result.problem,
            customer: result.customer,
            market: result.market,
            competitor: result.competitor,
            tech_stack: result.tech_stack,
            risk_level: result.risk_level,
            profitability_score: result.profitability_score,
            justification: result.justification,
          }
        ]);
        if (error) console.error('Supabase Error:', error);
      } catch (dbError) {
        console.error('Database Connection Error:', dbError);
      }
    }

    // Return the data directly for immediate UI update
    const reportData = {
      id: Math.random().toString(36).substring(7),
      timestamp: new Date().toISOString(),
      title,
      description,
      ...result,
    };

    return NextResponse.json(reportData);
  } catch (error: any) {
    console.error('Gemini Validator Error:', error);
    return NextResponse.json(
      { message: error.message || 'Failed to generate report' },
      { status: 500 }
    );
  }
}
