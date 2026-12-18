'use client';

import { useState } from 'react';
import BottomSheet from './BottomSheet';

export default function CycleSettingsSheet({ settings, hasRealCycleData, onSave, onClose }) {
  const [cycleLength, setCycleLength] = useState(settings.avgCycleLength || 28);
  const [periodLength, setPeriodLength] = useState(settings.avgPeriodLength || 5);
  const [irregular, setIrregular] = useState(Boolean(settings.irregular));

  function handleSave() {
    onSave({
      avgCycleLength: Number(cycleLength) || 28,
      avgPeriodLength: Number(periodLength) || 5,
      irregular,
    });
  }

  return (
    <BottomSheet onClose={onClose}>
      <p className="pt-1 font-serif text-emote-section text-ink">Cycle settings</p>
      {hasRealCycleData && (
        <p className="mt-1 text-emote-caption text-ink-faint">
          You have enough logged cycles that Lumen averages these automatically — changing them here only matters before that.
        </p>
      )}

      <div className="mt-5 flex gap-6">
        <label className="flex-1">
          <span className="text-emote-caption font-semibold uppercase tracking-wider text-ink-faint">cycle length (days)</span>
          <input
            type="number"
            min={15}
            max={90}
            value={cycleLength}
            onChange={(e) => setCycleLength(e.target.value)}
            className="mt-1 w-full border-b border-line-strong bg-transparent py-2 text-emote-body text-ink focus:border-violet focus:outline-none"
          />
        </label>
        <label className="flex-1">
          <span className="text-emote-caption font-semibold uppercase tracking-wider text-ink-faint">period length (days)</span>
          <input
            type="number"
            min={1}
            max={20}
            value={periodLength}
            onChange={(e) => setPeriodLength(e.target.value)}
            className="mt-1 w-full border-b border-line-strong bg-transparent py-2 text-emote-body text-ink focus:border-violet focus:outline-none"
          />
        </label>
      </div>

      <button
        onClick={() => setIrregular((v) => !v)}
        className="mt-5 flex w-full items-center justify-between border border-line px-4 py-3 text-left"
      >
        <span className="text-emote-muted text-ink-soft">My cycles are irregular</span>
        <span className={`h-5 w-9 border ${irregular ? 'border-violet bg-violet' : 'border-line-strong bg-transparent'} relative transition`}>
          <span
            className={`absolute top-0.5 h-3.5 w-3.5 bg-ink transition-transform ${irregular ? 'translate-x-4' : 'translate-x-0.5'}`}
          />
        </span>
      </button>

      <div className="mt-5 flex gap-3 pb-1">
        <button onClick={handleSave} className="flex-1 border border-violet bg-violet py-2.5 text-emote-caption font-semibold uppercase tracking-wider text-violet-ink">
          save
        </button>
        <button onClick={onClose} className="border border-line-strong px-5 py-2.5 text-emote-caption font-semibold uppercase tracking-wider text-ink-faint hover:text-ink">
          close
        </button>
      </div>
    </BottomSheet>
  );
}
