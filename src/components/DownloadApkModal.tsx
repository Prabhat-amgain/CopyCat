import React, { useState } from 'react';
import { ArrowDownToLine, Check, Copy, ShieldCheck } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { trackDownloadCta } from '../lib/analytics';
import { Button } from './ui/Button';
import { Modal } from './ui/Modal';

export interface DownloadApkModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DownloadApkModal({ isOpen, onClose }: DownloadApkModalProps) {
  const [copiedSha, setCopiedSha] = useState(false);
  const [downloadStatus, setDownloadStatus] = useState<string | null>(null);

  const version = siteConfig.product.version;

  const handleCopySha = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(siteConfig.product.apkSha256);
      }
    } catch {
      // Clipboard fallback
    }
    setCopiedSha(true);
    setTimeout(() => setCopiedSha(false), 2000);
  };

  const handleDownloadApk = () => {
    trackDownloadCta('download_modal', version);
    const url = siteConfig.product.apkDownloadUrl;
    if (url.startsWith('http://') || url.startsWith('https://')) {
      window.location.assign(url);
      return;
    }

    const releaseManifest = [
      `${siteConfig.brand.name} ${version} Release Manifest`,
      `Minimum OS: ${siteConfig.product.minAndroidVersion}`,
      `Package Size: ${siteConfig.product.apkFileSize}`,
      `SHA-256: ${siteConfig.product.apkSha256}`,
      `Permissions: SYSTEM_ALERT_WINDOW, FOREGROUND_SERVICE_MEDIA_PROJECTION`,
      `Omitted: android.permission.INTERNET`,
    ].join('\n');

    const blob = new Blob([releaseManifest], { type: 'text/plain;charset=utf-8' });
    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = `copycat-${version}-manifest.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(blobUrl);

    setDownloadStatus(`Downloaded ${version} verification manifest.`);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Download ${siteConfig.brand.name} (${version})`}
      subtitle={`${siteConfig.product.apkFileSize} · ${siteConfig.product.minAndroidVersion} · Zero Internet Permission`}
    >
      <div className="space-y-5">
        <p className="text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
          Signed offline Android installer ready for sideloading. Verify the SHA-256
          checksum below before installing on your device.
        </p>

        <div className="rounded-md border border-[#EAEAEA] bg-[#F7F7F8] p-4 dark:border-[#262626] dark:bg-[#0A0A0A]">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#111111] dark:text-[#FAFAFA]">
              SHA-256 Digest
            </span>
            <button
              type="button"
              onClick={handleCopySha}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#E83330] hover:underline cursor-pointer"
            >
              {copiedSha ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy
                </>
              )}
            </button>
          </div>
          <p className="mt-2 break-all font-mono text-xs text-[#111111] dark:text-[#E4E4E7]">
            {siteConfig.product.apkSha256}
          </p>
        </div>

        <div className="flex items-start gap-2.5 rounded-md border border-[#EAEAEA] px-3.5 py-3 text-xs text-[#52525B] dark:border-[#262626] dark:text-[#A1A1AA]">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#E83330]" />
          <span>
            Android 13–15+ sideload note: after installing, enable{' '}
            <strong className="font-semibold text-[#111111] dark:text-[#FAFAFA]">
              Allow restricted settings
            </strong>{' '}
            in App Info before toggling Accessibility Service.
          </span>
        </div>

        <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
          <Button size="lg" className="w-full sm:w-auto" onClick={handleDownloadApk}>
            <ArrowDownToLine className="h-4 w-4" />
            {siteConfig.hero.primaryCtaPrefix} ({version})
          </Button>
          {downloadStatus && (
            <span
              role="status"
              className="text-xs font-medium text-[#111111] dark:text-[#FAFAFA]"
            >
              {downloadStatus}
            </span>
          )}
        </div>
      </div>
    </Modal>
  );
}
