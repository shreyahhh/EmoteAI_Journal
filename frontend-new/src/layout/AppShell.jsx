import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import TopBar from './TopBar';
import NavDrawer from './NavDrawer';

export default function AppShell({
  primaryTabs,
  secondaryTabs,
  activeTab,
  onSelectTab,
  onOpenSettings,
  onLogout,
  mobileNavOpen,
  onMobileNavOpenChange,
  title,
  subtitle,
  headerExtra,
  hideHeader = false,
  children,
}) {
  return (
    <div className="relative flex h-[100dvh] max-h-[100dvh] w-full flex-col overflow-hidden bg-background text-foreground">
      <div className="emote-mesh" aria-hidden />

      <div className="emote-main-canvas min-w-0 pt-14">
        <div className="emote-main-scroll">
          {hideHeader ? null : (
            <header className="relative mb-8 pb-6 lg:mb-10">
              <div className="pointer-events-none absolute -left-10 -top-10 h-40 w-72 rounded-full bg-emote-accent/20 blur-3xl" aria-hidden />
              <div className="relative flex flex-wrap items-end justify-between gap-3">
                <h2 className="font-display text-emote-display font-normal leading-none tracking-tight text-foreground">{title}</h2>
                {headerExtra}
              </div>
              <p className="relative mt-3 max-w-2xl text-emote-body leading-relaxed text-muted-foreground">{subtitle}</p>
              <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-emote-accent/60 via-border to-transparent" aria-hidden />
            </header>
          )}

          <AnimatePresence mode="wait">
            <motion.main
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              {children}
            </motion.main>
          </AnimatePresence>
        </div>
      </div>

      <TopBar onOpenMenu={() => onMobileNavOpenChange(true)} onOpenSettings={onOpenSettings} label={title} />

      <NavDrawer
        open={mobileNavOpen}
        onOpenChange={onMobileNavOpenChange}
        primaryTabs={primaryTabs}
        secondaryTabs={secondaryTabs}
        activeTab={activeTab}
        onSelect={onSelectTab}
        onOpenSettings={onOpenSettings}
        onLogout={onLogout}
      />
    </div>
  );
}
