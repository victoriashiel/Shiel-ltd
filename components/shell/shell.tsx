'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { LazyMotion } from 'motion/react';
import { Header } from './header';
import { TabBar } from './tab-bar';

import { TalkSheet, MoreSheet, ServicesSheet } from './sheets';
import { SearchPalette } from './search';

const loadFeatures = () => import('./motion-features').then((m) => m.default);

type SheetKind = 'talk' | 'more' | 'services' | 'search' | null;
type InstallEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

const ShellContext = createContext<{ open: (k: SheetKind) => void; install: InstallEvent | null; clearInstall: () => void }>({
  open: () => {},
  install: null,
  clearInstall: () => {},
});

export const useShell = () => useContext(ShellContext);

export function Shell({ children }: { children: ReactNode }) {
  const [sheet, setSheetState] = useState<SheetKind>(null);
  const [install, setInstall] = useState<InstallEvent | null>(null);
  const pathname = usePathname();
  const close = useCallback(() => setSheetState(null), []);

  // Close any sheet when the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setSheetState(null);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSheetState((s) => (s === 'search' ? null : 'search'));
      }
    };
    const onInstall = (e: Event) => {
      e.preventDefault();
      setInstall(e as InstallEvent);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('beforeinstallprompt', onInstall);
    if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('beforeinstallprompt', onInstall);
    };
  }, []);

  const value = useMemo(() => ({ open: setSheetState, install, clearInstall: () => setInstall(null) }), [install]);

  return (
    <ShellContext.Provider value={value}>
      <LazyMotion features={loadFeatures} strict>
        <Header />
        {children}
        <TabBar />
        {sheet === 'talk' && <TalkSheet open onClose={close} />}
        {sheet === 'more' && <MoreSheet open onClose={close} />}
        {sheet === 'services' && <ServicesSheet open onClose={close} />}
        {sheet === 'search' && <SearchPalette open onClose={close} />}
      </LazyMotion>
    </ShellContext.Provider>
  );
}

/* Lets server-rendered pages open a sheet from a button. */
export function OpenSheet({ kind, className, children, label }: { kind: Exclude<SheetKind, null>; className?: string; children: ReactNode; label?: string }) {
  const { open } = useShell();
  return (
    <button type="button" className={className} onClick={() => open(kind)} aria-label={label} aria-haspopup="dialog">
      {children}
    </button>
  );
}
