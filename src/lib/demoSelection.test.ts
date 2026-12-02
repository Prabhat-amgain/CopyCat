import test from 'node:test';
import assert from 'node:assert/strict';
import { siteConfig } from '../config/siteConfig';
import {
  areAllSelectableSelected,
  buildCombinedClipboardText,
  extractSmartTokens,
  filterSelectionForMode,
  isBlockSelectableInMode,
  selectIfUnselected,
  toTitleCase,
  toggleBlockSelection,
  toggleSelectAllForMode,
  trimAndNormalizeLines,
  trimTextByWordRange,
} from './demoSelection';

test('native mode allows native blocks and excludes ocr-only blocks', () => {
  const caption = siteConfig.demo.blocks.find((b) => b.id === 'caption')!;
  const recipe = siteConfig.demo.blocks.find((b) => b.id === 'recipe')!;

  assert.equal(isBlockSelectableInMode(caption, 'native'), true);
  assert.equal(isBlockSelectableInMode(recipe, 'native'), false);
  assert.equal(isBlockSelectableInMode(recipe, 'ocr'), true);
});

test('toggleBlockSelection preserves tap order for numbered badges', () => {
  let selected: string[] = [];
  selected = toggleBlockSelection(selected, 'otp');
  selected = toggleBlockSelection(selected, 'caption');
  assert.deepEqual(selected, ['otp', 'caption']);

  selected = toggleBlockSelection(selected, 'otp');
  assert.deepEqual(selected, ['caption']);
});

test('selectIfUnselected appends without deselecting during drag sweeps', () => {
  let selected = selectIfUnselected([], 'caption');
  selected = selectIfUnselected(selected, 'otp');
  selected = selectIfUnselected(selected, 'caption');
  assert.deepEqual(selected, ['caption', 'otp']);
});

test('toggleSelectAllForMode selects all visible blocks and toggles back to empty', () => {
  const nativeAll = toggleSelectAllForMode([], siteConfig.demo.blocks, 'native');
  assert.deepEqual(nativeAll, ['caption', 'otp']);
  assert.equal(areAllSelectableSelected(nativeAll, siteConfig.demo.blocks, 'native'), true);

  const cleared = toggleSelectAllForMode(nativeAll, siteConfig.demo.blocks, 'native');
  assert.deepEqual(cleared, []);

  const ocrAll = toggleSelectAllForMode([], siteConfig.demo.blocks, 'ocr');
  assert.deepEqual(ocrAll, ['caption', 'otp', 'recipe', 'receipt']);
  assert.equal(areAllSelectableSelected(ocrAll, siteConfig.demo.blocks, 'ocr'), true);
});

test('filterSelectionForMode drops ocr blocks when returning to native mode', () => {
  const selected = ['caption', 'recipe', 'otp'];
  const filtered = filterSelectionForMode(selected, siteConfig.demo.blocks, 'native');
  assert.deepEqual(filtered, ['caption', 'otp']);
});

test('buildCombinedClipboardText joins selected blocks in tap order', () => {
  const text = buildCombinedClipboardText(['otp', 'caption'], siteConfig.demo.blocks);
  assert.match(text, /^Verification code: 849-217/);
  assert.match(text, /Single-origin Ethiopian/);
});

test('trimTextByWordRange slices exact words safely', () => {
  const trimmed = trimTextByWordRange('Verification code: 849-217. Valid for 10 minutes', 1, 2);
  assert.equal(trimmed, 'code: 849-217.');
});

test('extractSmartTokens detects OTPs, invoice codes, emails, and URLs', () => {
  const otpTokens = extractSmartTokens(
    'Verification code: 849-217. Valid for 10 minutes at checkout terminal #402.'
  );
  assert.equal(otpTokens.some((t) => t.type === 'otp' && t.value === '849-217'), true);

  const receiptTokens = extractSmartTokens(
    'INV-2026-8841 · Express Rail Pass · support@copycat.app · https://get-copycat.vercel.app/'
  );
  assert.equal(receiptTokens.some((t) => t.type === 'code' && t.value === 'INV-2026-8841'), true);
  assert.equal(receiptTokens.some((t) => t.type === 'email' && t.value === 'support@copycat.app'), true);
  assert.equal(
    receiptTokens.some((t) => t.type === 'url' && t.value === 'https://get-copycat.vercel.app/'),
    true
  );
});

test('trimAndNormalizeLines and toTitleCase mirror SmartTextTools transforms', () => {
  assert.equal(
    trimAndNormalizeLines('   hello   world \n\n\n  copycat   app  '),
    'hello world\n\ncopycat app'
  );
  assert.equal(toTitleCase('single-origin coffee'), 'Single-Origin Coffee');
});
