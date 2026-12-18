'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Plus } from 'lucide-react';
import Sky from './Sky';
import Starfield from './Starfield';
import Composer from './Composer';
import StarDetail from './StarDetail';
import { loadData, addEntry } from '../lib/localStore';
import { computeCycleState, getPhaseMeta, formatRelativeDays } from '../lib/cycle';

export default function TodayView() {
  const [entries, setEntries] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(null);
  const [selected, setSelected] = useState(null);
  const [cycleState, setCycleState] = useState(null);
  const [justSaid, setJustSaid] = useState(null);

  useEffect(() => {
    const data = loadData();
    setEntries(data.entries);
    setCycleState(computeCycleState(data.periods, data.settings));
    setLoaded(true);
  }, []);

  async function handleSubmit(text) {
    setSending(true);
    setError(null);
    setJustSaid(null);
    try {
      const res = await fetch('/api/analyze-entry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Something went wrong.');
      const entry = addEntry({ text, ...data.analysis });
      setEntries((prev) => [...prev, entry]);
      setJustSaid(entry);
    } catch (err) {
      setError(err.message || 'Something went wrong. Try again.');
    } finally {
      setSending(false);
    }
  }

  const recent = entries.slice(-10);
  const phase = cycleState?.today?.phase;
  const phaseMeta = phase ? getPhaseMeta(phase) : null;
  const daysUntil = cycleState?.predictions?.daysUntilNextPeriod;

  return (
    <main className="relative flex-1 flex flex-col">
      <Starfield />

      <header className="relative z-10 px-6 pt-8 pb-1 text-center">
        <h1 className="font-display text-emote-display text-ink">Lumen</h1>
        <p className="mt-1 text-emote-muted text-ink-faint">write how you feel. watch it become a star.</p>
      </header>

      <div className="relative z-10 mx-auto mt-2">
        {phaseMeta ? (
          <Link
            href="/cycle"
            className="flex items-center gap-2 border border-line bg-surface px-4 py-1.5 text-emote-caption font-semibold uppercase tracking-wider text-ink-soft transition hover:border-line-strong"
          >
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: phaseMeta.color }} />
            day {cycleState.today.cycleDay} · {phaseMeta.label}
            {daysUntil != null && <span className="text-ink-faint"> · next period {formatRelativeDays(daysUntil)}</span>}
          </Link>
        ) : (
          <Link
            href="/cycle"
            className="flex items-center gap-1.5 border border-line bg-surface px-4 py-1.5 text-emote-caption font-semibold uppercase tracking-wider text-ink-faint transition hover:border-line-strong"
          >
            <Plus className="h-3 w-3" /> track your cycle
          </Link>
        )}
      </div>

      {justSaid && (
        <div className="relative z-10 mx-auto mt-4 w-full max-w-sm px-4">
          <div className="border border-line bg-surface p-4 text-center">
            <p className="font-serif italic text-emote-body text-ink-soft">{justSaid.reflection}</p>
          </div>
        </div>
      )}

      <Sky entries={recent} loaded={loaded} onSelect={setSelected} />

      {entries.length > 0 && (
        <Link
          href="/journal"
          className="relative z-10 mx-auto mb-2 flex items-center gap-1 text-emote-caption text-ink-faint transition hover:text-ink-soft"
        >
          see all {entries.length} entries <ArrowRight className="h-3 w-3" />
        </Link>
      )}

      <Composer onSubmit={handleSubmit} sending={sending} error={error} />

      {selected && (
        <StarDetail
          entry={selected}
          stats={cycleState?.hasData ? cycleState.stats : null}
          onClose={() => setSelected(null)}
        />
      )}
    </main>
  );
}
