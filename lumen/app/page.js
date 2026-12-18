import Link from 'next/link';
import { Sparkles, BookOpen, Calendar, BarChart3 } from 'lucide-react';
import Starfield from '../components/Starfield';

const FEATURES = [
  { Icon: Sparkles, label: 'journal', copy: 'Write one line. Watch it become a star, colored by how you felt.' },
  { Icon: Calendar, label: 'cycle', copy: 'A calendar for period, flow and symptoms — with real phase predictions.' },
  { Icon: BarChart3, label: 'insights', copy: 'Lumen reads back across your entries for patterns you might miss.' },
];

export default function LandingPage() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center px-6 py-20 text-center">
      <Starfield />

      <p className="relative z-10 text-emote-caption font-semibold uppercase tracking-[0.25em] text-ink-faint">
        an ai journal that watches your cycle too
      </p>

      <h1 className="relative z-10 mt-4 font-display text-[3rem] leading-[1.05] text-ink sm:text-[4rem]">
        Turn how you feel
        <br />
        into light.
      </h1>

      <p className="relative z-10 mt-5 max-w-md font-serif text-emote-section text-ink-soft">
        Write a line about today. Lumen reads it, turns it into a glowing star in your own
        night sky, and quietly tracks how your mood moves with your cycle.
      </p>

      <Link
        href="/today"
        className="btn-glow relative z-10 mt-9 inline-flex h-14 items-center gap-2 rounded-full bg-violet px-8 text-emote-body font-medium text-ink transition hover:brightness-110"
      >
        <Sparkles className="h-4 w-4" /> Open Lumen
      </Link>

      <div className="relative z-10 mt-16 grid w-full max-w-2xl gap-4 sm:grid-cols-3">
        {FEATURES.map(({ Icon, label, copy }) => (
          <div key={label} className="border border-line bg-surface p-5 text-left">
            <Icon className="h-5 w-5 text-violet" />
            <p className="mt-3 text-emote-caption font-semibold uppercase tracking-wider text-ink-soft">{label}</p>
            <p className="mt-1.5 text-emote-muted text-ink-faint">{copy}</p>
          </div>
        ))}
      </div>

      <p className="relative z-10 mt-12 flex items-center gap-1.5 text-emote-caption text-ink-faint">
        <BookOpen className="h-3 w-3" /> no account needed — everything stays on this device
      </p>
    </main>
  );
}
