import React, { useState } from 'react';
import { Check, Copy, Lock } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export function PrivacyProof() {
  const [copiedManifest, setCopiedManifest] = useState(false);

  const handleCopyManifest = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(siteConfig.privacy.manifestSnippet);
      }
    } catch {
      // Safe fallback in restricted contexts
    }
    setCopiedManifest(true);
    setTimeout(() => setCopiedManifest(false), 2000);
  };

  return (
    <section
      id="privacy"
      className="scroll-mt-20 border-b border-[#EAEAEA] bg-[#FFFFFF] py-16 sm:py-24 dark:border-[#262626] dark:bg-[#0A0A0A]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          {/* Left Flagship Safety Narrative */}
          <div className="min-w-0 lg:col-span-5">
            <span className="font-mono text-xs font-bold tracking-wide text-[#E83330]">
              {siteConfig.privacy.badgeText}
            </span>

            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl dark:text-[#FAFAFA]"
              style={{ textWrap: 'balance' }}
            >
              {siteConfig.privacy.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
              {siteConfig.privacy.subheading}
            </p>

            <div className="mt-8 space-y-5 border-t border-[#EAEAEA] pt-6 dark:border-[#262626]">
              {siteConfig.privacy.guarantees.map((item) => (
                <div key={item.title}>
                  <h3 className="text-base font-bold text-[#111111] dark:text-[#FAFAFA]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[15px] leading-[1.65] text-[#52525B] dark:text-[#A1A1AA]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Monochrome AndroidManifest Code Block */}
          <div className="min-w-0 lg:col-span-7">
            <div className="max-w-full overflow-hidden rounded-lg border border-[#262626] bg-[#111111] text-[#FAFAFA] dark:bg-[#141414]">
              <div className="flex items-center justify-between gap-4 border-b border-[#262626] px-5 py-3.5">
                <div className="flex items-center gap-2 text-xs font-medium text-[#A1A1AA]">
                  <Lock className="h-3.5 w-3.5 text-[#E83330]" aria-hidden="true" />
                  <span className="font-mono">{siteConfig.privacy.manifestTitle}</span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyManifest}
                  aria-label="Copy AndroidManifest permissions snippet"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#333333] bg-[#1A1A1A] px-2.5 py-1 text-xs font-medium text-[#FAFAFA] transition-colors hover:bg-[#262626] cursor-pointer"
                >
                  {copiedManifest ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#E83330]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy XML</span>
                    </>
                  )}
                </button>
              </div>

              <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-[#E4E4E7] sm:text-[13px]">
                <code>{siteConfig.privacy.manifestSnippet}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
