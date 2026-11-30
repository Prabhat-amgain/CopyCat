import type { SupportPreset } from '../types/site';

export interface SupportEnvOverrides {
  defaultUrl?: string;
  tierUrls?: Partial<Record<number, string>>;
}

/**
 * Resolves a live external checkout URL for the selected support preset.
 * Returns null if no live HTTPS payment link has been configured yet.
 */
export function resolveSupportCheckoutUrl(
  preset: SupportPreset,
  defaultPaymentUrl: string,
  envOverrides?: SupportEnvOverrides
): string | null {
  const candidates = [
    preset.paymentUrl,
    envOverrides?.tierUrls?.[preset.amount],
    defaultPaymentUrl,
    envOverrides?.defaultUrl,
  ];

  for (const raw of candidates) {
    const candidate = raw?.trim();
    if (!candidate) continue;
    if (/^https:\/\//i.test(candidate)) {
      return candidate;
    }
    return null;
  }

  return null;
}

export function formatSupportAmount(amount: number): string {
  return `$${amount}`;
}
