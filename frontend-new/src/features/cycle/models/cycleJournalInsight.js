import { getCreatedAtDate, toLocalDateKey } from '../../../lib/models/entryDates';
import { moodValence } from '../../../lib/models/moodBuckets';
import { getCycleDayAndPhase, getPhaseMeta } from './cycleCalculations';

const MIN_CYCLES = 2;
const MIN_ENTRIES = 8;
const MIN_PHASE_ENTRIES = 3;
const LIGHTER_THRESHOLD = 1.5;
const HEAVIER_THRESHOLD = -1.5;

function toneFromValence(avg) {
  return avg > LIGHTER_THRESHOLD ? 'lighter' : avg < HEAVIER_THRESHOLD ? 'heavier' : 'mixed';
}

/**
 * One tone word ('lighter' | 'heavier' | 'mixed') per calendar date that has
 * at least one entry — feeds the ring's and calendar's small journal-tone
 * dots (section 6.2 / 20: warm for lighter, cool for heavier, grey/neutral
 * for mixed). Unlike buildPhaseJournalInsight this has no minimum-data gate:
 * it's a per-day marker, not a stated pattern claim.
 */
export function buildDailyToneMap(entries) {
  const byDate = new Map();
  (entries || []).forEach((entry) => {
    const date = getCreatedAtDate(entry);
    if (!date || Number.isNaN(date.getTime())) return;
    const key = toLocalDateKey(date);
    const list = byDate.get(key) || [];
    list.push(moodValence(entry));
    byDate.set(key, list);
  });
  const map = {};
  byDate.forEach((valences, key) => {
    const avg = valences.reduce((a, b) => a + b, 0) / valences.length;
    map[key] = toneFromValence(avg);
  });
  return map;
}

/**
 * "From your journal" insight for the current phase — never surfaces the
 * entry text itself (that stays inside the journal / day-detail views),
 * only an aggregate tone word plus how many entries it's based on. Hidden
 * entirely below the data threshold rather than inventing a pattern.
 */
export function buildPhaseJournalInsight(entries, stats, currentPhase) {
  if (!currentPhase || stats.sortedPeriods.length === 0) return null;
  if (stats.cyclesObserved < MIN_CYCLES) return null;

  const byPhase = new Map();
  let placed = 0;
  (entries || []).forEach((entry) => {
    const date = getCreatedAtDate(entry);
    if (!date || Number.isNaN(date.getTime())) return;
    const dateKey = toLocalDateKey(date);
    const position = getCycleDayAndPhase(dateKey, stats, dateKey);
    if (!position) return;
    placed += 1;
    const list = byPhase.get(position.phase) || [];
    list.push(moodValence(entry));
    byPhase.set(position.phase, list);
  });

  if (placed < MIN_ENTRIES) return null;

  const valences = byPhase.get(currentPhase) || [];
  if (valences.length < MIN_PHASE_ENTRIES) return null;

  const avg = valences.reduce((a, b) => a + b, 0) / valences.length;
  const tone = toneFromValence(avg);
  const label = getPhaseMeta(currentPhase)?.label || 'this phase';

  return {
    text: `Your entries during ${label.toLowerCase()} tend to run ${tone} in tone — based on ${valences.length} entries.`,
    count: valences.length,
  };
}
