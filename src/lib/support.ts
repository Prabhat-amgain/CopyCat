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

export type SupportCurrency = 'USD' | 'NPR';
export type SupportRegion = 'global' | 'nepal';

/**
 * Automatically selects Nepal (NPR) for visitors in Nepal's timezone (Asia/Kathmandu)
 * and defaults to Global (USD) everywhere else. Users can still switch anytime.
 */
export function detectDefaultSupportRegion(rawTimeZone?: string): SupportRegion {
  let tz = rawTimeZone;
  if (tz === undefined) {
    try {
      tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    } catch {
      tz = '';
    }
  }
  const normalized = (tz ?? '').trim().toLowerCase();
  if (normalized === 'asia/kathmandu' || normalized === 'asia/katmandu') {
    return 'nepal';
  }
  return 'global';
}

export interface PayPalDonateOptions {
  merchantId: string;
  amount: number;
  itemName?: string;
  currencyCode?: string;
}

/**
 * Builds an official PayPal hosted donation URL using the merchant's PayPal
 * business/merchant ID or business email, safely URL-encoded.
 */
export function buildPayPalDonateUrl(
  options: PayPalDonateOptions
): string | null {
  const merchantId = options.merchantId.trim();
  if (!merchantId || /[\s<>"'`]/.test(merchantId)) {
    return null;
  }

  const isMerchantCode = /^[A-Za-z0-9]{8,24}$/.test(merchantId);
  const isMerchantEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(merchantId);
  if (!isMerchantCode && !isMerchantEmail) {
    return null;
  }

  if (!Number.isFinite(options.amount) || options.amount <= 0) {
    return null;
  }

  const params = new URLSearchParams({
    cmd: '_donations',
    business: merchantId,
    item_name: (options.itemName?.trim() || 'Support CopyCat').slice(0, 127),
    amount: options.amount.toFixed(2),
    currency_code: (options.currencyCode?.trim() || 'USD').toUpperCase(),
    no_recurring: '1',
  });

  return `https://www.paypal.com/cgi-bin/webscr?${params.toString()}`;
}

/**
 * Accepts only HTTPS external URLs or clean single-slash relative asset paths
 * (e.g. /assets/nepal/esewa-qr.png) to prevent unsafe URL schemes.
 */
export function isSafeAssetUrl(rawUrl?: string): string | null {
  const trimmed = rawUrl?.trim();
  if (!trimmed) return null;
  if (/^https:\/\//i.test(trimmed)) {
    return trimmed;
  }
  if (trimmed.startsWith('/') && !trimmed.startsWith('//') && !/[\s<>"'`]/.test(trimmed)) {
    return trimmed;
  }
  return null;
}

export function formatSupportAmount(
  amount: number,
  currency: SupportCurrency = 'USD'
): string {
  const formatted = new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 0,
  }).format(amount);
  return currency === 'NPR' ? `Rs. ${formatted}` : `$${formatted}`;
}
