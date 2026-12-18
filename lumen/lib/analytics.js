import { computeCycleStats, getCycleDayAndPhase, toLocalDateKey, PHASES } from './cycle';

export function computeMoodCounts(entries) {
  const counts = {};
  entries.forEach((e) => {
    counts[e.mood] = (counts[e.mood] || 0) + 1;
  });
  return counts;
}

export function computeAvgValence(entries) {
  if (entries.length === 0) return 0;
  const sum = entries.reduce((acc, e) => acc + (typeof e.valence === 'number' ? e.valence : 0), 0);
  return sum / entries.length;
}

/** Average valence + entry count per cycle phase, across every entry that falls inside a logged cycle. */
export function computePhaseBreakdown(entries, periods, settings) {
  const stats = computeCycleStats(periods, settings);
  if (stats.sortedPeriods.length === 0) return null;

  const byPhase = Object.fromEntries(PHASES.map((p) => [p.id, { count: 0, total: 0 }]));
  entries.forEach((entry) => {
    const date = entry.createdAt ? new Date(entry.createdAt) : null;
    if (!date || Number.isNaN(date.getTime())) return;
    const dateKey = toLocalDateKey(date);
    const position = getCycleDayAndPhase(dateKey, stats, dateKey);
    if (!position) return;
    byPhase[position.phase].count += 1;
    byPhase[position.phase].total += typeof entry.valence === 'number' ? entry.valence : 0;
  });

  const result = {};
  Object.entries(byPhase).forEach(([phase, v]) => {
    result[phase] = { count: v.count, avgValence: v.count ? v.total / v.count : 0 };
  });
  return result;
}

/** Entry counts for the last `weeks` 7-day buckets, oldest first, for a simple frequency chart. */
export function computeWeeklyFrequency(entries, weeks = 8) {
  const today = new Date();
  const buckets = [];
  for (let i = weeks - 1; i >= 0; i -= 1) {
    const end = new Date(today);
    end.setDate(end.getDate() - i * 7);
    const start = new Date(end);
    start.setDate(start.getDate() - 6);
    buckets.push({ startKey: toLocalDateKey(start), endKey: toLocalDateKey(end), label: `${start.getMonth() + 1}/${start.getDate()}`, count: 0 });
  }
  entries.forEach((entry) => {
    const date = entry.createdAt ? new Date(entry.createdAt) : null;
    if (!date || Number.isNaN(date.getTime())) return;
    const dateKey = toLocalDateKey(date);
    const bucket = buckets.find((b) => dateKey >= b.startKey && dateKey <= b.endKey);
    if (bucket) bucket.count += 1;
  });
  return buckets.map(({ label, count }) => ({ label, count }));
}
