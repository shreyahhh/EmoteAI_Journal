'use client';

import { useState } from 'react';

export default function AIPatternCard({ insights, onAnalyze, entryCount }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);

  async function handleAnalyze() {
    setBusy(true);
    setError(null);
    try {
      await onAnalyze();
    } catch (err) {
      setError(err.message || 'Could not analyze right now.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="border border-line bg-surface p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="font-display text-emote-card-title text-ink">what Lumen notices</p>
        <button
          onClick={handleAnalyze}
          disabled={busy}
          className="shrink-0 border border-violet bg-violet px-4 py-1.5 text-emote-caption font-semibold uppercase tracking-wider text-violet-ink transition disabled:opacity-40"
        >
          {busy ? 'thinking…' : insights ? 're-analyze' : 'analyze'}
        </button>
      </div>

      {error && <p className="mt-3 text-emote-muted text-rose">{error}</p>}

      {!insights && !error && (
        <p className="mt-3 text-emote-muted text-ink-faint">
          {entryCount < 5
            ? `Write a few more entries first — you have ${entryCount}, Lumen looks for patterns from 5 onward.`
            : 'Ask Lumen to read back across your entries for recurring themes and, if you track your cycle, how your mood moves with it.'}
        </p>
      )}

      {insights && (
        <div className="mt-4 space-y-4">
          <p className="font-serif text-emote-body leading-relaxed text-ink-soft">{insights.summary}</p>

          {insights.themes?.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {insights.themes.map((t) => (
                <span key={t} className="border border-line px-3 py-1 text-emote-caption font-semibold uppercase tracking-wider text-ink-faint">
                  {t}
                </span>
              ))}
            </div>
          )}

          {insights.cycleNote && <p className="font-serif text-emote-muted italic text-rose">{insights.cycleNote}</p>}

          <div className="border border-line bg-surface p-3">
            <p className="font-serif text-emote-muted text-ink-soft">{insights.suggestion}</p>
          </div>

          <p className="text-emote-caption text-ink-faint">
            based on {insights.basedOn} entries · {new Date(insights.generatedAt).toLocaleDateString()}
          </p>
        </div>
      )}
    </div>
  );
}
