'use client';

import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Settings } from 'lucide-react';
import Starfield from './Starfield';
import PhaseRing from './PhaseRing';
import CalendarGrid from './CalendarGrid';
import DaySheet from './DaySheet';
import LookingAhead from './LookingAhead';
import PeriodHistory from './PeriodHistory';
import PhaseGuide from './PhaseGuide';
import CycleSettingsSheet from './CycleSettingsSheet';
import { loadData, addPeriod, updatePeriod, removePeriodCovering, setSymptomLog, updateSettings } from '../lib/localStore';
import { buildMonthGrid, computeCycleState, daysBetween, formatRelativeDays, getPhaseMeta, toLocalDateKey, PREDICTION_DISCLAIMER } from '../lib/cycle';
import { buildPhaseJournalInsight } from '../lib/phaseInsight';

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function buildCycleView() {
  const { entries, periods, settings, symptomLogs } = loadData();
  const state = computeCycleState(periods, settings);
  const insight = state.hasData ? buildPhaseJournalInsight(entries, state.stats, state.today?.phase) : null;
  return { periods, settings, symptomLogs, state, insight };
}

export default function CycleView() {
  const [cycle, setCycle] = useState(null);
  const [cursor, setCursor] = useState(() => {
    const now = new Date();
    return { year: now.getFullYear(), month: now.getMonth() };
  });
  const [selectedDay, setSelectedDay] = useState(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [dismissedNudge, setDismissedNudge] = useState(false);

  useEffect(() => {
    setCycle(buildCycleView());
  }, []);

  const weeks = useMemo(() => {
    if (!cycle) return null;
    return buildMonthGrid({
      year: cursor.year,
      month: cursor.month,
      periods: cycle.periods,
      stats: cycle.state.stats,
      predictions: cycle.state.predictions,
      symptomLogs: cycle.symptomLogs,
      todayKey: cycle.state.todayKey,
    });
  }, [cycle, cursor]);

  function handlePeriodAction(action, date) {
    const todayKey = toLocalDateKey(new Date());
    const dateKey = date || todayKey;
    if (action === 'start') {
      const open = cycle.periods.find((p) => !p.endDate);
      if (!open) addPeriod(dateKey);
    } else if (action === 'end') {
      const open = cycle.periods.find((p) => !p.endDate);
      if (open) updatePeriod(open.id, { endDate: dateKey });
    } else if (action === 'removePeriod') {
      removePeriodCovering(dateKey);
    }
    setCycle(buildCycleView());
    setSelectedDay(null);
  }

  function handleSaveSymptoms(date, log) {
    setSymptomLog(date, log);
    setCycle(buildCycleView());
    setSelectedDay(null);
  }

  function handleSaveSettings(patch) {
    updateSettings(patch);
    setCycle(buildCycleView());
    setSettingsOpen(false);
  }

  function changeMonth(delta) {
    setCursor((prev) => {
      const d = new Date(prev.year, prev.month + delta, 1);
      return { year: d.getFullYear(), month: d.getMonth() };
    });
  }

  if (!cycle) {
    return (
      <main className="relative flex-1 flex items-center justify-center">
        <p className="font-serif text-emote-body text-ink-faint">loading your cycle…</p>
      </main>
    );
  }

  const { state, insight } = cycle;
  const openPeriod = state.predictions?.currentPeriod;
  const phase = state.today?.phase;
  const phaseMeta = phase ? getPhaseMeta(phase) : null;
  const daysUntil = state.predictions?.daysUntilNextPeriod;

  return (
    <main className="relative flex-1 flex flex-col">
      <Starfield />

      <header className="relative z-10 flex items-center justify-center px-6 pt-8 pb-2">
        <h1 className="font-display text-emote-section text-ink">Cycle</h1>
        <button
          onClick={() => setSettingsOpen(true)}
          aria-label="Cycle settings"
          className="absolute right-6 flex h-9 w-9 items-center justify-center border border-line text-ink-faint hover:bg-line"
        >
          <Settings className="h-4 w-4" />
        </button>
      </header>

      <section className="relative z-10 flex-1 flex flex-col items-center gap-5 px-6 pb-10">
        {!state.hasData ? (
          <p className="font-serif text-emote-body text-ink-soft max-w-xs text-center">
            Nothing logged yet — tap a day below to mark your first period start.
          </p>
        ) : (
          <>
            <PhaseRing
              cycleLength={state.stats.avgCycleLength}
              periodLength={state.stats.avgPeriodLength}
              cycleDay={state.today?.cycleDay}
              phase={phase}
            />

            <div className="text-center">
              <p className="font-display text-emote-section" style={{ color: phaseMeta?.color }}>
                {phaseMeta?.label || 'Unknown'}
              </p>
              <p className="mt-1 text-emote-caption uppercase tracking-wider text-ink-faint">
                {openPeriod ? 'period in progress' : daysUntil != null ? `next period ${formatRelativeDays(daysUntil)}` : null}
              </p>
            </div>

            {insight && (
              <div className="w-full max-w-sm border border-line bg-surface p-4 text-center">
                <p className="font-serif text-emote-muted italic text-ink-soft">{insight.text}</p>
              </div>
            )}

            {!dismissedNudge && state.predictions?.periodEndPrompt && (
              <div className="w-full max-w-sm border border-line bg-surface p-5">
                <p className="text-emote-muted text-ink-soft">
                  Your period started {daysBetween(state.todayKey, openPeriod.startDate) + 1} days ago. Has it ended?
                </p>
                <div className="mt-3 flex gap-2">
                  <button
                    onClick={() => handlePeriodAction('end')}
                    className="border border-violet bg-violet px-4 py-2 text-emote-caption font-semibold uppercase tracking-wider text-violet-ink"
                  >
                    yes, it ended
                  </button>
                  <button
                    onClick={() => setDismissedNudge(true)}
                    className="border border-line-strong px-4 py-2 text-emote-caption font-semibold uppercase tracking-wider text-ink-faint"
                  >
                    still going
                  </button>
                </div>
              </div>
            )}

            {!dismissedNudge && state.predictions?.latePeriodPrompt && (
              <div className="w-full max-w-sm border border-line bg-surface p-5">
                <p className="text-emote-muted text-ink-soft">Your period is later than usual. Log it if it's started.</p>
                <button
                  onClick={() => handlePeriodAction('start')}
                  className="mt-3 border border-violet bg-violet px-4 py-2 text-emote-caption font-semibold uppercase tracking-wider text-violet-ink"
                >
                  log it
                </button>
              </div>
            )}

            <LookingAhead predictions={state.predictions} todayKey={state.todayKey} />
          </>
        )}

        <div className="w-full max-w-sm border border-line bg-surface p-5">
          <div className="flex items-center justify-between">
            <button onClick={() => changeMonth(-1)} aria-label="Previous month" className="flex h-9 w-9 items-center justify-center border border-line text-ink-faint hover:bg-line">
              <ChevronLeft className="h-4 w-4" />
            </button>
            <p className="font-display text-emote-card-title text-ink-soft">
              {MONTH_NAMES[cursor.month]} {cursor.year}
            </p>
            <button onClick={() => changeMonth(1)} aria-label="Next month" className="flex h-9 w-9 items-center justify-center border border-line text-ink-faint hover:bg-line">
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {weeks && <CalendarGrid weeks={weeks} onSelectDay={(day) => setSelectedDay(day)} />}

          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-t border-line pt-3 text-emote-caption font-medium uppercase tracking-wider text-ink-faint">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-rose" /> period
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full border border-dashed border-rose" /> expected
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-ink/70" /> logged
            </span>
          </div>
        </div>

        {state.hasData && <PeriodHistory periods={state.stats.sortedPeriods} />}

        <PhaseGuide currentPhase={phase} />

        {state.hasData && <p className="text-center text-emote-caption text-ink-faint max-w-xs">{PREDICTION_DISCLAIMER}</p>}
      </section>

      {selectedDay && (
        <DaySheet
          day={selectedDay}
          busy={false}
          onClose={() => setSelectedDay(null)}
          onPeriodAction={handlePeriodAction}
          onSaveSymptoms={handleSaveSymptoms}
        />
      )}

      {settingsOpen && (
        <CycleSettingsSheet
          settings={cycle.settings}
          hasRealCycleData={state.stats.hasRealCycleData}
          onSave={handleSaveSettings}
          onClose={() => setSettingsOpen(false)}
        />
      )}
    </main>
  );
}
