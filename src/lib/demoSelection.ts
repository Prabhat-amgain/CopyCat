import type { DemoTextBlock, ExtractionMode } from '../types/site';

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
