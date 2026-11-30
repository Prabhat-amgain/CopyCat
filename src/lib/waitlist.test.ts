import test from 'node:test';
import assert from 'node:assert/strict';
import { siteConfig } from '../config/siteConfig';
import {
  buildWaitlistPayload,
  computeConfettiOrigin,
  extractEmailDomain,
  normalizeWaitlistEmail,
  parseFormSubmitResponse,
  validateWaitlistEmail,
} from './waitlist';

test('normalizeWaitlistEmail trims whitespace and lowercases address', () => {
  assert.equal(normalizeWaitlistEmail('  Alex.User@Example.COM '), 'alex.user@example.com');
});

test('validateWaitlistEmail rejects empty and malformed emails', () => {
  const emptyResult = validateWaitlistEmail('   ');
  assert.equal(emptyResult.valid, false);

  const missingAt = validateWaitlistEmail('alex.example.com');
  assert.equal(missingAt.valid, false);

  const missingTld = validateWaitlistEmail('alex@localhost');
  assert.equal(missingTld.valid, false);

  const hasSpace = validateWaitlistEmail('alex user@example.com');
  assert.equal(hasSpace.valid, false);
});

test('validateWaitlistEmail accepts valid email and returns normalized address', () => {
  const result = validateWaitlistEmail('  Reader@AndroidWeekly.net ');
  assert.deepEqual(result, {
    valid: true,
    email: 'reader@androidweekly.net',
  });
});

test('extractEmailDomain returns lowercase domain cleanly', () => {
  assert.equal(extractEmailDomain('dev@CopyCat.app'), 'copycat.app');
  assert.equal(extractEmailDomain('invalid'), '');
});

test('buildWaitlistPayload sets FormSubmit fields and normalized email', () => {
  const payload = buildWaitlistPayload('  Test@Example.com ', 'download_modal');
  assert.equal(payload.email, 'test@example.com');
  assert.equal(payload.source, 'APK Coming Soon Modal');
  assert.equal(payload._captcha, 'false');
  assert.equal(payload._template, 'table');
  assert.ok(payload._subject.includes('test@example.com'));
  assert.ok(payload._autoresponse.includes('CopyCat waitlist'));
});

test('parseFormSubmitResponse distinguishes success, activation pending, and errors', () => {
  assert.deepEqual(
    parseFormSubmitResponse(true, { success: 'true', message: 'Sent' }),
    { ok: true }
  );

  const activationRes = parseFormSubmitResponse(true, {
    success: 'false',
    message:
      "This form needs Activation. We've sent you an email containing an 'Activate Form' link.",
  });
  assert.equal(activationRes.ok, false);
  if (!activationRes.ok) {
    assert.equal(activationRes.needsActivation, true);
    assert.ok(activationRes.error.includes('info.copycat.app@gmail.com'));
  }

  const errorRes = parseFormSubmitResponse(false, { message: 'Server error' });
  assert.equal(errorRes.ok, false);
  if (!errorRes.ok) {
    assert.equal(errorRes.needsActivation, false);
    assert.equal(errorRes.error, 'Server error');
  }
});

test('siteConfig configures FormSubmit AJAX endpoint for info.copycat.app@gmail.com', () => {
  assert.equal(
    siteConfig.contact.waitlistEndpoint,
    'https://formsubmit.co/ajax/info.copycat.app@gmail.com'
  );
});

test('computeConfettiOrigin centers safely inside viewport bounds', () => {
  assert.deepEqual(
    computeConfettiOrigin(null, { width: 1440, height: 900 }),
    { x: 0.5, y: 0.6 }
  );

  assert.deepEqual(
    computeConfettiOrigin(
      { left: 700, top: 430, width: 40, height: 40 },
      { width: 1440, height: 900 }
    ),
    { x: 0.5, y: 0.5 }
  );

  assert.deepEqual(
    computeConfettiOrigin(
      { left: -50, top: 10, width: 20, height: 10 },
      { width: 1000, height: 800 }
    ),
    { x: 0.1, y: 0.15 }
  );
});
