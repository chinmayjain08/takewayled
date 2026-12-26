type Gtag = (...args: unknown[]) => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

/** Does nothing when analytics is not configured. Never pass names, emails or phone numbers. */
export function trackEvent(name: string, params: Record<string, string> = {}): void {
  if (typeof window !== 'undefined') window.gtag?.('event', name, params);
}
