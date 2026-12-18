'use client';

import { usePathname } from 'next/navigation';
import NavBar from './NavBar';

const LANDING_PATH = '/';

export default function AppChrome({ children }) {
  const pathname = usePathname();
  const isLanding = pathname === LANDING_PATH;

  if (isLanding) return children;

  // flex+min-h-screen (not just min-h-screen on the page's own <main>) so the
  // pb-24 reserved for the fixed mobile tab bar actually shrinks the content
  // area instead of landing below it — a bare min-h-screen main always fills
  // the full viewport first, pushing this padding off-screen until scrolled.
  return (
    <>
      <div className="flex min-h-screen flex-col pb-24 lg:pb-0 lg:pl-56">{children}</div>
      <NavBar />
    </>
  );
}
