import type { DemoTextBlock, ExtractionMode } from '../types/site';

export type SmartTokenType = 'url' | 'email' | 'phone' | 'otp' | 'code';

export interface SmartToken {
  type: SmartTokenType;
  label: string;
  value: string;
}

/**
 * Determines whether a demo block is selectable under the active extraction mode.
 * Native mode reads native Android UI nodes; OCR mode scans everything on screen,
 * including flattened image cards and PDF attachments.
 */
export function isBlockSelectableInMode(
  block: DemoTextBlock,
  mode: ExtractionMode
): boolean {
  if (mode === 'ocr') {
    return true;
  }
  return block.sourceMode === 'native';
}

/**
 * Toggles a block ID inside an ordered selection array while preserving
 * tap order for numbered badges (1, 2, 3...).
 */
export function toggleBlockSelection(
  selectedIds: string[],
  blockId: string
): string[] {
  if (selectedIds.includes(blockId)) {
    return selectedIds.filter((id) => id !== blockId);
  }
  return [...selectedIds, blockId];
}

/**
 * Adds a block ID to the ordered selection only if it is not already selected.
 * Mirrors HighlightOverlayView's finger-sweep drag selection behavior.
 */
export function selectIfUnselected(
  selectedIds: string[],
  blockId: string
): string[] {
  if (selectedIds.includes(blockId)) {
    return selectedIds;
  }
  return [...selectedIds, blockId];
}

/**
 * Returns whether every block selectable in the active mode is currently selected.
 */
export function areAllSelectableSelected(
  selectedIds: string[],
  blocks: DemoTextBlock[],
  mode: ExtractionMode
): boolean {
  const selectableIds = blocks
    .filter((b) => isBlockSelectableInMode(b, mode))
    .map((b) => b.id);
  if (selectableIds.length === 0) {
    return false;
  }
  const selectedSet = new Set(selectedIds);
  return selectableIds.every((id) => selectedSet.has(id));
}

/**
 * Toggles selecting all blocks available in the active mode in spatial top-to-bottom order,
 * or clears the selection when all available blocks are already selected.
 */
export function toggleSelectAllForMode(
  selectedIds: string[],
  blocks: DemoTextBlock[],
  mode: ExtractionMode
): string[] {
  if (areAllSelectableSelected(selectedIds, blocks, mode)) {
    return [];
  }
  return blocks
    .filter((b) => isBlockSelectableInMode(b, mode))
    .map((b) => b.id);
}

/**
 * Removes selections that are no longer available when switching from OCR
 * back to Native UI mode.
 */
export function filterSelectionForMode(
  selectedIds: string[],
  blocks: DemoTextBlock[],
  mode: ExtractionMode
): string[] {
  const allowedIds = new Set(
    blocks.filter((b) => isBlockSelectableInMode(b, mode)).map((b) => b.id)
  );
  return selectedIds.filter((id) => allowedIds.has(id));
}

/**
 * Builds the combined clipboard string from selected block IDs in tap order.
 */
export function buildCombinedClipboardText(
  selectedIds: string[],
  blocks: DemoTextBlock[],
  customOverride?: string | null
): string {
  if (customOverride !== undefined && customOverride !== null) {
    return customOverride;
  }
  const blockMap = new Map(blocks.map((b) => [b.id, b.text]));
  return selectedIds
    .map((id) => blockMap.get(id))
    .filter((text): text is string => Boolean(text))
    .join('\n\n');
}

/**
 * Extracts a clean substring slice from combined text using start/end word indices.
 */
export function trimTextByWordRange(
  text: string,
  startWordIndex: number,
  endWordIndex: number
): string {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) {
    return '';
  }
  const clampedStart = Math.max(0, Math.min(startWordIndex, words.length - 1));
  const clampedEnd = Math.max(clampedStart, Math.min(endWordIndex, words.length - 1));
  return words.slice(clampedStart, clampedEnd + 1).join(' ');
}

/**
 * Extracts smart tokens (URLs, emails, phone numbers, OTP codes, and reference codes)
 * locally from a text block, mirroring CopyCat's offline SmartTextTools utility.
 */
export function extractSmartTokens(text: string): SmartToken[] {
  if (!text || !text.trim()) {
    return [];
  }

  const spans: Array<{ start: number; end: number; token: SmartToken }> = [];
  const overlaps = (start: number, end: number) =>
    spans.some((s) => start < s.end && s.start < end);

  const collect = (
    regex: RegExp,
    type: SmartTokenType,
    label: string,
    cleanValue?: (raw: string) => string
  ) => {
    regex.lastIndex = 0;
    let match: RegExpExecArray | null;
    while ((match = regex.exec(text)) !== null) {
      const raw = match[0];
      const value = cleanValue ? cleanValue(raw) : raw;
      if (!value) continue;
      const start = match.index;
      const end = start + value.length;
      if (overlaps(start, end)) continue;
      spans.push({ start, end, token: { type, label, value } });
    }
  };

  // 1. URLs
  collect(
    /(?:https?:\/\/|www\.)[^\s<>"'[\]()]+/gi,
    'url',
    'URL',
    (raw) => raw.replace(/[.,;:!?]+$/, '')
  );

  // 2. Emails
  collect(
    /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g,
    'email',
    'Email'
  );

  // 3. Structured reference / invoice codes (e.g., INV-2026-8841)
  collect(/\b[A-Z]{2,5}(?:-[A-Z0-9]{2,}){1,3}\b/g, 'code', 'Code');

  // 4. Phone numbers (7-15 digits)
  collect(
    /(?:\+?\d{1,3}[\s.-]?)?(?:\(\d{2,4}\)[\s.-]?|\d{3}[\s.-])\d{3,4}[\s.-]?\d{3,4}/g,
    'phone',
    'Phone',
    (raw) => {
      const trimmed = raw.trim();
      const digits = trimmed.replace(/\D/g, '').length;
      return digits >= 7 && digits <= 15 ? trimmed : '';
    }
  );

  // 5. OTP / verification codes (4-8 digits or 3-3 hyphenated like 849-217)
  collect(/\b\d{3}-\d{3}\b|\b\d{4,8}\b/g, 'otp', 'OTP');

  spans.sort((a, b) => a.start - b.start || a.end - b.end);

  const seen = new Set<string>();
  const result: SmartToken[] = [];
  for (const item of spans) {
    const key = `${item.token.type}|${item.token.value}`;
    if (!seen.has(key)) {
      seen.add(key);
      result.push(item.token);
    }
  }
  return result;
}

/**
 * Trims leading/trailing whitespace and collapses repeated spaces/blank lines,
 * mirroring SmartTextTools.trimAndNormalizeLines().
 */
export function trimAndNormalizeLines(text: string): string {
  if (!text) return '';
  const rawLines = text.replace(/\r\n?/g, '\n').split('\n');
  const out: string[] = [];
  let lastWasEmpty = true;

  for (const line of rawLines) {
    const cleaned = line.trim().replace(/[ \t]+/g, ' ');
    if (!cleaned) {
      if (!lastWasEmpty) {
        out.push('');
        lastWasEmpty = true;
      }
    } else {
      out.push(cleaned);
      lastWasEmpty = false;
    }
  }
  while (out.length > 0 && out[out.length - 1] === '') {
    out.pop();
  }
  return out.join('\n');
}

/**
 * Converts text to Title Case while preserving apostrophes and punctuation,
 * mirroring SmartTextTools.toTitleCase().
 */
export function toTitleCase(text: string): string {
  if (!text) return '';
  let result = '';
  let capitalizeNext = true;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (/\s/.test(ch)) {
      result += ch;
      capitalizeNext = true;
    } else if (/[A-Za-z]/.test(ch)) {
      result += capitalizeNext ? ch.toUpperCase() : ch.toLowerCase();
      capitalizeNext = false;
    } else if (ch === "'" || ch === '\u2019') {
      result += ch;
      capitalizeNext = false;
    } else if (ch === '-' || ch === '/' || ch === '(' || ch === '[' || ch === '"') {
      result += ch;
      capitalizeNext = true;
    } else {
      result += ch;
      capitalizeNext = false;
    }
  }
  return result;
}
