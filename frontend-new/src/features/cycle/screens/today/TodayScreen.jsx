import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BottomSheet } from '../../../../components/ui/sheet';
import { Button } from '../../../../components/ui/button';
import {
  formatRelativeDays,
  getPhaseMeta,
  PREDICTION_DISCLAIMER,
  addDays,
  buildRingDays,
} from '../../models/cycleCalculations';
import { buildPhaseJournalInsight, buildDailyToneMap } from '../../models/cycleJournalInsight';
import CycleRing from '../../components/CycleRing';
import FlowPicker from '../../components/FlowPicker';
import LogSheetContent from './LogSheetContent';

function formatDate(dateKey) {
  return new Date(`${dateKey}T00:00:00`).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' });
}
function formatShortDate(dateKey) {
  return new Date(`${dateKey}T00:00:00`).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
}

const RingCenter = ({ cycleDay, phase, inPeriod, note }) => {
  const meta = getPhaseMeta(phase);
  return (
    <>
      <p className="text-emote-caption uppercase tracking-wider text-cycle-faint">Day</p>
      <p className="font-display text-[3.2rem] leading-none text-cycle-text">{cycleDay}</p>
      <p className="mt-1 text-emote-body font-medium" style={{ color: inPeriod ? '#D9909A' : meta?.color }}>
        {inPeriod ? 'Period' : meta?.label}
      </p>
      {note ? <p className="mt-0.5 text-emote-caption text-cycle-faint">{note}</p> : null}
    </>
  );
};

/** Header phase pill + status line (section 6.1) — only shown mid-cycle, never during a period (the period state already covers "started on" and "usually lasts" below). */
const PhaseStatusHeader = ({ today, predictions }) => {
  const meta = getPhaseMeta(today.phase);
  return (
    <div className="mb-6 flex w-full max-w-sm flex-col items-center gap-2 text-center lg:max-w-none lg:items-start lg:text-left">
      <span
        className="rounded-none border px-3.5 py-1.5 text-emote-caption font-semibold uppercase tracking-wider"
        style={{ borderColor: meta?.color, color: meta?.color }}
      >
        {meta?.label} phase &middot; day {today.cycleDay}
      </span>
      <p className="text-emote-muted text-cycle-faint">
        Last period: {formatShortDate(today.anchor.startDate)}
        {today.anchor.endDate ? ` to ${formatShortDate(today.anchor.endDate)}` : ' (ongoing)'} &middot; next expected around{' '}
        {predictions.isIrregular && predictions.nextPeriodRange
          ? `${formatShortDate(predictions.nextPeriodRange.startKey)}–${formatShortDate(predictions.nextPeriodRange.endKey)}`
          : formatShortDate(predictions.nextPeriodStartKey)}
        .
      </p>
    </div>
  );
};

const RING_LEGEND = [
  { label: 'Menstrual', swatchClass: 'bg-cycle-menstrual' },
  { label: 'Follicular', swatchClass: 'bg-cycle-follicular' },
  { label: 'Ovulatory', swatchClass: 'bg-cycle-ovulatory' },
  { label: 'Luteal', swatchClass: 'bg-cycle-luteal' },
];

const RingLegend = () => (
  <div className="mt-6 flex max-w-xs flex-col items-center gap-2.5 text-center lg:items-start lg:text-left">
    <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 lg:justify-start">
      {RING_LEGEND.map((l) => (
        <span key={l.label} className="flex items-center gap-1.5 text-emote-caption font-medium uppercase tracking-wider text-cycle-faint">
          <span className={`h-2 w-2 rounded-full ${l.swatchClass}`} aria-hidden /> {l.label}
        </span>
      ))}
      <span className="flex items-center gap-1.5 text-emote-caption font-medium uppercase tracking-wider text-cycle-faint">
        <span className="h-2 w-2 rounded-full border border-dashed border-cycle-menstrual" aria-hidden /> Estimated period
      </span>
    </div>
    <p className="text-emote-muted text-cycle-faint">Fuller pink days had heavier flow &middot; small dots show your journal tone.</p>
  </div>
);

const LOOKING_AHEAD_DOT = {
  ovulation: 'bg-cycle-ovulatory',
  pms: 'bg-cycle-luteal',
};

/** The two forecasts the "Next period" tile doesn't already cover (section 10) — hidden for irregular cycles, where single dates aren't shown. */
const LookingAhead = ({ predictions, todayKey }) => {
  if (predictions.isIrregular || !predictions.ovulationDateKey) return null;
  const rows = [
    { id: 'ovulation', label: 'Estimated ovulation', dateKey: predictions.ovulationDateKey },
    { id: 'pms', label: 'Likely PMS days start', dateKey: predictions.pmsWindow.startKey },
  ];
  return (
    <div className="mt-5 w-full max-w-sm lg:max-w-none">
      <p className="mb-2 text-left text-emote-caption font-semibold uppercase tracking-wider text-cycle-faint">Coming up</p>
      <div className="divide-y divide-cycle-line border border-cycle-line bg-cycle-surface-2">
      {rows.map((r) => (
        <div key={r.id} className="flex items-center justify-between gap-3 px-5 py-3.5">
          <span className="flex items-center gap-2 text-emote-muted text-cycle-text-2">
            <span className={`h-2 w-2 shrink-0 rounded-full ${LOOKING_AHEAD_DOT[r.id]}`} aria-hidden />
            {r.label}
          </span>
          <span className="shrink-0 text-emote-muted font-medium text-cycle-text">
            {formatShortDate(r.dateKey)} &middot; {formatRelativeDays(r.dateKey, todayKey)}
          </span>
        </div>
      ))}
      </div>
    </div>
  );
};

const Tiles = ({ predictions, onOpenPhaseGuide, todayKey, phase }) => {
  const meta = getPhaseMeta(phase);
  return (
    <div className="mt-6 grid grid-cols-2 gap-4">
      <div className="rounded-none border border-t-2 border-cycle-line border-t-cycle-menstrual bg-cycle-surface-2 p-5">
        <p className="text-emote-caption uppercase tracking-wider text-cycle-faint">Next period</p>
        <p className="mt-1.5 text-emote-body font-medium text-cycle-text">
          {predictions.isIrregular && predictions.nextPeriodRange
            ? `~${formatDate(predictions.nextPeriodRange.startKey)}–${formatDate(predictions.nextPeriodRange.endKey)}`
            : `~${formatDate(predictions.nextPeriodStartKey)}`}
        </p>
        <p className="text-emote-caption text-cycle-faint">{formatRelativeDays(predictions.nextPeriodStartKey, todayKey)}</p>
      </div>
      <button
        type="button"
        onClick={onOpenPhaseGuide}
        className="rounded-none border border-t-2 border-cycle-line bg-cycle-surface-2 p-5 text-left transition hover:border-cycle-text-2/40"
        style={{ borderTopColor: meta?.color }}
      >
        <p className="text-emote-caption uppercase tracking-wider text-cycle-faint">This phase</p>
        <p className="mt-1.5 flex items-center gap-1 text-emote-body font-medium" style={{ color: meta?.color }}>
          {meta?.label}
        </p>
        <p className="flex items-center gap-1 text-emote-caption text-cycle-faint">
          What to expect <ArrowRight className="h-3 w-3" />
        </p>
      </button>
    </div>
  );
};

const JournalInsightCard = ({ insight }) => {
  if (!insight) return null;
  return (
    <div className="mt-6 rounded-none border border-cycle-luteal/50 bg-cycle-surface-2 p-5">
      <p className="text-emote-caption font-semibold uppercase tracking-wider text-cycle-luteal">From your journal</p>
      <p className="mt-2 font-serif text-emote-body leading-relaxed text-cycle-text-2">{insight.text}</p>
    </div>
  );
};

const LatePeriodBanner = ({ onLogIt, isReadOnly }) => (
  <div className="mt-6 w-full max-w-sm rounded-none border border-l-2 border-cycle-line border-l-cycle-menstrual bg-cycle-surface-2 p-5 text-left lg:max-w-none">
    <p className="text-emote-muted text-cycle-text-2">Your period is later than usual{isReadOnly ? '.' : '. Log it if it’s started.'}</p>
    {isReadOnly ? null : (
      <Button type="button" variant="outline" size="sm" onClick={onLogIt} className="mt-3 rounded-none border-cycle-line text-cycle-text">
        My period started
      </Button>
    )}
  </div>
);

const PeriodEndBanner = ({ onYes, onStillGoing, isReadOnly }) => (
  <div className="mt-6 w-full max-w-sm rounded-none border border-l-2 border-cycle-line border-l-cycle-menstrual bg-cycle-surface-2 p-5 text-left lg:max-w-none">
    <p className="text-emote-muted text-cycle-text-2">Has your period ended?</p>
    {isReadOnly ? null : (
      <div className="mt-3 flex gap-2">
        <Button type="button" size="sm" onClick={onYes} className="rounded-none bg-cycle-accent text-cycle-accent-ink">
          Yes, it ended
        </Button>
        <Button type="button" variant="outline" size="sm" onClick={onStillGoing} className="rounded-none border-cycle-line text-cycle-text">
          Still going
        </Button>
      </div>
    )}
  </div>
);

/** Stands in for the whole log panel/sheet while viewing someone else's cycle read-only. */
const ReadOnlyNotice = () => (
  <div className="flex min-h-[200px] flex-col items-center justify-center p-6 text-center">
    <p className="text-emote-muted text-cycle-faint">You&rsquo;re viewing this cycle read-only — there&rsquo;s nothing to log here.</p>
  </div>
);

const TodayEmptyState = ({ onLogPeriodStart }) => (
  <div className="flex flex-col items-center px-4 py-14 text-center">
    <svg width="168" height="168" viewBox="0 0 168 168" aria-hidden className="cycle-rise">
      <circle cx="84" cy="84" r="74" fill="none" className="stroke-cycle-line" strokeWidth="7" strokeLinecap="round" strokeDasharray="0.1 14.6" />
      <circle cx="84" cy="84" r="58" fill="none" className="stroke-cycle-line" strokeWidth="1" opacity="0.6" />
      <text x="84" y="80" textAnchor="middle" className="fill-cycle-faint font-display" fontSize="30">Day</text>
      <text x="84" y="108" textAnchor="middle" className="fill-cycle-faint font-display" fontSize="30">&mdash;</text>
    </svg>
    <h2 className="mt-6 font-display text-emote-section text-cycle-text">No cycle logged yet</h2>
    <p className="mt-1.5 max-w-xs text-emote-muted text-cycle-faint">
      Log your first period and Cycle will start showing your phase and predictions here.
    </p>
    <Button type="button" onClick={onLogPeriodStart} className="mt-5 min-h-[54px] rounded-none bg-cycle-accent px-7 text-cycle-accent-ink">
      My period started today
    </Button>
  </div>
);

/**
 * Today — switches between three states (2.1 default, 2.3 after logging,
 * 2.4 during a period) and two layouts (mobile: sheet-based logging;
 * desktop: the log panel inline, per the responsive spec in section 7).
 */
const TodayScreen = ({ entries, data, isDesktop, onOpenPhaseGuide }) => {
  const { state, todayKey, getLogFor, saveDailyLog, startPeriodToday, endPeriod, periods, isReadOnly } = data;
  const [sheetOpen, setSheetOpen] = useState(false);
  const [draft, setDraft] = useState(() => getLogFor(todayKey));
  const [saving, setSaving] = useState(false);
  const [justSaved, setJustSaved] = useState(false);
  const [dismissedEndPrompt, setDismissedEndPrompt] = useState(false);

  useEffect(() => {
    setDraft(getLogFor(todayKey));
  }, [getLogFor, todayKey]);

  // Destructured ahead of the empty-state return (rather than after it) so
  // the hooks below always run in the same order, whether or not a cycle
  // has been logged yet.
  const { today, predictions } = state.hasData ? state : { today: null, predictions: null };
  const toneByDate = useMemo(() => buildDailyToneMap(entries), [entries]);
  // Always exactly the user's own (or averaged) cycle length, e.g. a 28-day
  // setting draws a 28-day ring — never stretched, even when the current
  // period is overdue (buildRingDays pins "today" to the ring's last slot
  // in that case instead of growing the ring past the usual length).
  const ringDays = useMemo(() => {
    if (!today || !predictions) return [];
    return buildRingDays({
      anchorStartKey: today.anchor.startDate,
      ringLength: predictions.avgCycleLength,
      periodLength: predictions.avgPeriodLength,
      periods,
      getLogFor,
      todayKey,
      toneByDate,
    });
  }, [today, predictions, periods, getLogFor, todayKey, toneByDate]);

  if (!state.hasData) {
    return <TodayEmptyState onLogPeriodStart={() => startPeriodToday()} />;
  }

  const inPeriod = Boolean(predictions.currentPeriod);
  const storedLog = getLogFor(todayKey);
  const hasLoggedToday = Boolean(
    (storedLog.flow && storedLog.flow !== 'none') ||
      (storedLog.pain && storedLog.pain !== 'none') ||
      storedLog.mood.length ||
      storedLog.symptoms.length ||
      storedLog.sleep ||
      storedLog.cravings.length ||
      (storedLog.discharge && storedLog.discharge !== 'none') ||
      storedLog.products.length,
  );
  const insight = buildPhaseJournalInsight(entries, state.stats, today.phase);

  const handleDraftChange = (field, value) => setDraft((prev) => ({ ...prev, [field]: value }));

  const handleSave = async () => {
    setSaving(true);
    const { error } = await saveDailyLog(todayKey, draft);
    setSaving(false);
    if (!error) {
      setJustSaved(true);
      setTimeout(() => setJustSaved(false), 1600);
      if (!isDesktop) setSheetOpen(false);
    }
  };

  const handleInlineFlowTap = async (flow) => {
    setDraft((prev) => ({ ...prev, flow }));
    await saveDailyLog(todayKey, { flow });
  };

  const context = contextLine(predictions, inPeriod);
  const centerNote = inPeriod
    ? `period, day ${today.cycleDay}`
    : predictions.daysUntilNextPeriod > 0 && predictions.daysUntilNextPeriod <= 6
      ? `period in about ${predictions.daysUntilNextPeriod} day${predictions.daysUntilNextPeriod === 1 ? '' : 's'}`
      : `of about ${predictions.avgCycleLength}`;

  const ring = (
    <CycleRing
      cycleLength={predictions.avgCycleLength}
      periodLength={predictions.avgPeriodLength}
      cycleDay={today.cycleDay}
      phase={today.phase}
      size={isDesktop ? 300 : 280}
      days={ringDays}
    >
      <RingCenter cycleDay={today.cycleDay} phase={today.phase} inPeriod={inPeriod} note={centerNote} />
    </CycleRing>
  );

  const left = (
    <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
      {!inPeriod ? <PhaseStatusHeader today={today} predictions={predictions} /> : null}
      <div className="cycle-rise">{ring}</div>
      <div className="cycle-rise" style={{ animationDelay: '90ms' }}>
        <RingLegend />
      </div>
      <p className="mt-6 max-w-[260px] text-emote-muted text-cycle-text-2 lg:max-w-none">{context}</p>

      {predictions.periodEndPrompt && !dismissedEndPrompt ? (
        <PeriodEndBanner
          onYes={() => endPeriod(predictions.currentPeriod.id)}
          onStillGoing={() => setDismissedEndPrompt(true)}
          isReadOnly={isReadOnly}
        />
      ) : predictions.latePeriodPrompt ? (
        <LatePeriodBanner onLogIt={() => startPeriodToday()} isReadOnly={isReadOnly} />
      ) : null}

      {inPeriod ? (
        <div className="mt-6 w-full max-w-sm lg:max-w-none">
          <p className="mb-3 text-emote-muted font-medium text-cycle-text-2">How&rsquo;s your flow today?</p>
          {isReadOnly ? (
            <p className="text-emote-body font-medium text-cycle-menstrual">
              {draft.flow && draft.flow !== 'none' ? LABELS[draft.flow] || draft.flow : 'Not logged yet'}
            </p>
          ) : (
            <>
              <FlowPicker value={draft.flow} onChange={handleInlineFlowTap} />
              {!isDesktop ? (
                <button
                  type="button"
                  onClick={() => setSheetOpen(true)}
                  className="mt-4 min-h-11 text-emote-muted font-semibold uppercase tracking-wider text-cycle-accent"
                >
                  Add pain, mood or symptoms
                </button>
              ) : null}
            </>
          )}
          <div className="mt-4 grid grid-cols-2 gap-4 text-left">
            <div className="rounded-none border border-cycle-line bg-cycle-surface-2 p-4">
              <p className="text-emote-caption text-cycle-faint">Started</p>
              <p className="mt-0.5 text-emote-muted font-medium text-cycle-menstrual">{formatDate(predictions.currentPeriod.startDate)}</p>
              <p className="text-emote-caption text-cycle-faint">{formatRelativeDays(predictions.currentPeriod.startDate, todayKey)}</p>
            </div>
            <div className="rounded-none border border-cycle-line bg-cycle-surface-2 p-4">
              <p className="text-emote-caption text-cycle-faint">Usually lasts</p>
              <p className="mt-0.5 text-emote-muted font-medium text-cycle-text">{predictions.avgPeriodLength} days</p>
              <p className="text-emote-caption text-cycle-faint">
                ends ~{formatDate(addDays(predictions.currentPeriod.startDate, predictions.avgPeriodLength - 1))}
              </p>
            </div>
          </div>
          {isReadOnly ? null : (
            <Button
              type="button"
              variant="outline"
              onClick={() => endPeriod(predictions.currentPeriod.id)}
              className="mt-4 min-h-[54px] w-full rounded-none border-cycle-line text-cycle-text"
            >
              My period ended
            </Button>
          )}
        </div>
      ) : isReadOnly ? null : !isDesktop ? (
        <div className="mt-6 flex w-full max-w-sm flex-col gap-2.5">
          <Button type="button" onClick={() => setSheetOpen(true)} className="min-h-[54px] rounded-none bg-cycle-accent text-cycle-accent-ink hover:brightness-110">
            {hasLoggedToday ? 'Update today’s log' : 'Log today'}
          </Button>
          <Button type="button" variant="outline" onClick={() => startPeriodToday()} className="min-h-[54px] rounded-none border-cycle-line text-cycle-text">
            My period started
          </Button>
        </div>
      ) : (
        <Button type="button" variant="outline" onClick={() => startPeriodToday()} className="mt-6 min-h-[54px] w-full max-w-sm rounded-none border-cycle-line text-cycle-text">
          My period started
        </Button>
      )}

      {!inPeriod ? (
        <div className="cycle-rise w-full max-w-sm lg:max-w-none" style={{ animationDelay: '180ms' }}>
          <Tiles predictions={predictions} onOpenPhaseGuide={onOpenPhaseGuide} todayKey={todayKey} phase={today.phase} />
          <LookingAhead predictions={predictions} todayKey={todayKey} />
          {hasLoggedToday ? <LoggedSummaryCard log={storedLog} onEdit={() => setSheetOpen(true)} isReadOnly={isReadOnly} /> : null}
          <JournalInsightCard insight={insight} />
        </div>
      ) : null}

      <p className="mt-8 text-emote-caption text-cycle-faint">{PREDICTION_DISCLAIMER}</p>
    </div>
  );

  if (isDesktop) {
    return (
      <div className="grid grid-cols-[320px_1fr] gap-10 px-8 pb-10">
        {left}
        <div className="cycle-rise rounded-none border border-cycle-line bg-cycle-surface-2 p-6" style={{ animationDelay: '140ms' }}>
          {isReadOnly ? (
            <ReadOnlyNotice />
          ) : (
            <LogSheetContent
              log={draft}
              onChange={handleDraftChange}
              onSave={handleSave}
              saving={saving}
              saved={justSaved}
              hideFlow={inPeriod}
            />
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="px-1">
      {left}
      {isReadOnly ? null : (
        <BottomSheet open={sheetOpen} onOpenChange={setSheetOpen} className="cycle-root bg-cycle-bg">
          <LogSheetContent
            log={draft}
            onChange={handleDraftChange}
            onSave={handleSave}
            onCancel={() => setSheetOpen(false)}
            saving={saving}
            saved={justSaved}
            hideFlow={inPeriod}
          />
        </BottomSheet>
      )}
    </div>
  );
};

function contextLine(predictions, inPeriod) {
  if (inPeriod) return null;
  if (predictions.latePeriodPrompt) return "Your period hasn't started yet — it's running a bit later than usual.";
  if (predictions.isIrregular) return 'Your cycle varies, so this is a loose estimate.';
  const days = predictions.daysUntilNextPeriod;
  if (days <= 0) return 'Your period may start any day now.';
  if (days === 1) return 'Your period may start tomorrow.';
  return `Your period may start in about ${days} days.`;
}

const LABELS = {
  spotting: 'Spotting', light: 'Light flow', medium: 'Medium flow', heavy: 'Heavy flow',
  mild: 'Mild pain', moderate: 'Moderate pain', severe: 'Severe pain',
  calm: 'Calm', sensitive: 'Sensitive', irritable: 'Irritable', anxious: 'Anxious', low: 'Low', energetic: 'Energetic',
  cramps: 'Cramps', bloating: 'Bloating', tender_breasts: 'Tender breasts', headache: 'Headache', back_pain: 'Back pain', acne: 'Acne',
};

function summaryChips(log) {
  const chips = [];
  if (log.flow && log.flow !== 'none') chips.push(LABELS[log.flow] || log.flow);
  if (log.pain && log.pain !== 'none') chips.push(LABELS[log.pain] || log.pain);
  log.mood.forEach((m) => chips.push(LABELS[m] || m));
  log.symptoms.forEach((s) => chips.push(LABELS[s] || s));
  return chips;
}

const LoggedSummaryCard = ({ log, onEdit, isReadOnly }) => {
  const chips = summaryChips(log);
  const shown = chips.slice(0, 4);
  const rest = chips.length - shown.length;
  return (
    <div className="mt-6 rounded-none border border-cycle-line bg-cycle-surface-2 p-5">
      <div className="flex items-center justify-between">
        <p className="text-emote-muted font-medium text-cycle-text">Logged today</p>
        {isReadOnly ? null : (
          <button type="button" onClick={onEdit} className="min-h-11 px-2 text-emote-muted font-semibold uppercase tracking-wider text-cycle-accent">
            Edit
          </button>
        )}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {shown.map((c) => (
          <span key={c} className="rounded-none border border-cycle-line px-3 py-1 text-emote-caption font-medium uppercase tracking-wider text-cycle-text-2">
            {c}
          </span>
        ))}
        {rest > 0 ? <span className="rounded-none border border-cycle-line px-3 py-1 text-emote-caption font-medium uppercase tracking-wider text-cycle-faint">+{rest}</span> : null}
      </div>
    </div>
  );
};

export default TodayScreen;
