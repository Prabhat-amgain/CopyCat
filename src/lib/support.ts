import type { SupportPreset } from '../types/site';

/**
 * Resolves a live external checkout URL for the selected support preset.
 * Returns null if no live HTTPS payment link has been configured yet.
 */
export function resolveSupportCheckoutUrl(
  preset: SupportPreset,
  defaultPaymentUrl: string
): string | null {
  const candidate = (preset.paymentUrl ?? defaultPaymentUrl).trim();
  if (!candidate) return null;
  if (!/^https:\/\//i.test(candidate)) return null;
  return candidate;
}

export function formatSupportAmount(amount: number): string {
  return `$${amount}`;
}
