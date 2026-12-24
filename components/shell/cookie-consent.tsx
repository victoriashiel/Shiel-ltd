'use client';

import { useSyncExternalStore } from 'react';
import Link from 'next/link';

import { disableKey, measurementId, preferenceKey, trackContactLink } from '@/lib/analytics';

const lifetime = 60 * 60 * 24 * 180;
type Consent = 'allow' | 'reject' | null;
const listeners = new Set<() => void>();
let settingsOpen = false;
let temporaryRejection = false;

function preference(): Consent {
  const match = document.cookie.match(/(?:^|; )shiel-analytics-consent=(allow|reject)(?:;|$)/);
  return (match?.[1] as Consent | undefined) ?? (temporaryRejection ? 'reject' : null);
}

function applyAnalytics(consent: Consent) {
  const analytics = window as Window & {
    [disableKey]?: boolean;
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  };
  const enabled = consent === 'allow' && location.hostname === 'www.shiel.ltd';
  analytics[disableKey] = !enabled;

  if (!enabled) {
    for (const name of ['_ga', '_ga_JC2GPH8W3Y']) {
      document.cookie = `${name}=; Max-Age=0; Path=/`;
      document.cookie = `${name}=; Max-Age=0; Path=/; Domain=${location.hostname}`;
      if (location.hostname === 'www.shiel.ltd') {
        document.cookie = `${name}=; Max-Age=0; Path=/; Domain=shiel.ltd`;
      }
    }
    return;
  }

  if (analytics.gtag) return;
  const dataLayer = analytics.dataLayer ??= [];
  analytics.gtag = function () {
    dataLayer.push(arguments);
  };
  analytics.gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  analytics.gtag('js', new Date());
  analytics.gtag('config', measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_domain: location.hostname,
    cookie_expires: lifetime,
    cookie_update: false,
  });
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.append(script);
}

function subscribe(listener: () => void) {
  function sync() {
    applyAnalytics(preference());
    listener();
  }

  listeners.add(sync);
  applyAnalytics(preference());
  document.addEventListener('click', trackContactLink, true);
  document.addEventListener('auxclick', trackContactLink, true);
  window.addEventListener('focus', sync);
  window.addEventListener('storage', sync);
  return () => {
    listeners.delete(sync);
    document.removeEventListener('click', trackContactLink, true);
    document.removeEventListener('auxclick', trackContactLink, true);
    window.removeEventListener('focus', sync);
    window.removeEventListener('storage', sync);
  };
}

function getSnapshot() {
  return settingsOpen || preference() === null;
}

function notify() {
  for (const listener of listeners) listener();
}

export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => {
      settingsOpen = true;
      notify();
      requestAnimationFrame(() => document.getElementById('cookie-preferences')?.focus());
    }}>
      Cookie settings
    </button>
  );
}

export function CookieConsent() {
  const visible = useSyncExternalStore(subscribe, getSnapshot, () => false);
  if (!visible) return null;

  function choose(choice: Exclude<Consent, null>) {
    const secure = location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `${preferenceKey}=${choice}; Max-Age=${lifetime}; Path=/; SameSite=Lax${secure}`;
    temporaryRejection = choice === 'reject';
    settingsOpen = false;
    try {
      localStorage.setItem(preferenceKey, String(Date.now()));
    } catch {
      // The preference cookie can still work when local storage is unavailable.
    }
    notify();
  }

  return (
    <section id="cookie-preferences" tabIndex={-1} aria-labelledby="cookie-title"
      className="fixed inset-x-3 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-[60] max-h-[calc(100dvh-7rem)] max-w-md overflow-y-auto overscroll-contain rounded-2xl border border-white/20 bg-[#0b1718] p-3 text-[#f6f5f0] sm:p-5 shadow-xl sm:right-auto sm:left-6 lg:bottom-6">
      <h2 id="cookie-title" className="font-display text-lg font-semibold">Analytics cookies</h2>
      <p className="mt-1 text-sm leading-snug sm:mt-2 sm:leading-relaxed">
        With your permission, we use Google Analytics to see which pages people use, how they find us and how they choose to get in touch.
        You can change your choice in Cookie settings. <Link href="/cookies" className="underline">Cookie policy</Link>
      </p>
      <div className="mt-2 grid grid-cols-2 gap-2 sm:mt-4">
        <button type="button" className="min-h-11 rounded-xl border border-white/40 px-2 text-sm font-semibold hover:bg-white/10" onClick={() => choose('reject')}>Reject analytics</button>
        <button type="button" className="min-h-11 rounded-xl border border-white/40 px-2 text-sm font-semibold hover:bg-white/10" onClick={() => choose('allow')}>Allow analytics</button>
      </div>
    </section>
  );
}
