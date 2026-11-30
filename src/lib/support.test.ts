import test from 'node:test';
import assert from 'node:assert/strict';
import { formatSupportAmount, resolveSupportCheckoutUrl } from './support';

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
      'https://ko-fi.com/copycat'
    ),
    'https://buy.stripe.com/live5'
  );
  assert.equal(
    resolveSupportCheckoutUrl({ amount: 10, label: 'Boost' }, 'https://ko-fi.com/copycat'),
    'https://ko-fi.com/copycat'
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

test('formatSupportAmount formats USD whole dollar preset cleanly', () => {
  assert.equal(formatSupportAmount(5), '$5');
  assert.equal(formatSupportAmount(25), '$25');
});
