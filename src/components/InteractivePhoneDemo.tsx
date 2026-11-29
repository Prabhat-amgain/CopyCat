import React, { useEffect, useMemo, useState } from 'react';
import { Check, Copy, RotateCcw, ScanText, Scissors, Sparkles } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import {
  buildCombinedClipboardText,
  filterSelectionForMode,
  isBlockSelectableInMode,
  toggleBlockSelection,
  trimTextByWordRange,
} from '../lib/demoSelection';
import type { ExtractionMode } from '../types/site';

export interface InteractivePhoneDemoProps {
  externalTriggerCount?: number;
}

/**
 * Intentionally retains authentic Android Blue (#2196F3 / #4D2196F3 / #801565C0)
 * highlight overlays and in-phone controls so the live product demo pops cleanly
 * against the monochrome + Signal Red website.
 */
export function InteractivePhoneDemo({ externalTriggerCount = 0 }: InteractivePhoneDemoProps) {
  const [scanActive, setScanActive] = useState(false);
  const [mode, setMode] = useState<ExtractionMode>('native');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [trimOpen, setTrimOpen] = useState(false);
  const [trimStart, setTrimStart] = useState(0);
  const [trimEnd, setTrimEnd] = useState(999);
  const [copiedBanner, setCopiedBanner] = useState<string | null>(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (externalTriggerCount > 0) {
      setScanActive(true);
      setCopiedBanner(null);
    }
  }, [externalTriggerCount]);

  const rawCombinedText = useMemo(
    () => buildCombinedClipboardText(selectedIds, siteConfig.demo.blocks),
    [selectedIds]
  );

  const words = useMemo(
    () => rawCombinedText.trim().split(/\s+/).filter(Boolean),
    [rawCombinedText]
  );

  useEffect(() => {
    setTrimStart(0);
    setTrimEnd(Math.max(0, words.length - 1));
  }, [rawCombinedText, words.length]);

  const finalClipboardText = useMemo(() => {
    if (!trimOpen || words.length === 0) {
      return rawCombinedText;
    }
    return trimTextByWordRange(rawCombinedText, trimStart, trimEnd);
  }, [rawCombinedText, trimOpen, trimStart, trimEnd, words.length]);

  const handleToggleDot = () => {
    setCopiedBanner(null);
    setScanActive((prev) => {
      if (prev) {
        setSelectedIds([]);
        setTrimOpen(false);
      }
      return !prev;
    });
  };

  const handleModeSwitch = (nextMode: ExtractionMode) => {
    setMode(nextMode);
    setSelectedIds((prev) =>
      filterSelectionForMode(prev, siteConfig.demo.blocks, nextMode)
    );
  };

  const handleBlockClick = (blockId: string, selectable: boolean) => {
    if (!scanActive || !selectable) return;
    setCopiedBanner(null);
    setSelectedIds((prev) => toggleBlockSelection(prev, blockId));
  };

  const handleCopy = async () => {
    if (!finalClipboardText) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(finalClipboardText);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = finalClipboardText;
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

    setCopiedBanner(finalClipboardText);
    setScanActive(false);
    setSelectedIds([]);
    setTrimOpen(false);
  };

  return (
    <div id="live-demo" className="relative mx-auto w-full max-w-[360px]">
      {/* Device Bezel */}
      <div className="relative overflow-hidden rounded-[2.25rem] border border-[#262626] bg-[#111111] p-2.5 shadow-lg dark:border-[#333333] dark:bg-[#141414]">
        {/* Android Screen Viewport */}
        <div
          data-testid="phone-screen"
          className="relative flex h-[620px] flex-col overflow-hidden rounded-[1.75rem] bg-[#FAFAFA] text-[#111111] dark:bg-[#0B1120] dark:text-slate-100"
        >
          {/* Android Status Bar */}
          <div className="flex items-center justify-between px-5 pt-3 pb-2 text-[11px] font-medium text-slate-500 dark:text-slate-400">
            <span className="tabular-nums">9:41</span>
            <div className="h-3.5 w-16 rounded-full bg-[#111111] dark:bg-slate-800" aria-hidden="true" />
            <span className="tabular-nums">5G · 94%</span>
          </div>

          {/* Simulator Overlay Header when Scan is Active (Blue product accents preserved) */}
          {scanActive ? (
            <div className="mx-3 mb-2 flex items-center justify-between gap-2 rounded-lg border border-[#2196F3]/50 bg-[#2196F3]/12 px-2.5 py-1.5">
              <div
                role="tablist"
                aria-label="Extraction mode"
                className="flex items-center gap-1 rounded-md bg-white/90 p-0.5 dark:bg-slate-900/90"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'native'}
                  onClick={() => handleModeSwitch('native')}
                  className={`rounded-sm px-2 py-1 text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    mode === 'native'
                      ? 'bg-[#1976D2] text-white dark:bg-[#2196F3] dark:text-[#0B1120]'
                      : 'text-slate-600 hover:text-[#111111] dark:text-slate-300'
                  }`}
                >
                  Native UI
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'ocr'}
                  onClick={() => handleModeSwitch('ocr')}
                  className={`inline-flex items-center gap-1 rounded-sm px-2 py-1 text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    mode === 'ocr'
                      ? 'bg-[#1976D2] text-white dark:bg-[#2196F3] dark:text-[#0B1120]'
                      : 'text-slate-600 hover:text-[#111111] dark:text-slate-300'
                  }`}
                >
                  <ScanText className="h-3 w-3" />
                  OCR Scan
                </button>
              </div>
              <span className="text-[11px] font-semibold text-[#1565C0] dark:text-[#60A5FA] tabular-nums">
                {selectedIds.length} selected
              </span>
            </div>
          ) : (
            <div className="mx-3 mb-2 flex items-center justify-between border-b border-slate-200 px-1.5 pb-2 dark:border-slate-800">
              <span className="text-xs font-semibold text-[#111111] dark:text-slate-100">
                {siteConfig.demo.sectionTitle}
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                Tap blue dot
              </span>
            </div>
          )}

          {/* Simulated Unselectable Android Feed */}
          <div className="flex-1 space-y-2.5 overflow-y-auto px-3 pb-20">
            {siteConfig.demo.blocks.map((block) => {
              const selectable = isBlockSelectableInMode(block, mode);
              const selectionIndex = selectedIds.indexOf(block.id);
              const isSelected = selectionIndex !== -1;
              const showHighlight = scanActive && selectable;

              return (
                <div
                  key={block.id}
                  className="rounded-lg border border-slate-200 bg-white p-2.5 dark:border-slate-800 dark:bg-[#111827]"
                >
                  {block.kind === 'caption' && (
                    <div className="mb-2 overflow-hidden rounded-md border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-800">
                      {!imgError ? (
                        <img
                          src={siteConfig.demo.photoUrl}
                          alt={siteConfig.demo.photoAlt}
                          referrerPolicy="no-referrer"
                          onError={() => setImgError(true)}
                          className="h-24 w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-24 w-full items-center justify-center bg-slate-100 text-xs text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                          Pour-over brew study
                        </div>
                      )}
                    </div>
                  )}

                  <div className="mb-1 flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                    <span className="font-medium truncate">{block.appHeader}</span>
                    <span className="shrink-0 font-mono text-[10px]">
                      {block.sourceMode === 'ocr' ? 'Image/PDF' : 'Locked View'}
                    </span>
                  </div>

                  {/* Interactive Selectable Text Overlay (Blue Android overlay preserved) */}
                  <button
                    type="button"
                    disabled={!scanActive || !selectable}
                    onClick={() => handleBlockClick(block.id, selectable)}
                    aria-pressed={isSelected}
                    aria-label={
                      scanActive
                        ? selectable
                          ? `Select ${block.label}: ${block.text}`
                          : `${block.label} requires OCR Scan mode`
                        : `${block.label} (locked until blue dot is tapped)`
                    }
                    className={`relative w-full rounded-md p-2 text-left text-xs leading-snug transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2196F3] ${
                      isSelected
                        ? 'border-2 border-[#2196F3] bg-[#1565C0]/80 text-white cursor-pointer'
                        : showHighlight
                        ? 'border border-[#2196F3] bg-[#2196F3]/30 text-[#0F172A] hover:bg-[#2196F3]/40 dark:text-white cursor-pointer'
                        : scanActive && !selectable
                        ? 'border border-dashed border-slate-300 bg-slate-50/70 text-slate-400 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-500 cursor-not-allowed'
                        : 'select-none border border-transparent bg-slate-50 text-slate-700 dark:bg-slate-800/60 dark:text-slate-300 cursor-default'
                    }`}
                  >
                    <span>{block.text}</span>

                    {isSelected && (
                      <span
                        data-testid={`badge-${block.id}`}
                        className="absolute -top-2 -right-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#2196F3] text-[11px] font-bold text-white shadow-xs tabular-nums"
                      >
                        {selectionIndex + 1}
                      </span>
                    )}

                    {scanActive && !selectable && (
                      <span className="mt-1 block text-[10px] font-medium text-[#1565C0] dark:text-[#60A5FA]">
                        Switch to OCR Scan above to select image text
                      </span>
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Floating Edge-Snapping Blue Dot positioned on photo edge clear of all text */}
          <button
            type="button"
            onClick={handleToggleDot}
            data-testid="copycat-floating-dot"
            aria-label={scanActive ? 'Close CopyCat scan overlay' : 'Activate CopyCat text scan'}
            aria-pressed={scanActive}
            className={`absolute right-2 top-[116px] z-20 flex h-11 w-11 items-center justify-center rounded-full border-2 shadow-lg transition-transform duration-150 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2196F3] focus-visible:ring-offset-2 cursor-pointer ${
              scanActive
                ? 'border-white bg-[#0F172A] text-white dark:border-slate-800 dark:bg-white dark:text-[#0F172A]'
                : 'border-white/90 bg-[#2196F3] text-white dark:border-slate-900'
            }`}
          >
            {scanActive ? (
              <RotateCcw className="h-5 w-5" />
            ) : (
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            )}
          </button>

          {/* Bottom Selection Action Bar / Clipboard Toast */}
          {scanActive && selectedIds.length > 0 && (
            <div className="absolute inset-x-3 bottom-3 z-20 rounded-lg border border-slate-200 bg-white p-3 shadow-lg dark:border-slate-700 dark:bg-[#111827]">
              {trimOpen && words.length > 1 && (
                <div className="mb-2.5 space-y-1.5 border-b border-slate-200 pb-2.5 dark:border-slate-800">
                  <div className="flex items-center justify-between text-[11px] text-slate-600 dark:text-slate-300">
                    <span className="font-medium">Substring Trim</span>
                    <span className="font-mono text-[10px] tabular-nums">
                      Words {trimStart + 1}–{Math.min(trimEnd + 1, words.length)} of {words.length}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <label className="text-[10px] text-slate-500 dark:text-slate-400">
                      Start
                      <input
                        type="range"
                        min={0}
                        max={Math.max(0, words.length - 1)}
                        value={trimStart}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setTrimStart(Math.min(val, trimEnd));
                        }}
                        className="mt-1 w-full accent-[#2196F3]"
                      />
                    </label>
                    <label className="text-[10px] text-slate-500 dark:text-slate-400">
                      End
                      <input
                        type="range"
                        min={0}
                        max={Math.max(0, words.length - 1)}
                        value={Math.min(trimEnd, words.length - 1)}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setTrimEnd(Math.max(val, trimStart));
                        }}
                        className="mt-1 w-full accent-[#2196F3]"
                      />
                    </label>
                  </div>
                </div>
              )}

              <p
                data-testid="selected-preview"
                className="mb-2.5 line-clamp-2 rounded-md bg-slate-50 px-2 py-1.5 font-mono text-[11px] text-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {finalClipboardText}
              </p>

              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setTrimOpen((prev) => !prev)}
                    className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      trimOpen
                        ? 'border-[#2196F3] bg-[#2196F3]/15 text-[#1565C0] dark:text-[#60A5FA]'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Scissors className="h-3.5 w-3.5" />
                    Trim
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedIds([]);
                      setTrimOpen(false);
                    }}
                    className="rounded-md px-2.5 py-1.5 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white cursor-pointer"
                  >
                    Clear
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleCopy}
                  data-testid="demo-copy-btn"
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#1976D2] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#1565C0] dark:bg-[#2196F3] dark:text-[#0B1120] cursor-pointer"
                >
                  <Copy className="h-3.5 w-3.5" />
                  Copy
                </button>
              </div>
            </div>
          )}

          {copiedBanner && (
            <div
              role="status"
              data-testid="copy-toast"
              className="absolute inset-x-3 bottom-3 z-20 flex items-start gap-2.5 rounded-lg border border-emerald-600/30 bg-emerald-50 p-3 text-xs text-emerald-950 shadow-md dark:border-emerald-500/30 dark:bg-emerald-950/90 dark:text-emerald-100"
            >
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" />
              <div className="min-w-0 flex-1">
                <p className="font-semibold">Copied to clipboard</p>
                <p className="mt-0.5 truncate font-mono text-[11px] opacity-85">
                  {copiedBanner}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      <p className="mt-3 text-center text-xs text-[#52525B] dark:text-[#A1A1AA]">
        {siteConfig.demo.hintText}
      </p>
    </div>
  );
}
