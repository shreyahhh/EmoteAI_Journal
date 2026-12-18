import { getCycleDayAndPhase, getPhaseMeta, toLocalDateKey } from './cycle';

const MIN_CYCLES = 2;
const MIN_ENTRIES = 8;
const MIN_PHASE_ENTRIES = 3;
const LIGHTER_THRESHOLD = 0.25;
const HEAVIER_THRESHOLD = -0.25;

function toneFromValence(avg) {
  return avg > LIGHTER_THRESHOLD ? 'lighter' : avg < HEAVIER_THRESHOLD ? 'heavier' : 'mixed';
}

/**
 * "From your journal" insight for the current phase — never surfaces entry
 * text, only an aggregate tone word plus how many entries it's based on.
 * Hidden entirely below the data threshold rather than inventing a pattern.
 */
export function buildPhaseJournalInsight(entries, stats, currentPhase) {
  if (!currentPhase || stats.sortedPeriods.length === 0) return null;
  if (stats.cyclesObserved < MIN_CYCLES) return null;

  const byPhase = new Map();
  let placed = 0;
  (entries || []).forEach((entry) => {
    const date = entry?.createdAt ? new Date(entry.createdAt) : null;
    if (!date || Number.isNaN(date.getTime())) return;
    const dateKey = toLocalDateKey(date);
    const position = getCycleDayAndPhase(dateKey, stats, dateKey);
    if (!position) return;
    placed += 1;
    const list = byPhase.get(position.phase) || [];
    list.push(typeof entry.valence === 'number' ? entry.valence : 0);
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
