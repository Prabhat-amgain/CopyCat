import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clearTrackedEvents,
  getTrackedEvents,
  setAnalyticsTransport,
  trackDownloadCta,
  trackGoogleFormRedirect,
  trackSupportCta,
  trackWaitlistSignup,
  type AnalyticsEvent,
} from './analytics';

test('trackDownloadCta records download engagement event and forwards to transport', () => {
  clearTrackedEvents();
  const forwarded: AnalyticsEvent[] = [];
  setAnalyticsTransport((evt) => forwarded.push(evt));

  const evt = trackDownloadCta('hero', 'v1.0.4');
  assert.equal(evt.name, 'download_cta_click');
  assert.deepEqual(evt.properties, { source: 'hero', version: 'v1.0.4' });
  assert.equal(getTrackedEvents().length, 1);
  assert.equal(forwarded.length, 1);

  setAnalyticsTransport(null);
});

test('trackGoogleFormRedirect records contact and careers form redirects', () => {
  clearTrackedEvents();

  const contactEvt = trackGoogleFormRedirect({
    formType: 'contact',
    source: 'contact_section',
    url: 'https://docs.google.com/forms/d/e/test/viewform',
  });
  const careerEvt = trackGoogleFormRedirect({
    formType: 'careers',
    source: 'careers_role_modal',
    roleTitle: 'Android Systems Engineer (Java / Accessibility)',
    url: 'https://docs.google.com/forms/d/e/test/viewform?entry.1=Android',
  });

  assert.equal(contactEvt.name, 'google_form_redirect');
  assert.equal(careerEvt.name, 'google_form_redirect');
  assert.equal(getTrackedEvents().length, 2);
  assert.deepEqual(careerEvt.properties, {
    formType: 'careers',
    source: 'careers_role_modal',
    roleTitle: 'Android Systems Engineer (Java / Accessibility)',
    url: 'https://docs.google.com/forms/d/e/test/viewform?entry.1=Android',
  });
});

test('trackSupportCta records selected amount and checkout readiness', () => {
  clearTrackedEvents();
  const evt = trackSupportCta({
    amount: 10,
    source: 'support_section',
    hasLiveCheckout: false,
  });

  assert.equal(evt.name, 'support_cta_click');
  assert.deepEqual(evt.properties, {
    amount: 10,
    source: 'support_section',
    hasLiveCheckout: false,
  });
});

test('trackWaitlistSignup records domain and source without full PII email', () => {
  clearTrackedEvents();
  const evt = trackWaitlistSignup({
    source: 'contact_section',
    emailDomain: 'androidweekly.net',
  });

  assert.equal(evt.name, 'waitlist_signup');
  assert.deepEqual(evt.properties, {
    source: 'contact_section',
    emailDomain: 'androidweekly.net',
  });
});

test('analytics transport errors never throw to callers', () => {
  clearTrackedEvents();
  setAnalyticsTransport(() => {
    throw new Error('Transport offline');
  });

  assert.doesNotThrow(() => {
    trackDownloadCta('navbar', 'v1.0.4');
  });
  assert.equal(getTrackedEvents().length, 1);

  setAnalyticsTransport(null);
});
