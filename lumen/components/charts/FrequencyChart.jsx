'use client';

const MAX_BAR_PX = 72;

export default function FrequencyChart({ weeklyFrequency }) {
  const max = Math.max(1, ...weeklyFrequency.map((w) => w.count));

  return (
    <div className="flex items-end gap-1.5" style={{ height: MAX_BAR_PX + 20 }}>
      {weeklyFrequency.map((w) => (
        <div key={w.label} className="flex flex-1 flex-col items-center gap-1">
          <div className="w-full bg-violet/70" style={{ height: Math.max(4, Math.round((w.count / max) * MAX_BAR_PX)) }} />
          <span className="text-emote-caption text-ink-faint">{w.label}</span>
        </div>
      ))}
    </div>
  );
}
