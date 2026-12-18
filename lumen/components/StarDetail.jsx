'use client';

import Link from 'next/link';
import BottomSheet from './BottomSheet';
import { getCycleDayAndPhase, getPhaseMeta, toLocalDateKey } from '../lib/cycle';

export default function StarDetail({ entry, stats, onClose }) {
  const date = new Date(entry.createdAt).toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });

  const dateKey = toLocalDateKey(new Date(entry.createdAt));
  const position = stats ? getCycleDayAndPhase(dateKey, stats, dateKey) : null;
  const phaseMeta = position ? getPhaseMeta(position.phase) : null;

  return (
    <BottomSheet onClose={onClose}>
      <div className="flex items-center gap-2 pt-1">
        <span
          className="h-2.5 w-2.5 rounded-full"
          style={{ backgroundColor: entry.color, boxShadow: `0 0 12px 3px ${entry.color}77` }}
        />
        <span className="font-serif text-emote-body text-ink-soft">{entry.mood}</span>
        <span className="ml-auto text-emote-caption text-ink-faint">{date}</span>
      </div>

      {phaseMeta && (
        <p className="mt-1.5 text-emote-caption font-semibold uppercase tracking-wider" style={{ color: phaseMeta.color }}>
          day {position.cycleDay} · {phaseMeta.label}
        </p>
      )}

      <p className="font-serif mt-4 text-emote-section leading-relaxed text-ink whitespace-pre-wrap">{entry.text}</p>

      <div className="mt-4 border border-line bg-surface p-4">
        <p className="font-serif italic text-emote-body text-ink-soft">{entry.reflection}</p>
      </div>

      <div className="mt-5 flex gap-3 pb-1">
        <Link
          href={`/journal/${entry.id}`}
          className="flex-1 border border-violet bg-violet py-2.5 text-center text-emote-caption font-semibold uppercase tracking-wider text-violet-ink"
        >
          open full entry
        </Link>
        <button
          onClick={onClose}
          className="border border-line-strong px-5 py-2.5 text-emote-caption font-semibold uppercase tracking-wider text-ink-faint transition hover:text-ink"
        >
          close
        </button>
      </div>
    </BottomSheet>
  );
}
