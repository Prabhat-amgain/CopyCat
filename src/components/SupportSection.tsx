import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Heart, Mail } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { trackGoogleFormRedirect, trackSupportCta } from '../lib/analytics';
import { formatSupportAmount, resolveSupportCheckoutUrl } from '../lib/support';
import { Button } from './ui/Button';
import { Modal } from './ui/Modal';

export function SupportSection() {
  const presets = siteConfig.support.presets;
  const [selectedAmount, setSelectedAmount] = useState<number>(
    presets[1]?.amount ?? presets[0]?.amount ?? 5
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const selectedPreset =
    presets.find((p) => p.amount === selectedAmount) ?? presets[0];
  const liveCheckoutUrl = resolveSupportCheckoutUrl(
    selectedPreset,
    siteConfig.support.defaultPaymentUrl
  );
  const formattedAmount = formatSupportAmount(selectedPreset.amount);
  const contactEmail = siteConfig.brand.contactEmail;

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(contactEmail);
      }
    } catch {
      // Clipboard fallback
    }
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section
      id="support"
      className="scroll-mt-16 border-b border-[#EAEAEA] bg-[#FFFFFF] py-16 sm:py-24 dark:border-[#262626] dark:bg-[#0A0A0A]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2
            className="font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl dark:text-[#FAFAFA]"
            style={{ textWrap: 'balance' }}
          >
            {siteConfig.support.heading}
          </h2>
          <p className="mt-3 text-base text-[#52525B] dark:text-[#A1A1AA]">
            {siteConfig.support.subheading}
          </p>
        </div>

        <div className="mt-10 grid overflow-hidden rounded-lg border border-[#EAEAEA] bg-[#FFFFFF] lg:grid-cols-12 dark:border-[#262626] dark:bg-[#141414]">
          {/* Left Panel — Amount Selector & Support CTA */}
          <div className="flex min-w-0 flex-col justify-between border-b border-[#EAEAEA] p-7 sm:p-9 lg:col-span-7 lg:border-r lg:border-b-0 dark:border-[#262626]">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#52525B] dark:text-[#A1A1AA]">
                Choose a contribution
              </p>

              <div
                role="group"
                aria-label="Contribution amount"
                className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4"
              >
                {presets.map((preset) => {
                  const isSelected = preset.amount === selectedPreset.amount;
                  return (
                    <button
                      key={preset.amount}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedAmount(preset.amount)}
                      className={`flex flex-col items-start rounded-md border px-4 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] cursor-pointer ${
                        isSelected
                          ? 'border-[#E83330] bg-[#FEF2F2]/70 text-[#111111] dark:bg-[#E83330]/10 dark:text-[#FAFAFA]'
                          : 'border-[#EAEAEA] bg-[#FFFFFF] text-[#111111] hover:border-[#111111] dark:border-[#262626] dark:bg-[#0A0A0A] dark:text-[#FAFAFA] dark:hover:border-[#FAFAFA]'
                      }`}
                    >
                      <span className="font-display text-xl font-bold tabular-nums">
                        {formatSupportAmount(preset.amount)}
                      </span>
                      <span className="mt-0.5 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                        {preset.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              {liveCheckoutUrl ? (
                <a
                  href={liveCheckoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackSupportCta({
                      amount: selectedPreset.amount,
                      source: 'support_section',
                      hasLiveCheckout: true,
                    })
                  }
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#E83330] px-6 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#C82320] active:bg-[#B01D1A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF] dark:focus-visible:ring-offset-[#141414]"
                >
                  <Heart className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {siteConfig.support.ctaLabel} {formattedAmount}
                  </span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <Button
                  size="lg"
                  onClick={() => {
                    trackSupportCta({
                      amount: selectedPreset.amount,
                      source: 'support_section',
                      hasLiveCheckout: false,
                    });
                    setModalOpen(true);
                  }}
                >
                  <Heart className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {siteConfig.support.ctaLabel} {formattedAmount}
                  </span>
                </Button>
              )}

              <span className="text-xs text-[#52525B] dark:text-[#A1A1AA]">
                One-time contribution · Zero subscription
              </span>
            </div>
          </div>

          {/* Right Panel — What Support Funds */}
          <div className="flex min-w-0 flex-col justify-between bg-[#F7F7F8] p-7 sm:p-9 lg:col-span-5 dark:bg-[#111111]">
            <div>
              <h3 className="text-sm font-bold text-[#111111] dark:text-[#FAFAFA]">
                {siteConfig.support.fundingTitle}
              </h3>

              <ul className="mt-4 space-y-3 text-sm text-[#52525B] dark:text-[#A1A1AA]">
                {siteConfig.support.fundingPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#E83330]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-[#EAEAEA] pt-5 text-xs text-[#52525B] dark:border-[#262626] dark:text-[#A1A1AA]">
              Sponsoring a release? Email{' '}
              <a
                href={`mailto:${contactEmail}`}
                className="font-semibold text-[#111111] underline underline-offset-2 hover:text-[#E83330] dark:text-[#FAFAFA] dark:hover:text-[#E83330]"
              >
                {contactEmail}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Honest Direct-Transfer Handoff Modal when hosted checkout URL is not yet configured */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={`Support CopyCat (${formattedAmount})`}
        subtitle="Direct supporter handoff"
      >
        <div className="space-y-5">
          <p className="text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
            Direct card checkout is being finalized. You can request our current payment
            link, bank transfer, or QR details for your {formattedAmount} contribution
            via our team form or email below.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={siteConfig.contact.googleFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackGoogleFormRedirect({
                  formType: 'contact',
                  source: 'support_modal',
                  url: siteConfig.contact.googleFormUrl,
                })
              }
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#E83330] px-5 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#C82320] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330]"
            >
              <span>Request Payment Details</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={`mailto:${contactEmail}?subject=${encodeURIComponent(
                `Support CopyCat (${formattedAmount})`
              )}`}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-[#111111] bg-[#FFFFFF] px-4 text-sm font-semibold text-[#111111] whitespace-nowrap transition-colors hover:bg-[#111111] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] dark:border-[#FAFAFA] dark:bg-[#0A0A0A] dark:text-[#FAFAFA] dark:hover:bg-[#FAFAFA] dark:hover:text-[#111111]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Email {contactEmail}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-md border border-[#EAEAEA] bg-[#FFFFFF] px-4 text-xs font-semibold text-[#111111] hover:border-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] dark:border-[#262626] dark:bg-[#141414] dark:text-[#FAFAFA] dark:hover:border-[#FAFAFA] cursor-pointer"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#E83330]" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>
        </div>
      </Modal>
    </section>
  );
}
