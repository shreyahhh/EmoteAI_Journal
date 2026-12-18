'use client';

// Everything Lumen saves lives in the browser's own localStorage — no
// server-side file, no account. Simple for a solo demo, but it means the
// data never leaves this one browser: switching devices or clearing site
// data loses it. The two /api/analyze-* routes are the only server calls,
// and they're stateless (text/context in, AI result out, nothing stored).
const KEY = 'lumen:data';

function emptyData() {
  return { entries: [], periods: [], settings: {}, symptomLogs: {}, insights: null };
}

export function loadData() {
  if (typeof window === 'undefined') return emptyData();
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return emptyData();
    const parsed = JSON.parse(raw);
    return {
      entries: parsed.entries ?? [],
      periods: parsed.periods ?? [],
      settings: parsed.settings ?? {},
      symptomLogs: parsed.symptomLogs ?? {},
      insights: parsed.insights ?? null,
    };
  } catch {
    return emptyData();
  }
}

function saveData(data) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(KEY, JSON.stringify(data));
}

function mutate(fn) {
  const data = loadData();
  const result = fn(data);
  saveData(data);
  return result;
}

function newId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function addEntry(entryWithoutId) {
  const entry = { id: newId(), createdAt: new Date().toISOString(), ...entryWithoutId };
  return mutate((data) => {
    data.entries.push(entry);
    return entry;
  });
}

export function addPeriod(startDate) {
  const period = { id: newId(), startDate, endDate: null };
  return mutate((data) => {
    data.periods.push(period);
    return period;
  });
}

export function updatePeriod(periodId, patch) {
  return mutate((data) => {
    const period = data.periods.find((p) => p.id === periodId);
    if (!period) return null;
    Object.assign(period, patch);
    return period;
  });
}

export function removePeriodCovering(dateKey) {
  return mutate((data) => {
    data.periods = data.periods.filter((p) => !(p.startDate <= dateKey && (p.endDate || p.startDate) >= dateKey));
    return data.periods;
  });
}

export function setSymptomLog(dateKey, log) {
  return mutate((data) => {
    if (!log || (!log.flow && (!log.symptoms || log.symptoms.length === 0) && !log.note)) {
      delete data.symptomLogs[dateKey];
      return null;
    }
    data.symptomLogs[dateKey] = { ...log, dateKey };
    return data.symptomLogs[dateKey];
  });
}

export function removeEntry(entryId) {
  return mutate((data) => {
    data.entries = data.entries.filter((e) => e.id !== entryId);
    return data.entries;
  });
}

export function updateSettings(patch) {
  return mutate((data) => {
    data.settings = { ...data.settings, ...patch };
    return data.settings;
  });
}

export function setInsights(insights) {
  return mutate((data) => {
    data.insights = insights;
    return insights;
  });
}
