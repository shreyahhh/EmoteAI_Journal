'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Sky from './Sky';
import Starfield from './Starfield';
import EntryCard from './EntryCard';
import { loadData } from '../lib/localStore';
import { computeCycleState, getCycleDayAndPhase, getPhaseMeta, toLocalDateKey } from '../lib/cycle';

export default function JournalView() {
  const router = useRouter();
  const [entries, setEntries] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [stats, setStats] = useState(null);
  const [view, setView] = useState('list');

  useEffect(() => {
    const data = loadData();
    setEntries(data.entries);
    const state = computeCycleState(data.periods, data.settings);
    setStats(state.hasData ? state.stats : null);
    setLoaded(true);
  }, []);

  const ordered = [...entries].reverse();

  function phaseFor(entry) {
    if (!stats) return { phaseMeta: null, cycleDay: null };
    const dateKey = toLocalDateKey(new Date(entry.createdAt));
    const position = getCycleDayAndPhase(dateKey, stats, dateKey);
    return position ? { phaseMeta: getPhaseMeta(position.phase), cycleDay: position.cycleDay } : { phaseMeta: null, cycleDay: null };
  }

  function openEntry(entry) {
    router.push(`/journal/${entry.id}`);
  }

  return (
    <main className="relative flex-1 flex flex-col">
      <Starfield />

      <header className="relative z-10 flex items-center justify-between px-6 pt-8 pb-4">
        <div>
          <h1 className="font-display text-emote-section text-ink">Journal</h1>
          <p className="text-emote-caption text-ink-faint">{entries.length} {entries.length === 1 ? 'entry' : 'entries'}</p>
        </div>
        <div className="flex gap-1 border border-line p-1">
          {['list', 'sky'].map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`px-3 py-1 text-emote-caption font-semibold uppercase tracking-wider transition ${
                view === v ? 'bg-violet text-violet-ink' : 'text-ink-faint'
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </header>

      {view === 'sky' ? (
        <Sky entries={entries} loaded={loaded} onSelect={openEntry} />
      ) : loaded && entries.length === 0 ? (
        <section className="relative z-10 flex-1 flex items-center justify-center px-8 text-center">
          <p className="font-serif text-emote-section text-ink-faint max-w-xs">No entries yet — write your first on the Today tab.</p>
        </section>
      ) : (
        <section className="relative z-10 flex-1 space-y-3 px-4 pb-6">
          {ordered.map((entry) => {
            const { phaseMeta, cycleDay } = phaseFor(entry);
            return (
              <EntryCard
                key={entry.id}
                entry={entry}
                phaseMeta={phaseMeta}
                cycleDay={cycleDay}
                onClick={() => openEntry(entry)}
              />
            );
          })}
        </section>
      )}
    </main>
  );
}
