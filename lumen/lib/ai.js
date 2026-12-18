const MODEL = process.env.GEMINI_MODEL || 'gemini-flash-latest';
const MAX_ENTRIES_FOR_PATTERNS = 40;

async function callGemini(prompt, maxOutputTokens) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.7, maxOutputTokens },
      }),
    }
  );
  if (!res.ok) throw new Error(`Gemini ${res.status}`);
  const data = await res.json();
  return data?.candidates?.[0]?.content?.parts?.map((p) => p.text).join('') ?? '';
}

function extractJson(raw) {
  const cleaned = raw.trim().replace(/^```(?:json)?/i, '').replace(/```$/, '').trim();
  const start = cleaned.indexOf('{');
  const end = cleaned.lastIndexOf('}');
  if (start === -1 || end === -1) throw new Error('No JSON object in model response');
  return JSON.parse(cleaned.slice(start, end + 1));
}

function clampIntensity(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return 0.6;
  return Math.min(1, Math.max(0.2, n));
}

function clampValence(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return 0;
  return Math.min(1, Math.max(-1, n));
}

// ---------------------------------------------------------------- per-entry

const ENTRY_PROMPT = (text) => `You are Lumen, a gentle emotional-wellness companion. Read the journal entry below and respond with ONLY a raw JSON object — no markdown fences, no commentary — in exactly this shape:

{"mood": "one short lowercase word for the dominant feeling", "color": "#rrggbb hex that suits the feeling's warmth and intensity", "intensity": 0.6, "valence": 0.3, "reflection": "one warm, specific sentence (max 22 words) responding directly to them, no therapy clichés"}

Lean on this palette when it fits the feeling, but choose freely if none fit: joy/warmth #f0a35e, calm/cool #8fb3d9, tenderness #d9909a, intensity/depth #5d0ec0, heaviness #6b7ca3, frustration #c1484b, stillness #8a8fa3.

"intensity" is 0.2–1, how strongly the feeling comes through in the writing.
"valence" is -1 to 1: negative for heavy/hard feelings, positive for light/good ones, near 0 for neutral.

Entry:
"""
${text}
"""`;

function fallbackAnalysis(text) {
  const lower = text.toLowerCase();
  const buckets = [
    { words: ['happy', 'joy', 'excited', 'great', 'grateful', 'love', 'proud'], mood: 'warm', color: '#f0a35e', valence: 0.7 },
    { words: ['calm', 'peace', 'relax', 'fine', 'okay', 'ok', 'content'], mood: 'calm', color: '#8fb3d9', valence: 0.4 },
    { words: ['sad', 'down', 'lonely', 'hurt', 'cry', 'tired', 'exhausted'], mood: 'heavy', color: '#6b7ca3', valence: -0.6 },
    { words: ['angry', 'mad', 'frustrated', 'annoyed', 'furious'], mood: 'frustrated', color: '#c1484b', valence: -0.7 },
    { words: ['anxious', 'nervous', 'worried', 'scared', 'afraid', 'stressed'], mood: 'uneasy', color: '#5d0ec0', valence: -0.4 },
    { words: ['love', 'miss', 'tender', 'soft', 'close'], mood: 'tender', color: '#d9909a', valence: 0.3 },
  ];
  const hit = buckets.find((b) => b.words.some((w) => lower.includes(w)));
  const picked = hit ?? { mood: 'quiet', color: '#8a8fa3', valence: 0 };
  return {
    mood: picked.mood,
    color: picked.color,
    intensity: 0.6,
    valence: picked.valence,
    reflection: "I'm here with what you wrote — thank you for putting it into words.",
  };
}

export async function analyzeEntry(text) {
  try {
    const raw = await callGemini(ENTRY_PROMPT(text), 200);
    if (!raw) return fallbackAnalysis(text);
    const parsed = extractJson(raw);
    return {
      mood: String(parsed.mood || 'quiet').slice(0, 24),
      color: /^#[0-9a-f]{6}$/i.test(parsed.color) ? parsed.color : '#8a8fa3',
      intensity: clampIntensity(parsed.intensity),
      valence: clampValence(parsed.valence),
      reflection: String(parsed.reflection || '').slice(0, 220) || 'Thank you for sharing that.',
    };
  } catch (err) {
    console.error('[lumen] Gemini entry analysis failed, using fallback:', err.message);
    return fallbackAnalysis(text);
  }
}

// ---------------------------------------------------------------- patterns

const PATTERNS_PROMPT = (digest) => `You are Lumen, a gentle emotional-wellness companion looking back across someone's own journal with them. Below is a digest of their recent entries (date, mood word, valence from -1 heavy to 1 light, and a short excerpt) and, if available, how their mood tends to run in each menstrual-cycle phase.

Respond with ONLY a raw JSON object — no markdown fences, no commentary — in exactly this shape:

{"summary": "2-3 sentences naming the real pattern you see across these entries, written directly to them", "themes": ["3-5 short recurring topics/words, lowercase"], "cycleNote": "one sentence connecting mood to cycle phase if the data supports it, else null", "suggestion": "one small, concrete, kind suggestion (max 20 words)"}

Be specific and grounded in what's actually there — no generic therapy-speak, no fabricated patterns if the data is thin.

Digest:
"""
${digest}
"""`;

function buildDigest({ entries, phaseBreakdown }) {
  const lines = entries
    .slice(-MAX_ENTRIES_FOR_PATTERNS)
    .map((e) => {
      const date = new Date(e.createdAt).toISOString().slice(0, 10);
      const excerpt = (e.text || '').replace(/\s+/g, ' ').slice(0, 140);
      return `${date} — ${e.mood} (valence ${e.valence?.toFixed(2) ?? '0.00'}): ${excerpt}`;
    })
    .join('\n');

  const phaseLines = phaseBreakdown
    ? Object.entries(phaseBreakdown)
        .filter(([, v]) => v.count > 0)
        .map(([phase, v]) => `${phase}: avg valence ${v.avgValence.toFixed(2)} across ${v.count} entries`)
        .join('\n')
    : '';

  return phaseLines ? `${lines}\n\nBy cycle phase:\n${phaseLines}` : lines;
}

const STOPWORDS = new Set([
  'about', 'after', 'again', 'because', 'been', 'before', 'being', 'could',
  'during', 'feel', 'feeling', 'felt', 'from', 'have', 'just', 'like', 'more',
  'much', 'myself', 'really', 'same', 'that', 'their', 'then', 'there',
  'they', 'this', 'today', 'with', 'would', 'into', 'some', 'what', 'when',
  'were', 'will', 'your', 'while',
]);

function fallbackPatterns({ entries, moodCounts, avgValence, phaseBreakdown }) {
  const topMood = Object.entries(moodCounts).sort((a, b) => b[1] - a[1])[0]?.[0];
  const trend = avgValence > 0.2 ? 'lighter than heavy' : avgValence < -0.2 ? 'heavier than light' : 'fairly mixed';

  const wordCounts = new Map();
  entries.forEach((e) => {
    (e.text || '')
      .toLowerCase()
      .match(/[a-z']+/g)
      ?.forEach((w) => {
        if (w.length < 5 || STOPWORDS.has(w)) return;
        wordCounts.set(w, (wordCounts.get(w) || 0) + 1);
      });
  });
  const themes = [...wordCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([w]) => w);

  let cycleNote = null;
  if (phaseBreakdown) {
    const ranked = Object.entries(phaseBreakdown)
      .filter(([, v]) => v.count >= 3)
      .sort((a, b) => a[1].avgValence - b[1].avgValence);
    if (ranked.length >= 2) {
      const [lowestPhase] = ranked[0];
      cycleNote = `Your entries during ${lowestPhase} tend to run heavier than the rest of your cycle.`;
    }
  }

  return {
    summary: `Across your last ${entries.length} entries, "${topMood}" shows up most often and the overall tone runs ${trend}.`,
    themes: themes.length ? themes : ['no strong recurring words yet'],
    cycleNote,
    suggestion: avgValence < -0.2
      ? 'On your heavier days, try writing one line about what would make tomorrow 5% lighter.'
      : 'Keep writing, even on the quiet days — small entries still build a clear pattern over time.',
  };
}

/**
 * Looks across many entries (not one) for recurring themes and, if cycle
 * data exists, a mood/phase correlation. `context` = { entries, moodCounts,
 * avgValence, phaseBreakdown }. Falls back to a deterministic, data-grounded
 * summary (word frequency + the computed phase breakdown) when no AI key is
 * configured, so the page never shows nothing.
 */
export async function analyzePatterns(context) {
  try {
    const raw = await callGemini(PATTERNS_PROMPT(buildDigest(context)), 400);
    if (!raw) return fallbackPatterns(context);
    const parsed = extractJson(raw);
    return {
      summary: String(parsed.summary || '').slice(0, 500) || fallbackPatterns(context).summary,
      themes: Array.isArray(parsed.themes) ? parsed.themes.slice(0, 5).map((t) => String(t).slice(0, 30)) : [],
      cycleNote: parsed.cycleNote ? String(parsed.cycleNote).slice(0, 220) : null,
      suggestion: String(parsed.suggestion || '').slice(0, 220) || fallbackPatterns(context).suggestion,
    };
  } catch (err) {
    console.error('[lumen] Gemini pattern analysis failed, using fallback:', err.message);
    return fallbackPatterns(context);
  }
}
