'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { PHASES } from '../lib/cycle';
import { PHASE_GUIDE } from '../lib/phaseGuide';

const Block = ({ label, text }) => (
  <div>
    <p className="text-emote-caption font-semibold uppercase tracking-wider text-ink-faint">{label}</p>
    <p className="mt-1 text-emote-muted text-ink-soft">{text}</p>
  </div>
);

export default function PhaseGuide({ currentPhase }) {
  const [openId, setOpenId] = useState(currentPhase);

  return (
    <div className="w-full max-w-sm">
      <p className="mb-2 text-emote-caption font-semibold uppercase tracking-wider text-ink-faint">what to expect</p>
      <div className="divide-y divide-line border border-line bg-surface">
        {PHASES.map((phase) => {
          const copy = PHASE_GUIDE[phase.id];
          const open = openId === phase.id;
          return (
            <div key={phase.id}>
              <button
                onClick={() => setOpenId(open ? null : phase.id)}
                className="flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left"
              >
                <span className="flex items-center gap-2 text-emote-muted font-medium" style={{ color: phase.color }}>
                  <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: phase.color }} aria-hidden />
                  {phase.label}
                </span>
                <ChevronDown className={`h-4 w-4 shrink-0 text-ink-faint transition ${open ? 'rotate-180' : ''}`} />
              </button>
              {open && (
                <div className="space-y-3 px-5 pb-4">
                  <p className="text-emote-caption italic text-ink-faint">{copy.hormoneNote}</p>
                  <Block label="Body" text={copy.body} />
                  <Block label="Mind" text={copy.mind} />
                  <Block label="What helps" text={copy.helps} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
