/**
 * Tool-agnostic event tracking.
 *
 * Every event is pushed to `window.dataLayer` (Google Tag Manager / GA4), sent to
 * `window.gtag` when GA4 is loaded directly, and fired as a `selfcad:track` DOM event
 * so any other tool (PostHog, Mixpanel…) can listen without code changes here.
 */
export type TrackParams = Record<string, string | number | boolean | undefined>;

type Gtag = (command: "event", name: string, params?: TrackParams) => void;

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: Gtag;
  }
}

export function trackEvent(name: string, params: TrackParams = {}) {
  if (typeof window === "undefined") return;
  try {
    window.dataLayer ??= [];
    window.dataLayer.push({ event: name, ...params });
    window.gtag?.("event", name, params);
    window.dispatchEvent(new CustomEvent("selfcad:track", { detail: { name, params } }));
  } catch {
    // Tracking must never break the page.
  }
}
