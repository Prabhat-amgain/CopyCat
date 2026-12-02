import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDownToLine,
  ArrowUpToLine,
  BoxSelect,
  Check,
  CircleX,
  Copy,
  FileText,
  Loader2,
  Pencil,
  ScanText,
  X,
} from 'lucide-react';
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
} from '../lib/demoSelection';
import type { DemoTextBlock, ExtractionMode } from '../types/site';

export interface InteractivePhoneDemoProps {
  externalTriggerCount?: number;
}

interface TrailPoint {
  x: number;
  y: number;
}

interface CopyConfirmation {
  label: string;
  text: string;
}

const LONG_PRESS_MS = 420;
const DRAG_SLOP_PX = 8;
const OCR_SCAN_DELAY_MS = 320;
const COPY_CONFIRMATION_MS = 3400;

/**
 * Interactive replica of the real CopyCat v1.0 Android overlay:
 * - Signal Red (#E83330) edge-snapping floating trigger dot that hides during scan
 * - Top-docked (default) / bottom-dockable obsidian pill toolbar (Copy, All, Native/OCR, Clear, Dock, Close)
 * - Status & emerald confirmation pills matching ActionToolbarView
 * - Authentic Android Blue (#2196F3 / #1565C0) highlight bounding boxes with numbered badges & drag sweep
 * - Long-press (or quick-edit) Partial Text Selection modal with SmartTextTools chips & transforms
 */
export function InteractivePhoneDemo({ externalTriggerCount = 0 }: InteractivePhoneDemoProps) {
  const [scanActive, setScanActive] = useState(false);
  const [mode, setMode] = useState<ExtractionMode>('native');
  const [isScanningOcr, setIsScanningOcr] = useState(false);
  const [dockedBottom, setDockedBottom] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [copyConfirmation, setCopyConfirmation] = useState<CopyConfirmation | null>(null);
  const [imgError, setImgError] = useState(false);

  // Partial Text Selection modal state
  const [partialBlock, setPartialBlock] = useState<DemoTextBlock | null>(null);
  const [partialText, setPartialText] = useState('');
  const partialTextareaRef = useRef<HTMLTextAreaElement | null>(null);

  // Drag-sweep selection & luminous finger trail state
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const [trailPoints, setTrailPoints] = useState<TrailPoint[]>([]);
  const pointerStateRef = useRef<{
    active: boolean;
    pointerId: number | null;
    downX: number;
    downY: number;
    downBlockId: string | null;
    isDragging: boolean;
    longPressTriggered: boolean;
    handledPointerUp: boolean;
  }>({
    active: false,
    pointerId: null,
    downX: 0,
    downY: 0,
    downBlockId: null,
    isDragging: false,
    longPressTriggered: false,
    handledPointerUp: false,
  });

  const longPressTimerRef = useRef<number | null>(null);
  const ocrTimerRef = useRef<number | null>(null);
  const confirmTimerRef = useRef<number | null>(null);

  const clearLongPressTimer = useCallback(() => {
    if (longPressTimerRef.current !== null) {
      window.clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearLongPressTimer();
      if (ocrTimerRef.current !== null) window.clearTimeout(ocrTimerRef.current);
      if (confirmTimerRef.current !== null) window.clearTimeout(confirmTimerRef.current);
    };
  }, [clearLongPressTimer]);

  // Trigger scan when Hero "Try Live Demo" button is clicked
  useEffect(() => {
    if (externalTriggerCount > 0) {
      setCopyConfirmation(null);
      setPartialBlock(null);
      setScanActive(true);
    }
  }, [externalTriggerCount]);

  // Pre-select text when Partial Text Selection modal opens (matches PartialTextEditDialog.java)
  useEffect(() => {
    if (partialBlock && partialTextareaRef.current) {
      const el = partialTextareaRef.current;
      el.focus();
      el.setSelectionRange(0, el.value.length);
    }
  }, [partialBlock]);

  const selectableBlocks = useMemo(
    () => siteConfig.demo.blocks.filter((b) => isBlockSelectableInMode(b, mode)),
    [mode]
  );

  const allSelected = useMemo(
    () => areAllSelectableSelected(selectedIds, siteConfig.demo.blocks, mode),
    [selectedIds, mode]
  );

  const combinedClipboardText = useMemo(
    () => buildCombinedClipboardText(selectedIds, siteConfig.demo.blocks),
    [selectedIds]
  );

  const smartTokens = useMemo(() => extractSmartTokens(partialText), [partialText]);

  const writeToClipboard = useCallback(async (text: string) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
    } catch {
      // Clipboard API may be blocked in restricted sandboxes; UI state still confirms copy.
    }
  }, []);

  const showConfirmation = useCallback((label: string, text: string) => {
    if (confirmTimerRef.current !== null) {
      window.clearTimeout(confirmTimerRef.current);
    }
    setCopyConfirmation({ label, text });
    confirmTimerRef.current = window.setTimeout(() => {
      setCopyConfirmation(null);
      confirmTimerRef.current = null;
    }, COPY_CONFIRMATION_MS);
  }, []);

  const handleActivateScan = () => {
    setCopyConfirmation(null);
    setPartialBlock(null);
    setScanActive(true);
  };

  const handleCloseOverlay = () => {
    clearLongPressTimer();
    if (ocrTimerRef.current !== null) {
      window.clearTimeout(ocrTimerRef.current);
      ocrTimerRef.current = null;
    }
    setIsScanningOcr(false);
    setPartialBlock(null);
    setScanActive(false);
    setSelectedIds([]);
    setTrailPoints([]);
  };

  const handleToggleMode = () => {
    if (isScanningOcr) return;
    if (mode === 'native') {
      setIsScanningOcr(true);
      if (ocrTimerRef.current !== null) {
        window.clearTimeout(ocrTimerRef.current);
      }
      ocrTimerRef.current = window.setTimeout(() => {
        setMode('ocr');
        setIsScanningOcr(false);
        ocrTimerRef.current = null;
      }, OCR_SCAN_DELAY_MS);
    } else {
      setMode('native');
      setSelectedIds((prev) =>
        filterSelectionForMode(prev, siteConfig.demo.blocks, 'native')
      );
    }
  };

  const handleSelectAll = () => {
    if (isScanningOcr) return;
    setSelectedIds((prev) => toggleSelectAllForMode(prev, siteConfig.demo.blocks, mode));
  };

  const handleClearSelection = () => {
    if (isScanningOcr) return;
    setSelectedIds([]);
  };

  const handleCopySelectedBlocks = async () => {
    if (!combinedClipboardText || isScanningOcr) return;
    const count = selectedIds.length;
    await writeToClipboard(combinedClipboardText);
    const label = count === 1 ? 'Copied 1 block' : `Copied ${count} blocks`;
    setScanActive(false);
    setSelectedIds([]);
    setPartialBlock(null);
    showConfirmation(label, combinedClipboardText);
  };

  const openPartialEditor = useCallback((block: DemoTextBlock) => {
    setPartialBlock(block);
    setPartialText(block.text);
  }, []);

  const handleCopyFromPartial = async (textToCopy: string) => {
    const cleaned = textToCopy;
    if (!cleaned) return;
    await writeToClipboard(cleaned);
    setPartialBlock(null);
    setScanActive(false);
    setSelectedIds([]);
    showConfirmation('Copied to clipboard', cleaned);
  };

  const getSelectedOrFullPartialText = (): string => {
    const el = partialTextareaRef.current;
    if (!el || !partialText) return partialText;
    const start = Math.min(el.selectionStart ?? 0, el.selectionEnd ?? 0);
    const end = Math.max(el.selectionStart ?? 0, el.selectionEnd ?? 0);
    if (end > start) {
      return partialText.slice(start, end);
    }
    return partialText;
  };

  const applyPartialTransform = (kind: 'trim' | 'title' | 'upper' | 'lower') => {
    const el = partialTextareaRef.current;
    if (kind === 'trim') {
      const normalized = trimAndNormalizeLines(partialText);
      setPartialText(normalized);
      requestAnimationFrame(() => {
        if (partialTextareaRef.current) {
          partialTextareaRef.current.focus();
          partialTextareaRef.current.setSelectionRange(0, normalized.length);
        }
      });
      return;
    }

    const transform = (str: string) => {
      if (kind === 'title') return toTitleCase(str);
      if (kind === 'upper') return str.toUpperCase();
      return str.toLowerCase();
    };

    if (!el || !partialText) return;
    const start = Math.max(0, Math.min(el.selectionStart ?? 0, el.selectionEnd ?? 0));
    const end = Math.min(partialText.length, Math.max(el.selectionStart ?? 0, el.selectionEnd ?? 0));
    const isPartial = end > start && end - start < partialText.length;

    if (isPartial) {
      const transformed = transform(partialText.slice(start, end));
      const next = partialText.slice(0, start) + transformed + partialText.slice(end);
      setPartialText(next);
      requestAnimationFrame(() => {
        if (partialTextareaRef.current) {
          partialTextareaRef.current.focus();
          partialTextareaRef.current.setSelectionRange(start, start + transformed.length);
        }
      });
    } else {
      const transformed = transform(partialText);
      setPartialText(transformed);
      requestAnimationFrame(() => {
        if (partialTextareaRef.current) {
          partialTextareaRef.current.focus();
          partialTextareaRef.current.setSelectionRange(0, transformed.length);
        }
      });
    }
  };

  // Pointer gesture handlers for tap, drag-sweep, and long-press on highlight blocks
  const getRelativePoint = (clientX: number, clientY: number): TrailPoint | null => {
    const rect = viewportRef.current?.getBoundingClientRect();
    if (!rect) return null;
    return { x: clientX - rect.left, y: clientY - rect.top };
  };

  const findSelectableBlockIdAt = (clientX: number, clientY: number): string | null => {
    const el = document.elementFromPoint(clientX, clientY);
    const hit = el?.closest<HTMLElement>('[data-demo-block-id]');
    if (!hit) return null;
    if (hit.dataset.demoSelectable !== 'true') return null;
    return hit.dataset.demoBlockId ?? null;
  };

  const handleBlockPointerDown = (
    e: React.PointerEvent<HTMLButtonElement>,
    block: DemoTextBlock,
    selectable: boolean
  ) => {
    if (!scanActive || !selectable || isScanningOcr || partialBlock) return;
    if (e.button !== 0 && e.pointerType === 'mouse') return;

    clearLongPressTimer();
    pointerStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      downX: e.clientX,
      downY: e.clientY,
      downBlockId: block.id,
      isDragging: false,
      longPressTriggered: false,
      handledPointerUp: false,
    };

    longPressTimerRef.current = window.setTimeout(() => {
      if (pointerStateRef.current.active && !pointerStateRef.current.isDragging) {
        pointerStateRef.current.longPressTriggered = true;
        openPartialEditor(block);
      }
      longPressTimerRef.current = null;
    }, LONG_PRESS_MS);
  };

  const handleViewportPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const ps = pointerStateRef.current;
    if (!ps.active || !scanActive || isScanningOcr || partialBlock) return;
    if (ps.longPressTriggered) return;

    const dx = e.clientX - ps.downX;
    const dy = e.clientY - ps.downY;

    if (!ps.isDragging && dx * dx + dy * dy >= DRAG_SLOP_PX * DRAG_SLOP_PX) {
      ps.isDragging = true;
      clearLongPressTimer();
      if (ps.downBlockId) {
        setSelectedIds((prev) => selectIfUnselected(prev, ps.downBlockId!));
      }
      const startPt = getRelativePoint(ps.downX, ps.downY);
      const curPt = getRelativePoint(e.clientX, e.clientY);
      if (startPt && curPt) {
        setTrailPoints([startPt, curPt]);
      }
    }

    if (ps.isDragging) {
      const curPt = getRelativePoint(e.clientX, e.clientY);
      if (curPt) {
        setTrailPoints((prev) => [...prev.slice(-24), curPt]);
      }
      const hitId = findSelectableBlockIdAt(e.clientX, e.clientY);
      if (hitId) {
        setSelectedIds((prev) => selectIfUnselected(prev, hitId));
      }
    }
  };

  const finishPointerGesture = (shouldToggleOnTap: boolean, blockId: string | null) => {
    const ps = pointerStateRef.current;
    if (!ps.active) return;

    clearLongPressTimer();
    const wasDragging = ps.isDragging;
    const wasLongPress = ps.longPressTriggered;

    ps.active = false;
    ps.pointerId = null;
    ps.isDragging = false;
    ps.longPressTriggered = false;
    ps.handledPointerUp = true;

    if (wasDragging) {
      window.setTimeout(() => setTrailPoints([]), 160);
    } else if (!wasLongPress && shouldToggleOnTap && blockId) {
      setSelectedIds((prev) => toggleBlockSelection(prev, blockId));
    }
  };

  const handleViewportPointerUp = () => {
    const ps = pointerStateRef.current;
    finishPointerGesture(true, ps.downBlockId);
  };

  const handleViewportPointerCancel = () => {
    finishPointerGesture(false, null);
    setTrailPoints([]);
  };

  // Keyboard fallback so Enter/Space on block buttons always toggles selection
  const handleBlockClickFallback = (blockId: string, selectable: boolean) => {
    if (pointerStateRef.current.handledPointerUp) {
      pointerStateRef.current.handledPointerUp = false;
      return;
    }
    if (!scanActive || !selectable || isScanningOcr || partialBlock) return;
    setSelectedIds((prev) => toggleBlockSelection(prev, blockId));
  };

  const hasSelection = selectedIds.length > 0;
  const canInteractToolbar = !isScanningOcr;
  const copyEnabled = canInteractToolbar && hasSelection;
  const clearEnabled = canInteractToolbar && hasSelection;
  const isOcrMode = mode === 'ocr';

  // Status pill content mirroring ActionToolbarView.java
  const statusPillText = isScanningOcr
    ? 'Running on-device OCR…'
    : scanActive && !hasSelection
    ? `${selectableBlocks.length} blocks · Tap or drag to select, hold to edit`
    : null;

  const toolbarPill = (
    <div
      role="toolbar"
      aria-label="CopyCat overlay toolbar"
      className="pointer-events-auto flex max-w-full items-center gap-0.5 overflow-x-auto rounded-full border border-[#232328] bg-[#141417]/95 p-1 shadow-[0_8px_24px_rgba(0,0,0,0.48)] backdrop-blur-md sm:gap-1"
    >
      {/* 1. Copy / Copy (N) */}
      <button
        type="button"
        disabled={!copyEnabled}
        onClick={handleCopySelectedBlocks}
        data-testid="demo-copy-btn"
        aria-label={hasSelection ? `Copy ${selectedIds.length} selected blocks` : 'Copy selected text'}
        className={`inline-flex h-7 min-w-[60px] shrink-0 items-center justify-center gap-1 rounded-full border px-2 text-[10.5px] font-bold whitespace-nowrap tabular-nums transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] sm:h-8 sm:min-w-[66px] sm:px-2.5 sm:text-[11px] ${
          copyEnabled
            ? 'border-[#F07A78]/60 bg-[#E83330] text-white shadow-xs hover:bg-[#D42B28] active:scale-95 cursor-pointer'
            : 'border-white/15 bg-white/10 text-white opacity-45 cursor-not-allowed'
        }`}
      >
        <Copy className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
        <span>{hasSelection ? `Copy (${selectedIds.length})` : 'Copy'}</span>
      </button>

      {/* 2. Select All */}
      <button
        type="button"
        disabled={!canInteractToolbar}
        onClick={handleSelectAll}
        aria-pressed={allSelected}
        aria-label="Select all text blocks"
        className={`inline-flex h-7 shrink-0 items-center justify-center gap-1 rounded-full border px-2 text-[10.5px] font-bold whitespace-nowrap transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] sm:h-8 sm:text-[11px] ${
          allSelected && canInteractToolbar
            ? 'border-[#F07A78]/60 bg-[#E83330] text-white hover:bg-[#D42B28] active:scale-95 cursor-pointer'
            : canInteractToolbar
            ? 'border-white/18 bg-white/12 text-white hover:bg-white/20 active:scale-95 cursor-pointer'
            : 'border-white/15 bg-white/10 text-white opacity-45 cursor-not-allowed'
        }`}
      >
        <BoxSelect className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
        <span>All</span>
      </button>

      {/* 3. Single Native / OCR Mode Toggle */}
      <button
        type="button"
        disabled={!canInteractToolbar}
        onClick={handleToggleMode}
        data-testid="demo-mode-toggle"
        aria-pressed={isOcrMode}
        aria-label="Switch extraction mode between Native and OCR"
        className={`inline-flex h-7 min-w-[54px] shrink-0 items-center justify-center gap-1 rounded-full border px-2 text-[10.5px] font-bold whitespace-nowrap transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] sm:h-8 sm:min-w-[60px] sm:text-[11px] ${
          isOcrMode
            ? 'border-[#F07A78]/60 bg-[#E83330] text-white hover:bg-[#D42B28] active:scale-95 cursor-pointer'
            : 'border-white/18 bg-white/12 text-white hover:bg-white/20 active:scale-95 cursor-pointer'
        } ${!canInteractToolbar ? 'opacity-55 cursor-wait' : ''}`}
      >
        {isOcrMode ? (
          <ScanText className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
        ) : (
          <FileText className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
        )}
        <span>{isOcrMode ? 'OCR' : 'Native'}</span>
      </button>

      {/* 4. Clear Selection */}
      <button
        type="button"
        disabled={!clearEnabled}
        onClick={handleClearSelection}
        aria-label="Clear selection"
        title="Clear selection"
        className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/18 bg-white/12 text-white transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] sm:h-8 sm:w-8 ${
          clearEnabled
            ? 'hover:bg-white/20 active:scale-95 cursor-pointer'
            : 'opacity-38 cursor-not-allowed'
        }`}
      >
        <CircleX className="h-3.5 w-3.5" aria-hidden="true" />
      </button>

      {/* 5. Dock Top / Bottom */}
      <button
        type="button"
        onClick={() => setDockedBottom((prev) => !prev)}
        data-testid="demo-dock-toggle"
        aria-label={dockedBottom ? 'Move toolbar to top' : 'Move toolbar to bottom'}
        title={dockedBottom ? 'Move toolbar to top' : 'Move toolbar to bottom'}
        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/18 bg-white/12 text-white transition-all duration-150 hover:bg-white/20 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] cursor-pointer sm:h-8 sm:w-8"
      >
        {dockedBottom ? (
          <ArrowUpToLine className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <ArrowDownToLine className="h-3.5 w-3.5" aria-hidden="true" />
        )}
      </button>

      {/* 6. Close Overlay */}
      <button
        type="button"
        onClick={handleCloseOverlay}
        data-testid="demo-close-btn"
        aria-label="Close selection overlay"
        title="Close selection overlay"
        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/18 bg-white/12 text-white transition-all duration-150 hover:bg-white/20 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] cursor-pointer sm:h-8 sm:w-8"
      >
        <X className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );

  const statusPill = statusPillText ? (
    <div
      role="status"
      className="pointer-events-none inline-flex max-w-[95%] items-center gap-1.5 rounded-full border border-[#232328] bg-[#141417]/95 px-3 py-1 text-[11px] font-medium text-white/90 shadow-lg backdrop-blur-md"
    >
      {isScanningOcr && (
        <Loader2 className="h-3 w-3 shrink-0 animate-spin text-[#EE7E7B]" aria-hidden="true" />
      )}
      <span className="truncate">{statusPillText}</span>
    </div>
  ) : null;

  const trailPolyline = trailPoints.map((pt) => `${pt.x},${pt.y}`).join(' ');

  return (
    <div id="live-demo" className="relative mx-auto w-full max-w-[360px]">
      {/* Device Bezel */}
      <div className="relative overflow-hidden rounded-[2.25rem] border border-[#262626] bg-[#111111] p-2.5 shadow-xl dark:border-[#2C2C32] dark:bg-[#141417]">
        {/* Android Screen Viewport */}
        <div
          ref={viewportRef}
          data-testid="phone-screen"
          onPointerMove={handleViewportPointerMove}
          onPointerUp={handleViewportPointerUp}
          onPointerCancel={handleViewportPointerCancel}
          className="relative flex h-[620px] flex-col overflow-hidden rounded-[1.75rem] bg-[#F5F5F7] text-[#111111] select-none dark:bg-[#0B0B0D] dark:text-[#F4F4F6]"
        >
          {/* Android Status Bar */}
          <div className="relative z-10 flex items-center justify-between px-5 pt-3 pb-2 text-[11px] font-medium text-[#52525B] dark:text-[#8E8E98]">
            <span className="tabular-nums">9:41</span>
            <div
              className="h-3.5 w-16 rounded-full bg-[#111111] dark:bg-[#1C1C21]"
              aria-hidden="true"
            />
            <span className="tabular-nums">5G · 94%</span>
          </div>

          {/* Underlying App Header */}
          <div className="mx-3 mb-2 flex items-center justify-between border-b border-[#E4E4E8] px-1.5 pb-2 dark:border-[#232328]">
            <span className="text-xs font-semibold text-[#111111] dark:text-[#F4F4F6]">
              {siteConfig.demo.sectionTitle}
            </span>
            <span className="text-[11px] text-[#6E6E77] dark:text-[#8E8E98]">
              {scanActive ? (isOcrMode ? 'OCR active' : 'Native active') : 'Tap floating dot'}
            </span>
          </div>

          {/* Subtle Full-Screen Overlay Scrim (0x26000000 in HighlightOverlayView.java) */}
          {scanActive && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 bg-black/15 transition-opacity duration-150"
            />
          )}

          {/* Simulated Unselectable Android Feed */}
          <div
            className={`relative z-20 flex-1 space-y-2.5 overflow-y-auto px-3 transition-[padding] duration-150 ${
              scanActive && !dockedBottom ? 'pt-14 pb-10' : 'pt-0 pb-20'
            }`}
          >
            {siteConfig.demo.blocks.map((block) => {
              const selectable = isBlockSelectableInMode(block, mode);
              const selectionIndex = selectedIds.indexOf(block.id);
              const isSelected = selectionIndex !== -1;
              const showHighlight = scanActive && selectable;

              return (
                <div
                  key={block.id}
                  className="rounded-xl border border-[#E4E4E8] bg-[#FFFFFF] p-2.5 dark:border-[#232328] dark:bg-[#141417]"
                >
                  {block.kind === 'caption' && (
                    <div className="mb-2 overflow-hidden rounded-lg border border-[#E4E4E8] bg-[#F5F5F7] dark:border-[#232328] dark:bg-[#1C1C21]">
                      {!imgError ? (
                        <img
                          src={siteConfig.demo.photoUrl}
                          alt={siteConfig.demo.photoAlt}
                          referrerPolicy="no-referrer"
                          onError={() => setImgError(true)}
                          draggable={false}
                          className="h-24 w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-24 w-full items-center justify-center bg-[#F5F5F7] text-xs text-[#6E6E77] dark:bg-[#1C1C21] dark:text-[#8E8E98]">
                          Pour-over brew study
                        </div>
                      )}
                    </div>
                  )}

                  <div className="mb-1 flex items-center justify-between gap-2 text-[11px] text-[#6E6E77] dark:text-[#8E8E98]">
                    <span className="truncate font-medium">{block.appHeader}</span>
                    <span className="shrink-0 font-mono text-[10px]">
                      {block.sourceMode === 'ocr' ? 'Image / PDF' : 'Locked View'}
                    </span>
                  </div>

                  {/* Interactive Highlight Bounding Box (exact HighlightOverlayView.java styling) */}
                  <div className="group relative">
                    <button
                      type="button"
                      disabled={!scanActive || !selectable || isScanningOcr}
                      data-demo-block-id={block.id}
                      data-demo-selectable={selectable ? 'true' : 'false'}
                      onPointerDown={(e) => handleBlockPointerDown(e, block, selectable)}
                      onClick={() => handleBlockClickFallback(block.id, selectable)}
                      onContextMenu={(e) => {
                        if (scanActive && selectable) {
                          e.preventDefault();
                          openPartialEditor(block);
                        }
                      }}
                      aria-pressed={isSelected}
                      aria-label={
                        scanActive
                          ? selectable
                            ? `Select ${block.label}: ${block.text}. Hold to open Partial Text Selection.`
                            : `${block.label} requires OCR mode`
                          : `${block.label} (locked until floating dot is tapped)`
                      }
                      className={`relative w-full rounded-[6px] p-2 text-left text-xs leading-snug transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2196F3] ${
                        isSelected
                          ? 'border-2 border-white bg-[#1565C0]/80 text-white shadow-[0_0_0_1px_rgba(21,101,192,0.65)] cursor-pointer touch-none'
                          : showHighlight
                          ? 'border-2 border-[#2196F3] bg-[#2196F3]/30 text-[#111111] hover:bg-[#2196F3]/40 dark:text-white cursor-pointer touch-none'
                          : scanActive && !selectable
                          ? 'border border-dashed border-[#D4D4DC] bg-[#F5F5F7]/75 text-[#8E8E98] dark:border-[#2C2C34] dark:bg-[#0F0F12]/70 dark:text-[#63636D] cursor-not-allowed'
                          : 'border border-transparent bg-[#F5F5F7] text-[#3F3F46] dark:bg-[#1B1B20] dark:text-[#C8C8D0] cursor-default'
                      }`}
                    >
                      <span>{block.text}</span>

                      {/* Top-left Circular Selection Order Badge (#0D47A1 + 1.5px white stroke) */}
                      {isSelected && (
                        <span
                          data-testid={`badge-${block.id}`}
                          className="absolute -top-2.5 -left-2 inline-flex h-5 w-5 items-center justify-center rounded-full border-[1.5px] border-white bg-[#0D47A1] text-[10px] font-bold text-white shadow-sm tabular-nums"
                        >
                          {selectionIndex + 1}
                        </span>
                      )}

                      {scanActive && !selectable && (
                        <span className="mt-1 block text-[10px] font-medium text-[#2196F3] dark:text-[#64B5F6]">
                          Tap OCR in the toolbar to scan image text
                        </span>
                      )}
                    </button>

                    {/* Quick-edit trigger for desktop mouse users (mirrors long-press Partial Text Selection) */}
                    {showHighlight && !partialBlock && (
                      <button
                        type="button"
                        onPointerDown={(e) => e.stopPropagation()}
                        onClick={(e) => {
                          e.stopPropagation();
                          openPartialEditor(block);
                        }}
                        aria-label={`Open Partial Text Selection for ${block.label}`}
                        title="Partial Text Selection (or hold block)"
                        className={`absolute top-1 right-1 z-10 inline-flex items-center gap-0.5 rounded-full border border-white/25 bg-[#141417]/90 px-1.5 py-0.5 text-[9px] font-semibold text-white/90 shadow-xs transition-opacity duration-150 hover:bg-[#E83330] hover:border-[#F07A78]/60 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] cursor-pointer ${
                          isSelected ? 'opacity-90' : 'opacity-0 group-hover:opacity-95'
                        }`}
                      >
                        <Pencil className="h-2.5 w-2.5" aria-hidden="true" />
                        <span>Edit</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Luminous Finger-Sweep Drag Trail (matches HighlightOverlayView.drawSweepTrail) */}
          {trailPoints.length > 1 && (
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-30 h-full w-full"
            >
              <polyline
                points={trailPolyline}
                fill="none"
                stroke="rgba(100, 181, 246, 0.35)"
                strokeWidth="12"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <polyline
                points={trailPolyline}
                fill="none"
                stroke="rgba(255, 255, 255, 0.88)"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}

          {/* Real Floating Action Toolbar + Status Pill (TOP by default, dockable to BOTTOM) */}
          {scanActive && !partialBlock && (
            <div
              className={`pointer-events-none absolute inset-x-2 z-30 flex flex-col items-center gap-1.5 transition-all duration-200 ${
                dockedBottom ? 'bottom-4' : 'top-9'
              }`}
            >
              {dockedBottom ? (
                <>
                  {statusPill}
                  {toolbarPill}
                </>
              ) : (
                <>
                  {toolbarPill}
                  {statusPill}
                </>
              )}
            </div>
          )}

          {/* Real CopyCat v1.0 Signal Red Floating Trigger Dot (hides while scan overlay is open) */}
          <button
            type="button"
            onClick={handleActivateScan}
            data-testid="copycat-floating-dot"
            aria-label="Activate CopyCat text scan"
            aria-hidden={scanActive}
            tabIndex={scanActive ? -1 : 0}
            className={`group absolute right-1.5 top-[44%] z-30 flex h-11 w-11 items-center justify-center rounded-full bg-[#E83330] text-white shadow-[0_6px_18px_rgba(0,0,0,0.38)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] focus-visible:ring-offset-2 cursor-pointer ${
              scanActive
                ? 'pointer-events-none scale-75 opacity-0'
                : 'opacity-85 hover:scale-105 hover:opacity-100 active:scale-90'
            }`}
          >
            {/* Subtle idle pulse ring */}
            {!scanActive && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full bg-[#E83330]/40 animate-ping motion-reduce:hidden"
                style={{ animationDuration: '2.4s' }}
              />
            )}
            {/* Crisp white outer ring matching FloatingDotView.java */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full border-[1.6px] border-white/85"
            />
            {/* Subtle inner ring matching FloatingDotView.java */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-[3.5px] rounded-full border border-white/30"
            />
            <Copy className="relative h-4 w-4 text-white" aria-hidden="true" />
          </button>

          {/* Real Partial Text Selection Modal (matches PartialTextEditDialog.java & dialog_partial_edit.xml) */}
          {partialBlock && (
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="partial-edit-title"
              data-testid="partial-edit-modal"
              onClick={() => setPartialBlock(null)}
              className="absolute inset-0 z-40 flex items-center justify-center bg-black/60 p-3.5 backdrop-blur-[1px]"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="w-full rounded-[16px] border border-[#232328] bg-[#141417]/98 p-3.5 text-white shadow-2xl"
              >
                <h3
                  id="partial-edit-title"
                  className="text-[15px] font-bold tracking-[-0.01em] text-white"
                >
                  Partial Text Selection
                </h3>
                <p className="mt-0.5 text-[11px] leading-snug text-white/70">
                  Tap a smart chip or drag handles to refine before copying.
                </p>

                {/* Offline SmartTextTools Detected Token Chips */}
                {smartTokens.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {smartTokens.map((token) => (
                      <button
                        key={`${token.type}-${token.value}`}
                        type="button"
                        onClick={() => handleCopyFromPartial(token.value)}
                        className="inline-flex max-w-full items-center gap-1 rounded-full border border-[#F07A78]/55 bg-[#E83330]/22 px-2.5 py-1 text-[11px] font-medium text-white transition-colors hover:bg-[#E83330]/40 active:scale-95 cursor-pointer"
                      >
                        <span className="truncate">
                          {token.label}: {token.value}
                        </span>
                      </button>
                    ))}
                  </div>
                )}

                {/* Editable Multiline Substring Box */}
                <textarea
                  ref={partialTextareaRef}
                  value={partialText}
                  onChange={(e) => setPartialText(e.target.value)}
                  rows={3}
                  aria-label="Extracted text"
                  placeholder="Extracted text"
                  className="mt-2.5 w-full resize-none rounded-[12px] border-[1.5px] border-[#E83330]/45 bg-[#0E131D] p-2.5 text-[13px] leading-relaxed text-white placeholder:text-white/40 selection:bg-[#E83330]/50 focus:border-[#E83330] focus:outline-none select-text"
                />

                {/* 4 Real Text Transform Chips */}
                <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                  {(
                    [
                      { id: 'trim', label: 'Trim' },
                      { id: 'title', label: 'Title Case' },
                      { id: 'upper', label: 'UPPER' },
                      { id: 'lower', label: 'lower' },
                    ] as const
                  ).map((chip) => (
                    <button
                      key={chip.id}
                      type="button"
                      onClick={() => applyPartialTransform(chip.id)}
                      className="rounded-full border border-white/18 bg-white/12 px-2.5 py-1 text-[11px] font-bold text-white/90 transition-colors hover:bg-white/20 active:scale-95 cursor-pointer"
                    >
                      {chip.label}
                    </button>
                  ))}
                </div>

                {/* 3 Real Footer Action Buttons */}
                <div className="mt-3.5 flex items-center justify-end gap-1.5">
                  <button
                    type="button"
                    onClick={() => setPartialBlock(null)}
                    className="rounded-full border border-white/18 bg-white/12 px-3 py-1.5 text-[11.5px] font-bold text-white/85 transition-colors hover:bg-white/20 active:scale-95 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopyFromPartial(partialText)}
                    className="rounded-full border border-white/18 bg-white/12 px-3 py-1.5 text-[11.5px] font-bold text-white transition-colors hover:bg-white/20 active:scale-95 cursor-pointer"
                  >
                    Copy All
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopyFromPartial(getSelectedOrFullPartialText())}
                    className="rounded-full border border-[#F07A78]/60 bg-[#E83330] px-3.5 py-1.5 text-[11.5px] font-bold text-white transition-colors hover:bg-[#D42B28] active:scale-95 cursor-pointer"
                  >
                    Copy Selected
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Real Emerald Copy Confirmation Pill (matches bg_overlay_status_confirmed.xml) */}
          {copyConfirmation && !scanActive && (
            <div
              role="status"
              data-testid="copy-toast"
              className="absolute inset-x-3 top-11 z-30 flex flex-col items-center gap-1"
            >
              <div className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-[#34D399]/40 bg-[#0F3B2E]/95 px-3.5 py-1.5 text-xs font-semibold text-white shadow-lg backdrop-blur-md">
                <Check className="h-3.5 w-3.5 shrink-0 text-[#34D399]" aria-hidden="true" />
                <span>{copyConfirmation.label}</span>
              </div>
              <p className="max-w-[92%] truncate rounded-full border border-[#232328] bg-[#141417]/90 px-3 py-0.5 font-mono text-[10px] text-white/80 shadow-md">
                {copyConfirmation.text}
              </p>
            </div>
          )}

          {/* Subtle Android Gesture Navigation Pill */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-1.5 z-10 flex justify-center"
          >
            <div className="h-1 w-24 rounded-full bg-[#111111]/20 dark:bg-white/20" />
          </div>
        </div>
      </div>

      <p className="mt-3 text-center text-xs text-[#52525B] dark:text-[#A1A1AA]">
        {siteConfig.demo.hintText}
      </p>
    </div>
  );
}
