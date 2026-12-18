'use client';

import { daysBetween, formatRelativeDays } from '../lib/cycle';

function Row({ label, dateKey, todayKey, dotColor }) {
  if (!dateKey) return null;
  const diff = daysBetween(dateKey, todayKey);
  const date = new Date(dateKey + 'T00:00:00').toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  return (
    <div className="flex items-center justify-between gap-3 px-5 py-3.5">
      <span className="flex items-center gap-2 text-emote-muted text-ink-soft">
        <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: dotColor }} aria-hidden />
        {label}
      </span>
      <span className="shrink-0 text-emote-muted font-medium text-ink">
        {date} · {formatRelativeDays(diff)}
      </span>
    </div>
  );
}

export default function LookingAhead({ predictions, todayKey }) {
  if (!predictions) return null;
  const { nextPeriodStartKey, ovulationDateKey, fertileWindow, pmsWindow, isIrregular } = predictions;

  return (
    <div className="w-full max-w-sm divide-y divide-line border border-line bg-surface">
      <Row label="Next period" dateKey={nextPeriodStartKey} todayKey={todayKey} dotColor="#d9909a" />
      {!isIrregular && <Row label="Fertile window starts" dateKey={fertileWindow?.startKey} todayKey={todayKey} dotColor="#f0b866" />}
      {!isIrregular && <Row label="Ovulation (est.)" dateKey={ovulationDateKey} todayKey={todayKey} dotColor="#f0b866" />}
      <Row label="PMS window starts" dateKey={pmsWindow?.startKey} todayKey={todayKey} dotColor="#b7a6de" />
      {isIrregular && (
        <p className="px-5 py-3 text-emote-caption text-ink-faint">
          Your cycles vary enough that ovulation and the fertile window aren't estimated.
        </p>
      )}
    </div>
  );
}
