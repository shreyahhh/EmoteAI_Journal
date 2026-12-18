'use client';

import { getPhaseMeta } from '../lib/cycle';

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export default function CalendarGrid({ weeks, onSelectDay }) {
  return (
    <div className="w-full max-w-sm">
      <div className="grid grid-cols-7 gap-1 pb-2 text-center text-emote-caption text-ink-faint">
        {WEEKDAYS.map((w, i) => (
          <span key={i}>{w}</span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {weeks.flat().map((day) => {
          const phaseMeta = day.phase ? getPhaseMeta(day.phase) : null;
          const hasLog = day.log && (day.log.flow || (day.log.symptoms || []).length > 0);
          return (
            <button
              key={day.dateKey}
              onClick={() => onSelectDay(day)}
              className={`relative aspect-square rounded-full text-emote-muted transition ${
                day.inMonth ? 'text-ink-soft' : 'text-ink-faint/40'
              } ${day.isToday ? 'ring-2 ring-violet' : ''}`}
              style={{
                backgroundColor: day.isLoggedPeriod
                  ? `${phaseMeta?.color || '#D9909A'}3d`
                  : day.isEstimatedPeriod
                  ? 'rgba(217,144,154,0.12)'
                  : phaseMeta
                  ? `${phaseMeta.color}1f`
                  : 'transparent',
                border: day.isEstimatedPeriod ? '1px dashed rgba(217,144,154,0.5)' : '1px solid transparent',
              }}
            >
              {day.dayNumber}
              {hasLog && (
                <span
                  className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full"
                  style={{ backgroundColor: phaseMeta?.color || '#f4f2ff' }}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
