import test from 'node:test';
import assert from 'node:assert/strict';
import { siteConfig } from '../config/siteConfig';
import {
  buildPayPalDonateUrl,
  detectDefaultSupportRegion,
  formatSupportAmount,
  isSafeAssetUrl,
  resolveSupportCheckoutUrl,
} from './support';

test('resolveSupportCheckoutUrl returns null when no live checkout URL is configured', () => {
  assert.equal(resolveSupportCheckoutUrl({ amount: 5, label: 'Tip' }, ''), null);
  assert.equal(
    resolveSupportCheckoutUrl({ amount: 5, label: 'Tip', paymentUrl: '   ' }, ''),
    null
  );
});

test('resolveSupportCheckoutUrl prefers preset paymentUrl and enforces https', () => {
  assert.equal(
    resolveSupportCheckoutUrl(
      { amount: 5, label: 'Tip', paymentUrl: 'https://buy.stripe.com/live5' },
      'https://ko-fi.com/supportcopycat'
    ),
    'https://buy.stripe.com/live5'
  );
  assert.equal(
    resolveSupportCheckoutUrl(
      { amount: 10, label: 'Boost' },
      'https://ko-fi.com/supportcopycat'
    ),
    'https://ko-fi.com/supportcopycat'
  );
  assert.equal(
    resolveSupportCheckoutUrl({ amount: 5, label: 'Tip' }, 'http://insecure.example.com'),
    null
  );
});

test('resolveSupportCheckoutUrl supports per-tier and default env overrides', () => {
  assert.equal(
    resolveSupportCheckoutUrl({ amount: 10, label: 'Boost' }, '', {
      defaultUrl: 'https://buymeacoffee.com/copycat',
      tierUrls: { 10: 'https://buy.stripe.com/boost10' },
    }),
    'https://buy.stripe.com/boost10'
  );
  assert.equal(
    resolveSupportCheckoutUrl({ amount: 3, label: 'Coffee' }, '', {
      defaultUrl: 'https://buymeacoffee.com/copycat',
      tierUrls: { 10: 'https://buy.stripe.com/boost10' },
    }),
    'https://buymeacoffee.com/copycat'
  );
});

test('buildPayPalDonateUrl generates valid PayPal checkout URL from Merchant ID', () => {
  const url = buildPayPalDonateUrl({
    merchantId: '724VM5DRA2AWY',
    amount: 10,
    itemName: 'Support CopyCat ($10)',
  });
  assert.ok(url);
  const parsed = new URL(url);
  assert.equal(parsed.origin, 'https://www.paypal.com');
  assert.equal(parsed.pathname, '/cgi-bin/webscr');
  assert.equal(parsed.searchParams.get('cmd'), '_donations');
  assert.equal(parsed.searchParams.get('business'), '724VM5DRA2AWY');
  assert.equal(parsed.searchParams.get('amount'), '10.00');
  assert.equal(parsed.searchParams.get('currency_code'), 'USD');
  assert.equal(parsed.searchParams.get('no_recurring'), '1');
});

test('buildPayPalDonateUrl rejects unsafe or invalid merchant identifiers and amounts', () => {
  assert.equal(buildPayPalDonateUrl({ merchantId: '', amount: 5 }), null);
  assert.equal(
    buildPayPalDonateUrl({ merchantId: 'javascript:alert(1)', amount: 5 }),
    null
  );
  assert.equal(buildPayPalDonateUrl({ merchantId: '724VM5DRA2AWY', amount: 0 }), null);
});

test('isSafeAssetUrl accepts HTTPS and root-relative QR image paths only', () => {
  assert.equal(isSafeAssetUrl('/assets/nepal/esewa-qr.png'), '/assets/nepal/esewa-qr.png');
  assert.equal(isSafeAssetUrl('https://cdn.example.com/qr.png'), 'https://cdn.example.com/qr.png');
  assert.equal(isSafeAssetUrl('//evil.example.com/qr.png'), null);
  assert.equal(isSafeAssetUrl('javascript:alert(1)'), null);
});

test('formatSupportAmount formats USD and NPR currencies cleanly', () => {
  assert.equal(formatSupportAmount(5), '$5');
  assert.equal(formatSupportAmount(25, 'USD'), '$25');
  assert.equal(formatSupportAmount(5, 'NPR'), 'Rs. 5');
  assert.equal(formatSupportAmount(50, 'NPR'), 'Rs. 50');
  assert.equal(formatSupportAmount(100, 'NPR'), 'Rs. 100');
  assert.equal(formatSupportAmount(2500, 'NPR'), 'Rs. 2,500');
});

test('detectDefaultSupportRegion selects nepal for Kathmandu timezone and global otherwise', () => {
  assert.equal(detectDefaultSupportRegion('Asia/Kathmandu'), 'nepal');
  assert.equal(detectDefaultSupportRegion('asia/katmandu'), 'nepal');
  assert.equal(detectDefaultSupportRegion('America/New_York'), 'global');
  assert.equal(detectDefaultSupportRegion('Europe/London'), 'global');
  assert.equal(detectDefaultSupportRegion(''), 'global');
});

test('siteConfig includes live Ko-fi URL, PayPal Merchant ID, and Nepal eSewa defaults', () => {
  assert.equal(siteConfig.support.defaultPaymentUrl, 'https://ko-fi.com/supportcopycat');
  assert.equal(siteConfig.support.paypalMerchantId, '724VM5DRA2AWY');
  assert.deepEqual(
    siteConfig.support.nepal.presets.map((p) => p.amount),
    [5, 50, 100, 300, 500, 1000, 2500]
  );
  assert.equal(siteConfig.support.nepal.esewa.id, '9845536267');
  assert.equal(siteConfig.support.nepal.esewa.accountName, 'Prabhat Amgain');
  assert.ok(isSafeAssetUrl(siteConfig.support.nepal.esewa.qrUrl));
});
