import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Circle, Calendar as CalendarIcon, BarChart3, Share2 } from 'lucide-react';
import { useIsNarrow } from '../../../lib/hooks/useIsNarrow';
import { cn } from '../../../lib/utils';
import { useCycleData } from '../hooks/useCycleData';
import { useCycleShares } from '../hooks/useCycleShares';
import SetupFlow from '../screens/setup/SetupFlow';
import TodayScreen from '../screens/today/TodayScreen';
import CalendarScreen from '../screens/calendar/CalendarScreen';
import PatternsScreen from '../screens/patterns/PatternsScreen';
import PhaseGuideSheet from '../screens/phaseGuide/PhaseGuideSheet';
import CycleShareModal from '../screens/share/CycleShareModal';

const DESKTOP_BREAKPOINT = 1024;

const NAV_ITEMS = [
  { id: 'today', label: 'Today', Icon: Circle },
  { id: 'calendar', label: 'Calendar', Icon: CalendarIcon },
  { id: 'patterns', label: 'Patterns', Icon: BarChart3 },
];

function TabBarIcon({ Icon, active }) {
  return <Icon className={cn('h-5 w-5', active ? 'text-cycle-accent' : 'text-cycle-faint')} strokeWidth={active ? 2.25 : 1.75} />;
}

/**
 * Rendered via a portal straight onto document.body: AppShell wraps tab
 * content in a `motion.main` that applies a transform, and a `transform`
 * on any ancestor creates a new containing block for `position: fixed`
 * descendants — without the portal this bar would be "fixed" relative to
 * that animated div instead of the viewport, and could overlap/be
 * overlapped by later content instead of pinning to the screen's bottom.
 */
const MobileTabBar = ({ view, onSelect }) =>
  createPortal(
    <nav
      className="cycle-root fixed inset-x-0 bottom-0 z-40 flex border-t border-cycle-line bg-cycle-tabbar px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-1.5 lg:hidden"
      aria-label="Cycle sections"
    >
      {NAV_ITEMS.map((item) => {
        const active = item.id === view;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.id)}
            className="relative flex min-h-11 flex-1 flex-col items-center gap-0.5 rounded-none py-1.5"
            aria-current={active ? 'page' : undefined}
          >
            {active ? <span className="absolute inset-x-6 -top-1.5 h-0.5 bg-cycle-accent" aria-hidden /> : null}
            <TabBarIcon Icon={item.Icon} active={active} />
            <span className={cn('text-emote-muted font-semibold uppercase tracking-wider', active ? 'text-cycle-accent' : 'text-cycle-faint')}>{item.label}</span>
          </button>
        );
      })}
    </nav>,
    document.body,
  );

const DesktopRail = ({ view, onSelect }) => (
  <nav className="flex w-40 shrink-0 flex-col gap-1.5 pr-2 pt-1" aria-label="Cycle sections">
    {NAV_ITEMS.map((item) => {
      const active = item.id === view;
      return (
        <button
          key={item.id}
          type="button"
          onClick={() => onSelect(item.id)}
          className={cn(
            'flex items-center gap-2.5 rounded-none border-l-2 px-3 py-3 text-left transition',
            active ? 'border-cycle-accent bg-cycle-surface-2 text-cycle-text' : 'border-transparent text-cycle-faint hover:bg-cycle-surface-2/50 hover:text-cycle-text-2',
          )}
          aria-current={active ? 'page' : undefined}
        >
          <TabBarIcon Icon={item.Icon} active={active} />
          <span className="text-emote-muted font-semibold uppercase tracking-wider">{item.label}</span>
        </button>
      );
    })}
  </nav>
);

const counterpartLabel = (share) => share.counterpartDisplayName || share.counterpartEmail || 'Someone';

/** "My cycle" vs. anyone who's accepted a share with me — only rendered once there's at least one, so most users never see it. */
const ViewingSwitcher = ({ acceptedSharesWithMe, viewedOwnerId, onChange }) => (
  <div className="mt-3 flex flex-wrap items-center gap-1.5">
    <span className="mr-0.5 text-emote-caption font-semibold uppercase tracking-wider text-cycle-faint">Viewing</span>
    <button
      type="button"
      onClick={() => onChange(null)}
      className={cn(
        'min-h-9 rounded-none border px-3 py-1.5 text-emote-caption font-semibold uppercase tracking-wider transition',
        !viewedOwnerId ? 'border-cycle-accent bg-cycle-accent text-cycle-accent-ink' : 'border-cycle-line text-cycle-text-2 hover:border-cycle-text-2/40',
      )}
    >
      My cycle
    </button>
    {acceptedSharesWithMe.map((s) => (
      <button
        key={s.id}
        type="button"
        onClick={() => onChange(s.ownerId)}
        className={cn(
          'min-h-9 rounded-none border px-3 py-1.5 text-emote-caption font-semibold uppercase tracking-wider transition',
          viewedOwnerId === s.ownerId ? 'border-cycle-accent bg-cycle-accent text-cycle-accent-ink' : 'border-cycle-line text-cycle-text-2 hover:border-cycle-text-2/40',
        )}
      >
        {counterpartLabel(s)}
      </button>
    ))}
  </div>
);

/**
 * Cycle v2 — a self-contained mini-app living inside Emote's 'cycle' tab.
 * Owns its own header, its own Today/Calendar/Patterns navigation (bottom
 * tabs on mobile, a left rail at >=1024px), and its own data (useCycleData).
 * Settings live in Emote's main Settings modal, not here (see CLAUDE memory
 * / plan discussion — deliberately not a gear icon in this header).
 *
 * Sharing: a user can invite anyone on Emote (by email, any gender/profile)
 * to view their cycle read-only (useCycleShares). `viewedOwnerId` picks
 * whose cycle useCycleData loads; when it's not the signed-in user's own
 * id, useCycleData.isReadOnly is true and every screen below hides its
 * logging controls. Journal entries are never part of what's shared —
 * `entries` is swapped for an empty array while viewing someone else's
 * cycle so no entries-derived insight (journal tone dots, "from your
 * journal", the mood forecast) can render the viewer's own journal as if
 * it belonged to the person being viewed.
 */
const CycleApp = ({ user, entries }) => {
  const [view, setView] = useState('today');
  const [phaseGuideOpen, setPhaseGuideOpen] = useState(false);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [viewedOwnerId, setViewedOwnerId] = useState(null);
  const isDesktop = !useIsNarrow(DESKTOP_BREAKPOINT);
  const shares = useCycleShares(user);
  const data = useCycleData(user, viewedOwnerId);

  const dateLabel = useMemo(
    () => new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' }),
    [],
  );

  const viewingShare = viewedOwnerId ? shares.acceptedSharesWithMe.find((s) => s.ownerId === viewedOwnerId) : null;
  // A share can be revoked out from under an open view — fall back to "my cycle" rather than loading a cycle that's no longer shared.
  useEffect(() => {
    if (viewedOwnerId && !shares.isLoading && !viewingShare) setViewedOwnerId(null);
  }, [viewedOwnerId, shares.isLoading, viewingShare]);

  const needsSetup = !data.isReadOnly && !data.isLoading && !data.settings.userId && data.periods.length === 0;
  const sharedCycleIsEmpty = data.isReadOnly && !data.isLoading && data.periods.length === 0;

  // Someone who only ever opened Cycle to view a share (never tracked their
  // own) shouldn't land on "let's set up your cycle" — default straight
  // into the first cycle shared with them instead. Only ever does this
  // once: if they later pick "My cycle" on purpose (e.g. to start their
  // own setup), it must not keep bouncing them back to the shared view.
  const didAutoSelectShare = useRef(false);
  useEffect(() => {
    if (didAutoSelectShare.current) return;
    if (!viewedOwnerId && needsSetup && !shares.isLoading && shares.acceptedSharesWithMe.length > 0) {
      didAutoSelectShare.current = true;
      setViewedOwnerId(shares.acceptedSharesWithMe[0].ownerId);
    }
  }, [viewedOwnerId, needsSetup, shares.isLoading, shares.acceptedSharesWithMe]);

  // Never pass the signed-in user's own journal entries through while
  // viewing someone else's cycle — sharing a cycle never shares a journal.
  const screenProps = { user, entries: data.isReadOnly ? [] : entries, data };

  return (
    <div className="cycle-root -mx-4 -mt-16 min-h-[calc(100dvh-3.5rem)] px-4 text-cycle-text sm:-mx-6 sm:px-6 lg:-mx-10 lg:mx-0 lg:-mt-8 lg:min-h-0 lg:px-0">
      {data.isLoading ? (
        <CycleLoadingSkeleton />
      ) : needsSetup ? (
        <SetupFlow data={data} onDone={() => setView('today')} />
      ) : (
        <>
          <header className="cycle-rise flex items-start justify-between gap-3 pb-6 pt-5 lg:px-8 lg:pb-8 lg:pt-8">
            <div>
              <p className="text-emote-caption text-cycle-faint">{dateLabel}</p>
              <h1 className="mt-0.5 font-display text-emote-display leading-none text-cycle-text">Cycle</h1>
              {shares.acceptedSharesWithMe.length > 0 ? (
                <ViewingSwitcher acceptedSharesWithMe={shares.acceptedSharesWithMe} viewedOwnerId={viewedOwnerId} onChange={setViewedOwnerId} />
              ) : null}
            </div>
            <button
              type="button"
              onClick={() => setShareModalOpen(true)}
              className="flex min-h-11 shrink-0 items-center gap-1.5 rounded-none border border-cycle-line px-3 py-2 text-emote-caption font-semibold uppercase tracking-wider text-cycle-text-2 hover:border-cycle-text-2/40"
            >
              <Share2 className="h-3.5 w-3.5" />
              Share
            </button>
          </header>

          {viewingShare ? (
            <p className="mb-5 border border-cycle-line bg-cycle-surface-2 px-4 py-2.5 text-emote-muted text-cycle-text-2 lg:mx-8">
              Viewing {counterpartLabel(viewingShare)}&rsquo;s cycle, read-only — you can&rsquo;t log anything or change their settings here.
            </p>
          ) : null}

          <div className="lg:flex lg:gap-8 lg:px-8 lg:pb-10">
            {isDesktop ? <DesktopRail view={view} onSelect={setView} /> : null}
            <div className="min-w-0 flex-1 pb-24 lg:pb-0">
              {sharedCycleIsEmpty ? (
                <p className="px-1 py-10 text-center text-emote-muted text-cycle-faint">
                  {counterpartLabel(viewingShare)} hasn&rsquo;t started tracking a cycle yet.
                </p>
              ) : (
                <>
                  {view === 'today' && <TodayScreen {...screenProps} isDesktop={isDesktop} onOpenPhaseGuide={() => setPhaseGuideOpen(true)} />}
                  {view === 'calendar' && <CalendarScreen {...screenProps} isDesktop={isDesktop} />}
                  {view === 'patterns' && <PatternsScreen {...screenProps} isDesktop={isDesktop} />}
                </>
              )}
            </div>
          </div>

          {!isDesktop ? <MobileTabBar view={view} onSelect={setView} /> : null}

          <PhaseGuideSheet
            open={phaseGuideOpen}
            onOpenChange={setPhaseGuideOpen}
            currentPhase={data.state.today?.phase}
            cycleDay={data.state.today?.cycleDay}
            cycleLength={data.state.predictions?.avgCycleLength}
            periodLength={data.state.predictions?.avgPeriodLength}
            entries={screenProps.entries}
            stats={data.state.stats}
            isDesktop={isDesktop}
          />
        </>
      )}

      <CycleShareModal
        open={shareModalOpen}
        onOpenChange={setShareModalOpen}
        shares={shares}
        onView={(s) => {
          setViewedOwnerId(s.ownerId);
          setShareModalOpen(false);
          setView('today');
        }}
      />
    </div>
  );
};

const CycleLoadingSkeleton = () => (
  <div className="cycle-root -mx-4 -mt-16 min-h-[calc(100dvh-3.5rem)] animate-pulse px-4 pt-5 sm:-mx-6 sm:px-6 lg:-mx-10 lg:mx-0 lg:-mt-8 lg:min-h-0 lg:px-8 lg:pt-7">
    <div className="h-4 w-32 rounded-none bg-cycle-surface-2" />
    <div className="mt-2 h-8 w-24 rounded-none bg-cycle-surface-2" />
    {/* Stands in for the circular CycleRing below — kept round to match what it previews. */}
    <div className="mx-auto mt-10 h-64 w-64 rounded-full bg-cycle-surface-2" />
    <div className="mt-8 h-12 rounded-none bg-cycle-surface-2" />
    <div className="mt-3 h-12 rounded-none bg-cycle-surface-2" />
  </div>
);

export default CycleApp;
