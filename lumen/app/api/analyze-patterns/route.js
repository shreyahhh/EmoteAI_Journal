import { NextResponse } from 'next/server';
import { analyzePatterns } from '../../../lib/ai';

const MIN_ENTRIES_FOR_AI = 5;

// Stateless: the browser sends its own entries + computed stats (it holds
// everything in localStorage), this just runs the AI pass and hands back
// the result for the browser to cache.
export async function POST(req) {
  const body = await req.json().catch(() => null);
  const entries = Array.isArray(body?.entries) ? body.entries : [];

  if (entries.length < MIN_ENTRIES_FOR_AI) {
    return NextResponse.json(
      { error: `Write at least ${MIN_ENTRIES_FOR_AI} entries first — you have ${entries.length}.` },
      { status: 400 }
    );
  }

  const result = await analyzePatterns({
    entries,
    moodCounts: body.moodCounts || {},
    avgValence: body.avgValence || 0,
    phaseBreakdown: body.phaseBreakdown || null,
  });

  const insights = { ...result, generatedAt: new Date().toISOString(), basedOn: entries.length };
  return NextResponse.json({ insights });
}
