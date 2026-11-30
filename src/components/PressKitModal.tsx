import React, { useEffect, useState } from 'react';
import { Check, Copy, Download, Mail } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import pressNativeOverlayUrl from '../assets/images/press_native_overlay_1796031504388.jpg';
import { Modal } from './ui/Modal';

export interface PressKitModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface BrandAssetItem {
  id: string;
  title: string;
  formatLabel: string;
  previewSrc: string;
  previewAlt: string;
  downloadName: string;
  surfaceClass: string;
  imageClass: string;
}

interface ScreenshotAssetItem {
  id: string;
  title: string;
  caption: string;
  src: string;
  alt: string;
  downloadName: string;
}

const BRAND_ASSETS: BrandAssetItem[] = [
  {
    id: 'app-icon-svg',
    title: 'App Icon (Vector)',
    formatLabel: 'SVG · Scalable',
    previewSrc: '/favicon.svg',
    previewAlt: 'CopyCat square geometric cat-head app icon with Signal Red dot',
    downloadName: 'copycat-app-icon.svg',
    surfaceClass: 'bg-[#F7F7F8] dark:bg-[#0F0F10]',
    imageClass: 'h-20 w-20 object-contain',
  },
  {
    id: 'brand-lockup-png',
    title: 'Primary Brand Lockup',
    formatLabel: 'PNG · 1024×1024',
    previewSrc: '/assets/aistudio/image_5962eaca.png',
    previewAlt: 'CopyCat horizontal logo lockup with geometric cat emblem and wordmark',
    downloadName: 'copycat-brand-lockup.png',
    surfaceClass: 'bg-[#FFFFFF] dark:bg-[#FFFFFF]',
    imageClass: 'h-24 w-auto object-contain',
  },
];

const PRESS_SCREENSHOTS: ScreenshotAssetItem[] = [
  {
    id: 'native-selection',
    title: 'Native Multi-Block',
    caption: 'Ordered 1 & 2 block capture',
    src: '/assets/press/copycat-native-selection.png',
    alt: 'CopyCat Native UI overlay selecting social caption block 1 and SMS code block 2',
    downloadName: 'copycat-native-selection.png',
  },
  {
    id: 'ocr-trim',
    title: 'OCR & Word Trimmer',
    caption: 'Dark mode image scan drawer',
    src: '/assets/press/copycat-ocr-trim.png',
    alt: 'CopyCat dark mode OCR Scan selecting embedded recipe text with word-boundary trimmer open',
    downloadName: 'copycat-ocr-trim.png',
  },
  {
    id: 'android-overlay',
    title: 'Android Screen Overlay',
    caption: 'Floating trigger & selection UI',
    src: pressNativeOverlayUrl,
    alt: 'Android dark-mode screen showing CopyCat numbered blue text overlays over recipe and SMS verification code',
    downloadName: 'copycat-android-overlay.jpg',
  },
];

async function writeToClipboard(text: string): Promise<void> {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand('copy');
  document.body.removeChild(textarea);
}

export function PressKitModal({ isOpen, onClose }: PressKitModalProps) {
  const [copiedBio, setCopiedBio] = useState(false);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setCopiedBio(false);
      setCopiedHex(null);
    }
  }, [isOpen]);

  const handleCopyBio = async () => {
    try {
      await writeToClipboard(siteConfig.pressKit.boilerplate);
      setCopiedBio(true);
      window.setTimeout(() => setCopiedBio(false), 2000);
    } catch {
      // Clipboard may be restricted in sandboxed browsers
    }
  };

  const handleCopyHex = async (hex: string) => {
    try {
      await writeToClipboard(hex);
      setCopiedHex(hex);
      window.setTimeout(() => {
        setCopiedHex((prev) => (prev === hex ? null : prev));
      }, 1800);
    } catch {
      // Clipboard may be restricted in sandboxed browsers
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={siteConfig.pressKit.title}
      subtitle={siteConfig.pressKit.subtitle}
      maxWidthClass="max-w-3xl"
    >
      <div className="space-y-8">
        {/* Boilerplate & Fact Sheet */}
        <section aria-labelledby="press-overview-heading">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3
              id="press-overview-heading"
              className="font-display text-sm font-semibold text-[#111111] dark:text-[#FAFAFA]"
            >
              Product Overview
            </h3>
            <button
              type="button"
              onClick={handleCopyBio}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#EAEAEA] bg-[#FFFFFF] px-2.5 py-1.5 text-xs font-medium text-[#111111] transition-colors hover:bg-[#F7F7F8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] dark:border-[#262626] dark:bg-[#1A1A1A] dark:text-[#FAFAFA] dark:hover:bg-[#222222] cursor-pointer"
            >
              {copiedBio ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Bio</span>
                </>
              )}
            </button>
          </div>

          <p className="mt-2.5 rounded-lg border border-[#EAEAEA] bg-[#F7F7F8] p-4 text-[13px] leading-[1.65] text-[#111111] dark:border-[#262626] dark:bg-[#0F0F10] dark:text-[#E4E4E7]">
            {siteConfig.pressKit.boilerplate}
          </p>

          <dl className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {siteConfig.pressKit.fastFacts.map((fact) => (
              <div
                key={fact.label}
                className="rounded-md border border-[#EAEAEA] bg-[#FFFFFF] px-3.5 py-2.5 dark:border-[#262626] dark:bg-[#111111]"
              >
                <dt className="text-[11px] font-medium text-[#52525B] dark:text-[#A1A1AA]">
                  {fact.label}
                </dt>
                <dd className="mt-0.5 text-xs font-semibold text-[#111111] dark:text-[#FAFAFA]">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Brand Icons & Lockup */}
        <section aria-labelledby="press-icons-heading">
          <h3
            id="press-icons-heading"
            className="font-display text-sm font-semibold text-[#111111] dark:text-[#FAFAFA]"
          >
            App Icons & Brand Marks
          </h3>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            {BRAND_ASSETS.map((asset) => (
              <div
                key={asset.id}
                className="flex flex-col overflow-hidden rounded-lg border border-[#EAEAEA] bg-[#FFFFFF] dark:border-[#262626] dark:bg-[#111111]"
              >
                <div
                  className={`flex h-36 items-center justify-center border-b border-[#EAEAEA] p-4 dark:border-[#262626] ${asset.surfaceClass}`}
                >
                  <img
                    src={asset.previewSrc}
                    alt={asset.previewAlt}
                    referrerPolicy="no-referrer"
                    className={asset.imageClass}
                  />
                </div>
                <div className="flex items-center justify-between gap-3 px-4 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-[#111111] dark:text-[#FAFAFA]">
                      {asset.title}
                    </p>
                    <p className="font-mono text-[11px] text-[#52525B] dark:text-[#A1A1AA]">
                      {asset.formatLabel}
                    </p>
                  </div>
                  <a
                    href={asset.previewSrc}
                    download={asset.downloadName}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-[#111111] px-3 py-1.5 text-xs font-medium text-[#FFFFFF] transition-colors hover:bg-[#27272A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] dark:bg-[#FAFAFA] dark:text-[#111111] dark:hover:bg-[#E4E4E7]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Launch Screenshots */}
        <section aria-labelledby="press-screenshots-heading">
          <h3
            id="press-screenshots-heading"
            className="font-display text-sm font-semibold text-[#111111] dark:text-[#FAFAFA]"
          >
            App Screenshots
          </h3>
          <div className="mt-3 grid gap-4 sm:grid-cols-3">
            {PRESS_SCREENSHOTS.map((shot) => (
              <div
                key={shot.id}
                className="flex flex-col overflow-hidden rounded-lg border border-[#EAEAEA] bg-[#FFFFFF] dark:border-[#262626] dark:bg-[#111111]"
              >
                <div className="aspect-[9/16] w-full overflow-hidden border-b border-[#EAEAEA] bg-[#0B1120] dark:border-[#262626]">
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between gap-3 p-3.5">
                  <div>
                    <p className="text-xs font-semibold text-[#111111] dark:text-[#FAFAFA]">
                      {shot.title}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#52525B] dark:text-[#A1A1AA]">
                      {shot.caption}
                    </p>
                  </div>
                  <a
                    href={shot.src}
                    download={shot.downloadName}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-[#EAEAEA] bg-[#F7F7F8] px-3 py-1.5 text-xs font-medium text-[#111111] transition-colors hover:bg-[#EFEFF1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] dark:border-[#262626] dark:bg-[#1A1A1A] dark:text-[#FAFAFA] dark:hover:bg-[#222222]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Save Image</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Brand Palette */}
        <section aria-labelledby="press-palette-heading">
          <h3
            id="press-palette-heading"
            className="font-display text-sm font-semibold text-[#111111] dark:text-[#FAFAFA]"
          >
            Brand Colors
          </h3>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {siteConfig.pressKit.palette.map((swatch) => {
              const isCopied = copiedHex === swatch.hex;
              return (
                <button
                  key={swatch.hex}
                  type="button"
                  onClick={() => handleCopyHex(swatch.hex)}
                  aria-label={`Copy ${swatch.name} hex ${swatch.hex}`}
                  className="group flex flex-col overflow-hidden rounded-lg border border-[#EAEAEA] bg-[#FFFFFF] text-left transition-colors hover:border-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] dark:border-[#262626] dark:bg-[#111111] dark:hover:border-[#52525B] cursor-pointer"
                >
                  <span
                    className="h-12 w-full border-b border-[#EAEAEA] dark:border-[#262626]"
                    style={{ backgroundColor: swatch.hex }}
                    aria-hidden="true"
                  />
                  <div className="p-2.5">
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-mono text-xs font-semibold text-[#111111] dark:text-[#FAFAFA]">
                        {isCopied ? 'Copied' : swatch.hex}
                      </span>
                      {isCopied ? (
                        <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <Copy className="h-3 w-3 text-[#52525B] opacity-70 group-hover:opacity-100 dark:text-[#A1A1AA]" />
                      )}
                    </div>
                    <p className="mt-0.5 text-[11px] font-medium text-[#111111] dark:text-[#E4E4E7]">
                      {swatch.name}
                    </p>
                    <p className="text-[10px] text-[#52525B] dark:text-[#A1A1AA]">
                      {swatch.role}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Press Contact Footer */}
        <div className="flex flex-col gap-3 rounded-lg border border-[#EAEAEA] bg-[#F7F7F8] p-4 sm:flex-row sm:items-center sm:justify-between dark:border-[#262626] dark:bg-[#0F0F10]">
          <div>
            <p className="text-xs font-semibold text-[#111111] dark:text-[#FAFAFA]">
              Reviewing CopyCat or need early test builds?
            </p>
            <p className="mt-0.5 text-xs text-[#52525B] dark:text-[#A1A1AA]">
              Reach out directly for reviewer walkthroughs or press quotes.
            </p>
          </div>
          <a
            href={`mailto:${siteConfig.pressKit.pressEmail}?subject=${encodeURIComponent(
              'CopyCat Press Inquiry'
            )}`}
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-md bg-[#E83330] px-3.5 py-2 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#D12724] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330]"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{siteConfig.pressKit.pressEmail}</span>
          </a>
        </div>
      </div>
    </Modal>
  );
}
