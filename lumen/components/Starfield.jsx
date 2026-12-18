'use client';

import { useMemo } from 'react';

// Deterministic pseudo-random so the scatter doesn't reshuffle on every render.
function mulberry32(seed) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Real star colors by spectral class, weighted the way they actually show up
// in a naked-eye sky: mostly blue-white/white, with gold, orange and red
// giants as rarer accents. Ported from Emote's own Starfield
// (frontend-new/src/components/shared/Starfield.jsx).
const STAR_COLOR_STOPS = [
  { color: '#9bb0ff', weight: 0.1 },
  { color: '#cad7ff', weight: 0.22 },
  { color: '#f8f7ff', weight: 0.32 },
  { color: '#fff4ea', weight: 0.2 },
  { color: '#ffd2a1', weight: 0.11 },
  { color: '#ffaa78', weight: 0.05 },
];

function pickStarColor(rand) {
  const r = rand();
  let acc = 0;
  for (const stop of STAR_COLOR_STOPS) {
    acc += stop.weight;
    if (r <= acc) return stop.color;
  }
  return STAR_COLOR_STOPS[STAR_COLOR_STOPS.length - 1].color;
}

/** Scattered, twinkling star dots for page backdrops — colored by real
 * stellar spectral class rather than theme accent tones. Pure CSS opacity
 * animation, randomized duration/delay per dot so they don't pulse in sync. */
export default function Starfield({ count = 90, seed = 1, className = '' }) {
  const dots = useMemo(() => {
    const rand = mulberry32(seed);
    return Array.from({ length: count }, () => ({
      x: rand() * 100,
      y: rand() * 100,
      size: rand() < 0.2 ? 2.5 : rand() < 0.6 ? 1.75 : 1.2,
      color: pickStarColor(rand),
      baseOpacity: 0.3 + rand() * 0.45,
      duration: 3 + rand() * 5,
      delay: rand() * 6,
    }));
  }, [count, seed]);

  return (
    <div className={`pointer-events-none fixed inset-0 overflow-hidden ${className}`} aria-hidden>
      {dots.map((d, i) => (
        <span
          key={i}
          className="absolute rounded-full motion-safe:animate-twinkle"
          style={{
            left: `${d.x}%`,
            top: `${d.y}%`,
            width: d.size,
            height: d.size,
            backgroundColor: d.color,
            opacity: d.baseOpacity,
            '--twinkle-base': d.baseOpacity,
            animationDuration: `${d.duration}s`,
            animationDelay: `${d.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
