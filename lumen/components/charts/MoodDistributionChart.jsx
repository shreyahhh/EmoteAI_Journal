'use client';

export default function MoodDistributionChart({ moodCounts }) {
  const rows = Object.entries(moodCounts).sort((a, b) => b[1] - a[1]).slice(0, 6);
  if (rows.length === 0) return null;
  const max = Math.max(...rows.map(([, c]) => c));

  return (
    <div className="space-y-2">
      {rows.map(([mood, count]) => (
        <div key={mood} className="flex items-center gap-3">
          <span className="w-20 shrink-0 font-serif text-emote-muted text-ink-soft">{mood}</span>
          <div className="h-2.5 flex-1 overflow-hidden border border-line bg-surface">
            <div className="h-full bg-gold" style={{ width: `${Math.max(6, (count / max) * 100)}%` }} />
          </div>
          <span className="w-5 shrink-0 text-right text-emote-caption text-ink-faint">{count}</span>
        </div>
      ))}
    </div>
  );
}
