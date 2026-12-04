import test from 'node:test';
import assert from 'node:assert/strict';
import { filterGuideSections, userGuideSections } from '../config/userGuide';

test('userGuideSections covers all 6 core v1.0 documentation chapters', () => {
  assert.equal(userGuideSections.length, 6);
  assert.deepEqual(
    userGuideSections.map((s) => s.id),
    [
      'overview-privacy',
      'first-time-setup',
      'copying-text',
      'floating-dot',
      'history-themes',
      'troubleshooting',
    ]
  );
});

test('filterGuideSections returns all sections for empty or whitespace queries', () => {
  assert.equal(filterGuideSections(userGuideSections, '').length, userGuideSections.length);
  assert.equal(filterGuideSections(userGuideSections, '   ').length, userGuideSections.length);
});

test('filterGuideSections matches setup, OEM keep-alive, OCR, themes, and troubleshooting terms', () => {
  const restricted = filterGuideSections(userGuideSections, 'Restricted settings');
  assert.equal(restricted.some((s) => s.id === 'first-time-setup'), true);

  const xiaomi = filterGuideSections(userGuideSections, 'Xiaomi');
  assert.equal(xiaomi.some((s) => s.id === 'first-time-setup'), true);

  const smartChips = filterGuideSections(userGuideSections, 'Partial Text Selection');
  assert.equal(smartChips.some((s) => s.id === 'copying-text'), true);

  const crop = filterGuideSections(userGuideSections, 'Crop');
  assert.equal(crop.some((s) => s.id === 'copying-text'), true);

  const amoled = filterGuideSections(userGuideSections, 'AMOLED');
  assert.equal(amoled.some((s) => s.id === 'history-themes'), true);

  const flagSecure = filterGuideSections(userGuideSections, 'FLAG_SECURE');
  assert.equal(flagSecure.some((s) => s.id === 'troubleshooting'), true);
});
