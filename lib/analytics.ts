export const measurementId = 'G-JC2GPH8W3Y';
export const disableKey = `ga-disable-${measurementId}`;
export const preferenceKey = 'shiel-analytics-consent';

type AnalyticsWindow = Window & {
  [disableKey]?: boolean;
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

export function analyticsAllowed() {
  return location.hostname === 'www.shiel.ltd'
    && document.cookie.split(';').some((cookie) => cookie.trim() === `${preferenceKey}=allow`);
}

type Channel = 'email' | 'whatsapp';
type Journey = 'enquiry' | 'quote' | 'general';
type EventParams = {
  seo_tool_action: { tool_name: string };
  quote_review: Record<string, never>;
  enquiry_review: Record<string, never>;
  contact_click: { contact_method: Channel; contact_journey: Journey };
};

export function trackEvent<Event extends keyof EventParams>(event: Event, params: EventParams[Event]) {
  const analytics = window as AnalyticsWindow;
  if (!analyticsAllowed() || analytics[disableKey]) return;

  analytics.gtag?.('event', event, {
    ...params,
    page_location: location.origin + location.pathname,
    send_to: measurementId,
  });
}

export function trackContactLink(event: MouseEvent) {
  if (event.type === 'auxclick' && event.button !== 1) return;
  if (!(event.target instanceof Element)) return;
  const link = event.target.closest<HTMLAnchorElement>('a[href]');
  if (!link) return;

  const url = new URL(link.href);
  const channel = url.protocol === 'mailto:' ? 'email'
    : url.hostname === 'wa.me' || url.hostname === 'api.whatsapp.com' ? 'whatsapp'
    : null;
  if (!channel) return;

  const journey = link.dataset.contactJourney;
  trackEvent('contact_click', {
    contact_method: channel,
    contact_journey: journey === 'quote' || journey === 'enquiry' ? journey : 'general',
  });
}
