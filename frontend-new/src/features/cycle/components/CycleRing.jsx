import React from 'react';
import { getPhaseSpans, getPhaseMeta } from '../models/cycleCalculations';

const STROKE = 14;
const TONE_FILL_CLASS = {
  lighter: 'fill-cycle-tone-lighter',
  heavier: 'fill-cycle-tone-heavier',
  mixed: 'fill-cycle-tone-neutral',
};

function polar(cx, cy, radius, dayIndex0, totalDays) {
  const angle = (dayIndex0 / totalDays) * 2 * Math.PI - Math.PI / 2;
  return { x: cx + radius * Math.cos(angle), y: cy + radius * Math.sin(angle) };
}

function dayDotLabel(day) {
  const parts = [`Day ${day.dayIndex}`];
  if (day.isLoggedPeriod) parts.push(day.flow ? `${day.flow} flow` : 'period');
  else if (day.isEstimatedPeriod) parts.push('period expected');
  if (day.isToday) parts.push('today');
  return parts.join(', ');
}

/**
 * The cycle ring (PRD section 6.2): four phase arcs behind a day-dot per
 * day of the cycle — logged period days filled pink (opacity by flow),
 * the predicted period window at the end of the ring shown hollow/dashed,
 * today picked out with an accent ring, and a small inner dot carrying
 * that day's journal tone when one exists. `days` comes from
 * cycleCalculations.buildRingDays; omit it to fall back to the bare phase
 * arcs (used by the empty/loading states that have no day data yet).
 * `size` controls the rendered box; stroke and markers scale with it.
 */
const CycleRing = ({ cycleLength, periodLength, cycleDay, phase, size = 280, days, children }) => {
  const stroke = Math.max(8, Math.round((STROKE * size) / 280));
  const radius = size / 2 - stroke;
  const innerRadius = radius - stroke * 0.9;
  const cx = size / 2;
  const cy = size / 2;
  const circumference = 2 * Math.PI * radius;
  const spans = getPhaseSpans(cycleLength, periodLength);
  const dotRadius = Math.max(2, stroke * 0.22);
  const todayDotRadius = Math.max(3.5, stroke * 0.32);
  // cycleDay can run past cycleLength when a period is overdue — the ring
  // itself never stretches to show those extra days (see buildRingDays),
  // so say so here instead of implying a day that isn't drawn on it.
  const ariaLabel =
    cycleDay > cycleLength
      ? `Day ${cycleDay}, period ${cycleDay - cycleLength} days late, ${phase} phase`
      : `Day ${cycleDay} of about ${cycleLength}, ${phase} phase`;

  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={ariaLabel}>
        <g transform={`rotate(-90 ${cx} ${cy})`}>
          {spans.map((s) => {
            const startLen = (circumference * (s.startDay - 1)) / cycleLength;
            const arcLen = (circumference * (s.endDay - s.startDay + 1)) / cycleLength - Math.max(2, stroke * 0.12);
            const meta = getPhaseMeta(s.phase);
            return (
              <circle
                key={s.phase}
                cx={cx}
                cy={cy}
                r={radius}
                fill="none"
                stroke={meta.color}
                strokeWidth={stroke}
                strokeLinecap="round"
                opacity={s.phase === phase ? 1 : 0.35}
                strokeDasharray={`${Math.max(arcLen, 0)} ${circumference}`}
                strokeDashoffset={-startLen}
              />
            );
          })}
        </g>

        {(days || []).map((day) => {
          const pos = polar(cx, cy, radius, day.dayIndex - 1, cycleLength);
          const innerPos = day.tone ? polar(cx, cy, innerRadius, day.dayIndex - 1, cycleLength) : null;
          return (
            <g key={day.dayIndex}>
              {day.isLoggedPeriod ? (
                <circle cx={pos.x} cy={pos.y} r={dotRadius} className="fill-cycle-menstrual" opacity={day.flowOpacity}>
                  <title>{dayDotLabel(day)}</title>
                </circle>
              ) : day.isEstimatedPeriod ? (
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r={dotRadius}
                  fill="none"
                  className="stroke-cycle-menstrual"
                  strokeWidth={1.25}
                  strokeDasharray="1.5 1.5"
                >
                  <title>{dayDotLabel(day)}</title>
                </circle>
              ) : (
                <circle cx={pos.x} cy={pos.y} r={dotRadius * 0.7} className="fill-cycle-text" opacity={0.3}>
                  <title>{dayDotLabel(day)}</title>
                </circle>
              )}
              {day.isToday ? (
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r={todayDotRadius}
                  fill="none"
                  className="stroke-cycle-accent"
                  strokeWidth={1.75}
                />
              ) : null}
              {innerPos ? (
                <circle cx={innerPos.x} cy={innerPos.y} r={Math.max(1.5, dotRadius * 0.5)} className={TONE_FILL_CLASS[day.tone]} />
              ) : null}
            </g>
          );
        })}
      </svg>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
        {children}
      </div>
    </div>
  );
};

export default CycleRing;
