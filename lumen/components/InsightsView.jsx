'use client';

import { useEffect, useState } from 'react';
import Starfield from './Starfield';
import MoodDistributionChart from './charts/MoodDistributionChart';
import FrequencyChart from './charts/FrequencyChart';
import PhaseValenceChart from './charts/PhaseValenceChart';
import AIPatternCard from './AIPatternCard';
import { loadData, setInsights } from '../lib/localStore';
import { computeMoodCounts, computeAvgValence, computePhaseBreakdown, computeWeeklyFrequency } from '../lib/analytics';

function buildStats(entries, periods, settings) {
  return {
    entryCount: entries.length,
    moodCounts: computeMoodCounts(entries),
    avgValence: computeAvgValence(entries),
    phaseBreakdown: computePhaseBreakdown(entries, periods, settings),
    weeklyFrequency: computeWeeklyFrequency(entries),
  };
}

export default function InsightsView() {
  const [entries, setEntries] = useState(null);
  const [stats, setStats] = useState(null);
  const [insights, setLocalInsights] = useState(null);

  useEffect(() => {
    const data = loadData();
    setEntries(data.entries);
    setStats(buildStats(data.entries, data.periods, data.settings));
    setLocalInsights(data.insights);
  }, []);

  async function handleAnalyze() {
    const res = await fetch('/api/analyze-patterns', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ entries, moodCounts: stats.moodCounts, avgValence: stats.avgValence, phaseBreakdown: stats.phaseBreakdown }),
    });
    const payload = await res.json();
    if (!res.ok) throw new Error(payload.error || 'Something went wrong.');
    setInsights(payload.insights);
    setLocalInsights(payload.insights);
  }

  if (!stats) {
    return (
      <main className="relative flex-1 flex items-center justify-center">
        <p className="font-serif text-emote-body text-ink-faint">loading your patterns…</p>
      </main>
    );
  }

  if (stats.entryCount === 0) {
    return (
      <main className="relative flex-1 flex flex-col">
        <Starfield />
        <header className="relative z-10 px-6 pt-8 pb-2 text-center">
          <h1 className="font-display text-emote-section text-ink">Insights</h1>
        </header>
        <section className="relative z-10 flex-1 flex items-center justify-center px-8 text-center">
          <p className="font-serif text-emote-section text-ink-faint max-w-xs">
            Nothing to break down yet — write a few entries on the Today tab first.
          </p>
        </section>
      </main>
    );
  }

  return (
    <main className="relative flex-1 flex flex-col">
      <Starfield />

      <header className="relative z-10 px-6 pt-8 pb-2 text-center">
        <h1 className="font-display text-emote-section text-ink">Insights</h1>
        <p className="mt-1 text-emote-muted text-ink-faint">
          patterns across {stats.entryCount} {stats.entryCount === 1 ? 'entry' : 'entries'}
        </p>
      </header>

      <section className="relative z-10 flex-1 space-y-5 px-5 pb-6">
        <AIPatternCard insights={insights} onAnalyze={handleAnalyze} entryCount={stats.entryCount} />

        <div className="border border-line bg-surface p-5">
          <p className="mb-4 text-emote-caption font-semibold uppercase tracking-wider text-ink-faint">mood distribution</p>
          <MoodDistributionChart moodCounts={stats.moodCounts} />
        </div>

        <div className="border border-line bg-surface p-5">
          <p className="mb-4 text-emote-caption font-semibold uppercase tracking-wider text-ink-faint">entries, last 8 weeks</p>
          <FrequencyChart weeklyFrequency={stats.weeklyFrequency} />
        </div>

        <div className="border border-line bg-surface p-5">
          <p className="mb-4 text-emote-caption font-semibold uppercase tracking-wider text-ink-faint">tone by cycle phase</p>
          <PhaseValenceChart phaseBreakdown={stats.phaseBreakdown} />
        </div>
      </section>
    </main>
  );
}
