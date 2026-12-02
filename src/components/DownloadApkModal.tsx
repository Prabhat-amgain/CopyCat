import React from 'react';
import { ArrowRight, ArrowUpRight, BookOpen, Mail } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { trackGoogleFormRedirect } from '../lib/analytics';
import { Modal } from './ui/Modal';
import { WaitlistForm } from './WaitlistForm';

export interface DownloadApkModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenGuide?: () => void;
}

const sideloadSteps = [
  {
    step: '01',
    title: 'Install the signed APK',
    detail: 'Open the direct APK on Android 8.0-15+ once release builds go live.',
  },
  {
    step: '02',
    title: 'Allow restricted settings',
    detail:
      'On Android 13+, open Settings → Apps → CopyCat → top-right menu → Allow restricted settings.',
  },
  {
    step: '03',
    title: 'Enable Accessibility & overlay',
    detail: 'Turn on CopyCat in Accessibility to wake the floating dot over any app.',
  },
];

export function DownloadApkModal({
  isOpen,
  onClose,
  onOpenGuide,
}: DownloadApkModalProps) {
  const contactEmail = siteConfig.brand.contactEmail;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`${siteConfig.brand.name} APK: Coming Soon`}
      subtitle={`${siteConfig.product.minAndroidVersion} · ${siteConfig.product.apkFileSize} · Zero Internet Permission`}
    >
      <div className="space-y-6">
        <p className="text-[15px] leading-[1.65] text-[#52525B] dark:text-[#A1A1AA]">
          We&apos;re finishing the first signed Free Core APK build. Join our early-access
          form below to get notified the moment the installer drops. No trackers, zero ads.
        </p>

        {/* Compact 3-Step Sideload Preparation Guide */}
        <div className="rounded-md border border-[#EAEAEA] bg-[#F7F7F8] p-4 sm:p-5 dark:border-[#262626] dark:bg-[#0A0A0A]">
          <p className="text-xs font-semibold tracking-wide text-[#111111] dark:text-[#FAFAFA]">
            How sideloading will work on Android 13-15+
          </p>
          <ol className="mt-3.5 space-y-3">
            {sideloadSteps.map((item) => (
              <li key={item.step} className="flex items-start gap-3">
                <span className="font-mono text-xs font-semibold text-[#E83330] tabular-nums pt-0.5">
                  {item.step}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#111111] dark:text-[#FAFAFA]">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                    {item.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          {onOpenGuide && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenGuide();
              }}
              className="mt-4 inline-flex items-center gap-1.5 rounded-xs text-xs font-semibold text-[#E83330] transition-colors hover:text-[#C82320] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] cursor-pointer"
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Read full User Guide &amp; Xiaomi/OEM keep-alive tips</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Live Early Access Waitlist & Support Handoff */}
        <div className="space-y-3 pt-1">
          <WaitlistForm
            source="download_modal"
            inputId="modal-waitlist-email"
            ctaLabel="Notify Me"
            compact
          />

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs">
            <a
              href={siteConfig.contact.googleFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackGoogleFormRedirect({
                  formType: 'contact',
                  source: 'apk_coming_soon_modal',
                  url: siteConfig.contact.googleFormUrl,
                })
              }
              className="inline-flex items-center gap-1 font-medium text-[#52525B] underline underline-offset-2 transition-colors hover:text-[#111111] dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA]"
            >
              <span>Open detailed feedback form</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href={`mailto:${contactEmail}?subject=${encodeURIComponent(
                'CopyCat APK Early Access'
              )}`}
              className="inline-flex items-center gap-1.5 font-medium text-[#111111] transition-colors hover:text-[#E83330] dark:text-[#FAFAFA] dark:hover:text-[#E83330]"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Email Team</span>
            </a>
          </div>
        </div>
      </div>
    </Modal>
  );
}
