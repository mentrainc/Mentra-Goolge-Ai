type AnalyticsValue = string | number | boolean;

declare global {
  interface Window {
    gtag?: (
      command: 'event',
      eventName: string,
      parameters: Record<string, AnalyticsValue>
    ) => void;
  }
}

export function trackEvent(
  eventName: string,
  parameters: Record<string, AnalyticsValue>
): void {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', eventName, parameters);
  }
}

export function trackDemoClick(source: string): void {
  trackEvent('demo_cta_click', {
    source,
    page: window.location.pathname,
    page_path: window.location.pathname,
  });
}
