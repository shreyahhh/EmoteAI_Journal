'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sparkles, BookOpen, Calendar, BarChart3 } from 'lucide-react';

const TABS = [
  { href: '/today', label: 'Today', Icon: Sparkles },
  { href: '/journal', label: 'Journal', Icon: BookOpen },
  { href: '/cycle', label: 'Cycle', Icon: Calendar },
  { href: '/insights', label: 'Insights', Icon: BarChart3 },
];

function useActive(pathname) {
  return (href) => pathname.startsWith(href);
}

/** Bottom tab bar on narrow viewports — mirrors Emote's own MobileTabBar. */
function MobileTabBar({ isActive }) {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-30 flex border-t border-line bg-band px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-1.5 lg:hidden"
      aria-label="Lumen sections"
    >
      {TABS.map(({ href, label, Icon }) => {
        const active = isActive(href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? 'page' : undefined}
            className="flex min-h-11 flex-1 flex-col items-center gap-0.5 rounded-none py-1.5"
          >
            <Icon className="h-5 w-5" strokeWidth={active ? 2.25 : 1.75} color={active ? '#5d0ec0' : '#8a8798'} />
            <span className={`text-emote-caption font-semibold uppercase tracking-wider ${active ? 'text-violet' : 'text-ink-faint'}`}>
              {label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}

/** Left rail on wide viewports — mirrors Emote's own DesktopRail. */
function DesktopRail({ isActive }) {
  return (
    <nav
      className="fixed inset-y-0 left-0 z-30 hidden w-56 flex-col border-r border-line bg-band px-3 py-8 lg:flex"
      aria-label="Lumen sections"
    >
      <Link href="/" className="font-display px-2 text-emote-card-title text-ink">
        Lumen
      </Link>
      <div className="mt-8 flex flex-col gap-1">
        {TABS.map(({ href, label, Icon }) => {
          const active = isActive(href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? 'page' : undefined}
              className={`flex items-center gap-2.5 rounded-none px-3 py-3 text-left transition ${
                active ? 'bg-surface text-ink' : 'text-ink-faint hover:text-ink-soft'
              }`}
            >
              <Icon className="h-5 w-5" strokeWidth={active ? 2.25 : 1.75} color={active ? '#5d0ec0' : '#8a8798'} />
              <span className="text-emote-muted font-semibold uppercase tracking-wider">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export default function NavBar() {
  const pathname = usePathname();
  const isActive = useActive(pathname);

  return (
    <>
      <MobileTabBar isActive={isActive} />
      <DesktopRail isActive={isActive} />
    </>
  );
}
