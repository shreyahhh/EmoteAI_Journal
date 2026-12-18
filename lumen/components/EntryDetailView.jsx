'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Trash2 } from 'lucide-react';
import Starfield from './Starfield';
import { loadData, removeEntry } from '../lib/localStore';
import { computeCycleState, getCycleDayAndPhase, getPhaseMeta, toLocalDateKey } from '../lib/cycle';

export default function EntryDetailView() {
  const { id } = useParams();
  const router = useRouter();
  const [entry, setEntry] = useState(undefined);
  const [phaseInfo, setPhaseInfo] = useState(null);
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  useEffect(() => {
    const data = loadData();
    const found = data.entries.find((e) => e.id === id) ?? null;
    setEntry(found);
    if (found) {
      const state = computeCycleState(data.periods, data.settings);
      if (state.hasData) {
        const dateKey = toLocalDateKey(new Date(found.createdAt));
        const position = getCycleDayAndPhase(dateKey, state.stats, dateKey);
        if (position) setPhaseInfo({ ...position, meta: getPhaseMeta(position.phase) });
      }
    }
  }, [id]);

  function handleDelete() {
    removeEntry(id);
    router.push('/journal');
  }

  if (entry === undefined) {
    return (
      <main className="relative flex-1 flex items-center justify-center">
        <p className="font-serif text-emote-body text-ink-faint">loading…</p>
      </main>
    );
  }

  if (entry === null) {
    return (
      <main className="relative flex-1 flex flex-col items-center justify-center gap-4 px-6 text-center">
        <Starfield />
        <p className="relative z-10 font-serif text-emote-section text-ink-faint">This entry doesn't exist anymore.</p>
        <Link href="/journal" className="relative z-10 flex items-center gap-1.5 text-emote-caption font-semibold uppercase tracking-wider text-ink-soft">
          <ArrowLeft className="h-3 w-3" /> back to journal
        </Link>
      </main>
    );
  }

  const date = new Date(entry.createdAt).toLocaleString(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });

  return (
    <main className="relative flex-1 flex flex-col">
      <Starfield />

      <header className="relative z-10 flex items-center justify-between px-6 pt-8 pb-4">
        <Link href="/journal" className="flex items-center gap-1.5 text-emote-caption font-semibold uppercase tracking-wider text-ink-faint hover:text-ink-soft">
          <ArrowLeft className="h-3.5 w-3.5" /> journal
        </Link>
        <button
          onClick={() => (confirmingDelete ? handleDelete() : setConfirmingDelete(true))}
          onBlur={() => setConfirmingDelete(false)}
          className={`flex items-center gap-1.5 border px-3 py-1.5 text-emote-caption font-semibold uppercase tracking-wider transition ${
            confirmingDelete ? 'border-rose bg-rose/20 text-rose' : 'border-line text-ink-faint hover:text-rose'
          }`}
        >
          <Trash2 className="h-3.5 w-3.5" /> {confirmingDelete ? 'confirm delete' : 'delete'}
        </button>
      </header>

      <section className="relative z-10 mx-auto w-full max-w-lg flex-1 px-6 pb-16">
        <div className="flex items-center gap-2">
          <span
            className="h-3 w-3 rounded-full"
            style={{ backgroundColor: entry.color, boxShadow: `0 0 14px 4px ${entry.color}66` }}
          />
          <span className="font-serif text-emote-card-title capitalize text-ink">{entry.mood}</span>
        </div>
        <p className="mt-1 text-emote-caption text-ink-faint">{date}</p>

        {phaseInfo && (
          <p className="mt-2 inline-flex border border-line px-3 py-1 text-emote-caption font-semibold uppercase tracking-wider" style={{ color: phaseInfo.meta.color }}>
            day {phaseInfo.cycleDay} · {phaseInfo.meta.label}
          </p>
        )}

        <p className="font-serif mt-6 whitespace-pre-wrap text-emote-section leading-relaxed text-ink">{entry.text}</p>

        <div className="mt-8 border border-line bg-surface p-5">
          <p className="text-emote-caption font-semibold uppercase tracking-wider text-ink-faint">lumen's reflection</p>
          <p className="font-serif mt-2 italic text-emote-body text-ink-soft">{entry.reflection}</p>
        </div>
      </section>
    </main>
  );
}
