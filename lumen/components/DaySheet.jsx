'use client';

import { useState } from 'react';
import BottomSheet from './BottomSheet';
import { FLOW_LEVELS, SYMPTOMS } from '../lib/symptoms';
import { getPhaseMeta } from '../lib/cycle';

export default function DaySheet({ day, onClose, onPeriodAction, onSaveSymptoms, busy }) {
  const [flow, setFlow] = useState(day.log?.flow || null);
  const [symptoms, setSymptoms] = useState(day.log?.symptoms || []);
  const [note, setNote] = useState(day.log?.note || '');

  const dateLabel = new Date(day.dateKey + 'T00:00:00').toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });
  const phaseMeta = day.phase ? getPhaseMeta(day.phase) : null;

  function toggleSymptom(id) {
    setSymptoms((prev) => (prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]));
  }

  return (
    <BottomSheet onClose={onClose}>
      <div className="flex items-center justify-between pt-1">
        <p className="font-serif text-emote-section text-ink">{dateLabel}</p>
        {phaseMeta && (
          <span className="text-emote-caption font-semibold uppercase tracking-wider" style={{ color: phaseMeta.color }}>
            day {day.cycleDay} · {phaseMeta.label}
          </span>
        )}
      </div>

      <div className="mt-5">
        <p className="mb-2 text-emote-caption font-semibold uppercase tracking-wider text-ink-faint">period</p>
        <div className="flex flex-wrap gap-2">
          {day.isLoggedPeriod ? (
            <button
              onClick={() => onPeriodAction('removePeriod', day.dateKey)}
              disabled={busy}
              className="border border-line-strong px-4 py-1.5 text-emote-caption font-semibold uppercase tracking-wider text-ink-soft disabled:opacity-40"
            >
              remove period day
            </button>
          ) : (
            <>
              <button
                onClick={() => onPeriodAction('start', day.dateKey)}
                disabled={busy}
                className="border border-rose bg-rose/20 px-4 py-1.5 text-emote-caption font-semibold uppercase tracking-wider text-ink disabled:opacity-40"
              >
                mark period start
              </button>
              <button
                onClick={() => onPeriodAction('end', day.dateKey)}
                disabled={busy}
                className="border border-line-strong px-4 py-1.5 text-emote-caption font-semibold uppercase tracking-wider text-ink-soft disabled:opacity-40"
              >
                mark period end
              </button>
            </>
          )}
        </div>
      </div>

      <div className="mt-5">
        <p className="mb-2 text-emote-caption font-semibold uppercase tracking-wider text-ink-faint">flow</p>
        <div className="flex flex-wrap gap-2">
          {FLOW_LEVELS.map((f) => (
            <button
              key={f.id}
              onClick={() => setFlow(flow === f.id ? null : f.id)}
              className={`border px-3 py-1 text-emote-caption font-semibold uppercase tracking-wider ring-1 ring-inset transition ${
                flow === f.id ? 'border-rose bg-rose/20 text-ink ring-rose/40' : 'border-transparent text-ink-faint ring-line'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5">
        <p className="mb-2 text-emote-caption font-semibold uppercase tracking-wider text-ink-faint">symptoms</p>
        <div className="flex flex-wrap gap-2">
          {SYMPTOMS.map((s) => (
            <button
              key={s.id}
              onClick={() => toggleSymptom(s.id)}
              className={`border px-3 py-1 text-emote-caption font-semibold uppercase tracking-wider ring-1 ring-inset transition ${
                symptoms.includes(s.id) ? 'border-violet bg-violet/25 text-ink ring-violet/40' : 'border-transparent text-ink-faint ring-line'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="anything else about today? (optional)"
        rows={2}
        className="font-serif mt-5 w-full resize-none rounded-none border-b border-line-strong bg-transparent px-0 py-2 text-emote-body text-ink placeholder:text-ink-faint focus:border-violet focus:outline-none"
      />

      <div className="mt-5 flex gap-3 pb-1">
        <button
          onClick={() => onSaveSymptoms(day.dateKey, { flow, symptoms, note })}
          disabled={busy}
          className="flex-1 border border-violet bg-violet py-2.5 text-emote-caption font-semibold uppercase tracking-wider text-violet-ink disabled:opacity-40"
        >
          save
        </button>
        <button
          onClick={onClose}
          className="border border-line-strong px-5 py-2.5 text-emote-caption font-semibold uppercase tracking-wider text-ink-faint hover:text-ink"
        >
          close
        </button>
      </div>
    </BottomSheet>
  );
}
