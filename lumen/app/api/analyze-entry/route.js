import { NextResponse } from 'next/server';
import { analyzeEntry } from '../../../lib/ai';

// Stateless: text in, AI analysis out. Nothing is stored here — the
// browser holds the entry (text + this analysis) in localStorage itself.
export async function POST(req) {
  const body = await req.json().catch(() => null);
  const text = typeof body?.text === 'string' ? body.text.trim() : '';

  if (!text) {
    return NextResponse.json({ error: 'Write something first.' }, { status: 400 });
  }
  if (text.length > 2000) {
    return NextResponse.json({ error: 'Keep it under 2000 characters.' }, { status: 400 });
  }

  const analysis = await analyzeEntry(text);
  return NextResponse.json({ analysis });
}
