import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, User } from 'lucide-react';
import { Button } from '../components/ui/button';
import { cn } from '../lib/utils';

const NAV_BUTTON = 'relative flex h-14 items-center gap-1.5 px-3 text-emote-nav font-medium transition-colors';

/** "More" — the secondary tabs (Cycle, Goals, Galaxy, Resources) in a small popover so the bar never overflows. */
function MoreMenu({ tabs, activeTab, onSelect }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const hasActive = tabs.some((t) => t.id === activeTab);

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  if (!tabs.length) return null;

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        className={cn(
          NAV_BUTTON,
          hasActive ? 'text-emote-ink' : 'text-emote-ink-faint hover:text-emote-ink',
          hasActive && 'after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:bg-emote-accent-bright',
        )}
      >
        More
        <ChevronDown className={cn('h-3.5 w-3.5 transition-transform', open && 'rotate-180')} />
      </button>
      {open ? (
        <div role="menu" className="absolute left-0 top-full z-40 mt-1 w-60 border border-border bg-card p-1.5 shadow-emote">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="menuitem"
              onClick={() => {
                onSelect(tab.id);
                setOpen(false);
              }}
              className={cn(
                'flex w-full items-baseline justify-between gap-3 px-3 py-2.5 text-left text-emote-muted transition-colors hover:bg-accent',
                tab.id === activeTab ? 'text-emote-ink' : 'text-emote-ink-soft',
              )}
            >
              <span className="font-medium">{tab.label}</span>
              {tab.caption ? <span className="text-emote-caption text-emote-ink-faint">{tab.caption}</span> : null}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

/** Top bar. On large screens the main sections sit right in it as tabs (the layout in the page concepts); below `lg` they fold back into the hamburger drawer. */
export default function TopBar({ onOpenMenu, onOpenSettings, primaryTabs = [], secondaryTabs = [], activeTab, onSelectTab }) {
  return (
    <header className="fixed left-0 right-0 top-0 z-30 flex h-14 items-center justify-between gap-4 border-b border-border bg-background/85 px-4 backdrop-blur-md lg:px-8">
      <div className="flex min-w-0 items-center gap-2.5 lg:gap-8">
        <Button type="button" variant="icon" size="icon" onClick={onOpenMenu} aria-label="Open menu" className="lg:hidden">
          <Menu className="h-5 w-5" />
        </Button>
        <span className="font-display text-emote-section leading-none text-emote-ink">Emote</span>

        <nav className="hidden items-center lg:flex" aria-label="Sections">
          {primaryTabs.map((tab) => {
            const active = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  NAV_BUTTON,
                  active ? 'text-emote-ink' : 'text-emote-ink-faint hover:text-emote-ink',
                  active && 'after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:bg-emote-accent-bright',
                )}
              >
                {tab.label}
              </button>
            );
          })}
          <MoreMenu tabs={secondaryTabs} activeTab={activeTab} onSelect={onSelectTab} />
        </nav>
      </div>

      <Button type="button" variant="icon" size="icon" onClick={onOpenSettings} aria-label="Account">
        <User className="h-4 w-4" />
      </Button>
    </header>
  );
}
