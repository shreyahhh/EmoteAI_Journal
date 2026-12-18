'use client';

export default function EntryCard({ entry, phaseMeta, cycleDay, onClick }) {
  const date = new Date(entry.createdAt).toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });

  return (
    <button
      onClick={onClick}
      className="w-full border border-line bg-surface p-4 text-left transition hover:border-line-strong"
    >
      <div className="flex items-center gap-2">
        <span
          className="h-2.5 w-2.5 shrink-0 rounded-full"
          style={{ backgroundColor: entry.color, boxShadow: `0 0 8px 2px ${entry.color}66` }}
        />
        <span className="font-serif text-emote-body text-ink-soft">{entry.mood}</span>
        <span className="ml-auto shrink-0 text-emote-caption text-ink-faint">{date}</span>
      </div>
      <p className="font-serif mt-2 line-clamp-2 text-emote-muted text-ink-soft">{entry.text}</p>
      {phaseMeta && (
        <p className="mt-2 text-emote-caption font-semibold uppercase tracking-wider" style={{ color: phaseMeta.color }}>
          day {cycleDay} · {phaseMeta.label}
        </p>
      )}
    </button>
  );
}
