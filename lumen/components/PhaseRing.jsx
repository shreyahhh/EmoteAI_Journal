'use client';

import { getPhaseSpans, getPhaseMeta } from '../lib/cycle';

const SIZE = 220;
const STROKE = 14;
const RADIUS = (SIZE - STROKE) / 2;
const CENTER = SIZE / 2;

function pointOnCircle(dayFraction) {
  // Day 1 starts at the top (12 o'clock), going clockwise.
  const angle = dayFraction * 2 * Math.PI - Math.PI / 2;
  return {
    x: CENTER + RADIUS * Math.cos(angle),
    y: CENTER + RADIUS * Math.sin(angle),
  };
}

function describeArc(startDay, endDay, cycleLength) {
  const startFraction = (startDay - 1) / cycleLength;
  const endFraction = endDay / cycleLength;
  const start = pointOnCircle(startFraction);
  const end = pointOnCircle(endFraction);
  const largeArc = endFraction - startFraction > 0.5 ? 1 : 0;
  return `M ${start.x} ${start.y} A ${RADIUS} ${RADIUS} 0 ${largeArc} 1 ${end.x} ${end.y}`;
}

export default function PhaseRing({ cycleLength, periodLength, cycleDay, phase }) {
  const spans = getPhaseSpans(cycleLength, periodLength);
  const todayPoint = cycleDay ? pointOnCircle((Math.min(cycleDay, cycleLength) - 0.5) / cycleLength) : null;
  const phaseColor = getPhaseMeta(phase)?.color || '#8a8fa3';

  return (
    <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`} className="mx-auto">
      <circle cx={CENTER} cy={CENTER} r={RADIUS} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={STROKE} />
      {spans.map((span) => (
        <path
          key={span.phase}
          d={describeArc(span.startDay, span.endDay, cycleLength)}
          fill="none"
          stroke={getPhaseMeta(span.phase)?.color}
          strokeWidth={STROKE}
          strokeLinecap="round"
          opacity={span.phase === phase ? 1 : 0.45}
        />
      ))}
      {todayPoint && (
        <circle
          cx={todayPoint.x}
          cy={todayPoint.y}
          r={7}
          fill="#f4f2ff"
          stroke={phaseColor}
          strokeWidth={3}
        />
      )}
      <text
        x={CENTER}
        y={CENTER - 6}
        textAnchor="middle"
        className="fill-ink font-display"
        fontSize="30"
      >
        {cycleDay ?? '—'}
      </text>
      <text x={CENTER} y={CENTER + 16} textAnchor="middle" className="fill-ink-faint" fontSize="11">
        day of cycle
      </text>
    </svg>
  );
}
