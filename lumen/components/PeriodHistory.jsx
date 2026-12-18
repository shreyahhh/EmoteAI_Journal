'use client';

import { daysBetween } from '../lib/cycle';

function formatDate(dateKey) {
  return new Date(dateKey + 'T00:00:00').toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

export default function PeriodHistory({ periods }) {
  const sorted = [...(periods || [])].sort((a, b) => b.startDate.localeCompare(a.startDate));
  if (sorted.length === 0) return null;

  return (
    <div className="w-full max-w-sm">
      <p className="mb-2 text-emote-caption font-semibold uppercase tracking-wider text-ink-faint">period history</p>
      <div className="divide-y divide-line border border-line bg-surface">
        {sorted.map((p) => {
          const length = p.endDate ? daysBetween(p.endDate, p.startDate) + 1 : null;
          return (
            <div key={p.id} className="flex items-center justify-between gap-3 px-5 py-3">
              <span className="text-emote-muted text-ink-soft">
                {formatDate(p.startDate)}
                {p.endDate ? ` – ${formatDate(p.endDate)}` : ' – ongoing'}
              </span>
              <span className="shrink-0 text-emote-caption text-ink-faint">{length ? `${length} days` : ''}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
