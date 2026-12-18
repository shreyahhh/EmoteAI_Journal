'use client';

import { PHASES } from '../../lib/cycle';

export default function PhaseValenceChart({ phaseBreakdown }) {
  if (!phaseBreakdown) {
    return <p className="text-emote-muted text-ink-faint">Log a few cycles to see mood-by-phase here.</p>;
  }

  return (
    <div className="space-y-3">
      {PHASES.map((p) => {
        const data = phaseBreakdown[p.id];
        const widthPct = Math.min(50, Math.abs(data?.avgValence || 0) * 50);
        const positive = (data?.avgValence || 0) >= 0;
        return (
          <div key={p.id} className="flex items-center gap-3">
            <span className="w-20 shrink-0 text-emote-caption font-semibold uppercase tracking-wider" style={{ color: p.color }}>
              {p.label}
            </span>
            <div className="relative h-2.5 flex-1 overflow-hidden border border-line bg-surface">
              <div className="absolute inset-y-0 left-1/2 w-px bg-line-strong" />
              <div
                className="absolute inset-y-0"
                style={{
                  backgroundColor: p.color,
                  width: `${widthPct}%`,
                  left: positive ? '50%' : `${50 - widthPct}%`,
                }}
              />
            </div>
            <span className="w-14 shrink-0 text-right text-emote-caption text-ink-faint">
              {data?.count ? `${data.count}x` : '—'}
            </span>
          </div>
        );
      })}
    </div>
  );
}
