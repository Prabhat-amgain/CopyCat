import test from 'node:test';
import assert from 'node:assert/strict';
import { siteConfig } from '../config/siteConfig';
import {
  buildCombinedClipboardText,
  filterSelectionForMode,
  isBlockSelectableInMode,
  toggleBlockSelection,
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
