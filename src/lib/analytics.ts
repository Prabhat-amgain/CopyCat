export type DownloadCtaSource =
  | 'navbar'
  | 'hero'
  | 'pricing_free_core'
  | 'download_modal';

export type GoogleFormType = 'contact' | 'careers';

export type AnalyticsEventName =
  | 'download_cta_click'
  | 'google_form_redirect'
  | 'support_cta_click'
  | 'waitlist_signup';

export interface DownloadCtaProperties {
  source: DownloadCtaSource;
  version: string;
}

export interface GoogleFormRedirectProperties {
  formType: GoogleFormType;
  source: string;
  url: string;
  roleTitle?: string;
}

export interface SupportCtaProperties {
  amount: number;
  source: 'support_section';
  hasLiveCheckout: boolean;
  currency?: 'USD' | 'NPR';
  provider?: 'kofi' | 'paypal' | 'esewa' | 'khalti' | 'direct';
}

export interface WaitlistSignupProperties {
  source: 'contact_section' | 'download_modal';
  emailDomain: string;
}

export type AnalyticsEventProperties =
  | DownloadCtaProperties
  | GoogleFormRedirectProperties
  | SupportCtaProperties
  | WaitlistSignupProperties;

export interface AnalyticsEvent {
  name: AnalyticsEventName;
  properties: AnalyticsEventProperties;
  timestamp: string;
}

export type AnalyticsTransport = (event: AnalyticsEvent) => void;

declare global {
  interface Window {
    gtag?: (
      command: 'event',
      eventName: string,
      params?: Record<string, unknown>
    ) => void;
    plausible?: (
      eventName: string,
      options?: { props?: Record<string, unknown> }
    ) => void;
    va?: (
      event: 'beforeSend' | 'event' | 'pageview',
      properties?: unknown
    ) => void;
  }
}

const MAX_BUFFERED_EVENTS = 100;
const eventBuffer: AnalyticsEvent[] = [];
let customTransport: AnalyticsTransport | null = null;

export function createAnalyticsEvent(
  name: AnalyticsEventName,
  properties: AnalyticsEventProperties,
  timestamp = new Date().toISOString()
): AnalyticsEvent {
  return {
    name,
    properties,
    timestamp,
  };
}

export function setAnalyticsTransport(transport: AnalyticsTransport | null): void {
  customTransport = transport;
}

export function getTrackedEvents(): readonly AnalyticsEvent[] {
  return [...eventBuffer];
}

export function clearTrackedEvents(): void {
  eventBuffer.length = 0;
}

export function trackEvent(
  name: AnalyticsEventName,
  properties: AnalyticsEventProperties
): AnalyticsEvent {
  const event = createAnalyticsEvent(name, properties);

  if (eventBuffer.length >= MAX_BUFFERED_EVENTS) {
    eventBuffer.shift();
  }
  eventBuffer.push(event);

  if (customTransport) {
    try {
      customTransport(event);
    } catch {
      // Never allow analytics transport failures to disrupt user navigation
    }
  }

  if (typeof window !== 'undefined') {
    const flatProps = { ...event.properties } as Record<string, unknown>;
    try {
      window.gtag?.('event', event.name, flatProps);
      window.plausible?.(event.name, { props: flatProps });
      const vaData: Record<string, string | number | boolean> = {};
      for (const [k, v] of Object.entries(flatProps)) {
        if (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') {
          vaData[k] = v;
        }
      }
      window.va?.('event', { name: event.name, data: vaData });
    } catch {
      // Safe fallback when third-party globals are blocked
    }
  }

  return event;
}

export function trackDownloadCta(
  source: DownloadCtaSource,
  version: string
): AnalyticsEvent {
  return trackEvent('download_cta_click', {
    source,
    version,
  });
}

export function trackGoogleFormRedirect(
  params: GoogleFormRedirectProperties
): AnalyticsEvent {
  return trackEvent('google_form_redirect', {
    formType: params.formType,
    source: params.source,
    url: params.url,
    ...(params.roleTitle ? { roleTitle: params.roleTitle } : {}),
  });
}

export function trackSupportCta(params: SupportCtaProperties): AnalyticsEvent {
  return trackEvent('support_cta_click', {
    amount: params.amount,
    source: params.source,
    hasLiveCheckout: params.hasLiveCheckout,
    ...(params.currency ? { currency: params.currency } : {}),
    ...(params.provider ? { provider: params.provider } : {}),
  });
}

export function trackWaitlistSignup(
  params: WaitlistSignupProperties
): AnalyticsEvent {
  return trackEvent('waitlist_signup', {
    source: params.source,
    emailDomain: params.emailDomain,
  });
}
