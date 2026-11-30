import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { trackGoogleFormRedirect } from '../lib/analytics';
import { WaitlistForm } from './WaitlistForm';

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);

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
      id="contact"
      className="scroll-mt-16 border-b border-[#EAEAEA] bg-[#FFFFFF] py-16 sm:py-24 dark:border-[#262626] dark:bg-[#0A0A0A]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2
            className="font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl dark:text-[#FAFAFA]"
            style={{ textWrap: 'balance' }}
          >
            {siteConfig.contact.heading}
          </h2>
        </div>

        {/* 2-Column Pathao-Minimal Hairline Layout */}
        <div className="mt-10 grid overflow-hidden rounded-lg border border-[#EAEAEA] bg-[#FFFFFF] lg:grid-cols-12 dark:border-[#262626] dark:bg-[#141414]">
          {/* Left Panel — Waitlist & Inquiries (Primary) */}
          <div className="flex min-w-0 flex-col justify-between border-b border-[#EAEAEA] p-7 sm:p-9 lg:col-span-7 lg:border-r lg:border-b-0 dark:border-[#262626]">
            <div>
              <h3
                className="font-display text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl dark:text-[#FAFAFA]"
                style={{ textWrap: 'balance' }}
              >
                {siteConfig.contact.queryPanel.heading}
              </h3>
              <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-[#52525B] sm:text-base dark:text-[#A1A1AA]">
                {siteConfig.contact.queryPanel.description}
              </p>
            </div>

            <div className="mt-7 space-y-3.5">
              <WaitlistForm
                source="contact_section"
                inputId="contact-waitlist-email"
                ctaLabel="Join Waitlist"
              />

              <p className="text-xs text-[#52525B] dark:text-[#A1A1AA]">
                Need to send a detailed bug report or question?{' '}
                <a
                  href={siteConfig.contact.googleFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackGoogleFormRedirect({
                      formType: 'contact',
                      source: 'contact_section',
                      url: siteConfig.contact.googleFormUrl,
                    })
                  }
                  className="inline-flex items-center gap-0.5 font-medium text-[#111111] underline underline-offset-2 transition-colors hover:text-[#E83330] dark:text-[#FAFAFA] dark:hover:text-[#E83330]"
                >
                  <span>{siteConfig.contact.queryPanel.ctaLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </p>
            </div>
          </div>

          {/* Right Panel — Direct Email (Secondary) */}
          <div className="flex min-w-0 flex-col justify-between bg-[#FFFFFF] p-7 sm:p-9 lg:col-span-5 dark:bg-[#141414]">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#52525B] dark:text-[#A1A1AA]">
                {siteConfig.contact.emailPanel.label}
              </p>
              <a
                href={`mailto:${contactEmail}`}
                className="mt-3 block break-all font-display text-xl font-bold text-[#111111] transition-colors hover:text-[#E83330] sm:text-2xl dark:text-[#FAFAFA] dark:hover:text-[#E83330]"
              >
                {contactEmail}
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${contactEmail}`}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-[#111111] bg-[#111111] px-4 text-xs font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#27272A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] dark:border-[#FAFAFA] dark:bg-[#FAFAFA] dark:text-[#111111] dark:hover:bg-[#E4E4E7]"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{siteConfig.contact.emailPanel.emailCtaLabel}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-[#EAEAEA] bg-[#FFFFFF] px-4 text-xs font-semibold text-[#111111] whitespace-nowrap transition-colors duration-150 hover:border-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] dark:border-[#262626] dark:bg-[#0A0A0A] dark:text-[#FAFAFA] dark:hover:border-[#FAFAFA] cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#E83330]" aria-hidden="true" />
                    <span>Copied ✓</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{siteConfig.contact.emailPanel.copyCtaLabel}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
