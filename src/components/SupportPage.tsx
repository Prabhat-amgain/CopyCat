import React from 'react';
import { ArrowLeft, Rocket, ShieldCheck } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { SupportSection } from './SupportSection';

export interface SupportPageProps {
  onBackHome: () => void;
}

export function SupportPage({ onBackHome }: SupportPageProps) {
  return (
    <div className="bg-[#FFFFFF] text-[#111111] dark:bg-[#0A0A0A] dark:text-[#FAFAFA]">
      {/* 1. Minimal Editorial Header */}
      <section className="border-b border-[#EAEAEA] py-10 sm:py-16 dark:border-[#262626]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 rounded-xs text-xs font-semibold text-[#52525B] hover:text-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E83330] cursor-pointer dark:text-[#A1A1AA] dark:hover:text-[#FAFAFA]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to {siteConfig.brand.name}</span>
          </button>

          <div className="mt-7 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h1
                className="font-display font-bold tracking-[-0.018em] text-[#111111] dark:text-[#FAFAFA]"
                style={{
                  fontSize: 'clamp(2.1rem, 4vw, 3.25rem)',
                  lineHeight: 1.08,
                }}
              >
                {siteConfig.support.heading}
              </h1>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-[#52525B] sm:text-lg dark:text-[#A1A1AA]">
                {siteConfig.support.subheading}
              </p>
            </div>

            {/* Concrete Indie Milestone Banner */}
            <div className="rounded-lg border border-[#EAEAEA] bg-[#F7F7F8] p-4 sm:p-5 lg:col-span-5 dark:border-[#262626] dark:bg-[#141414]">
              <div className="flex items-start gap-3">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#E83330]/10 text-[#E83330]">
                  <Rocket className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold tracking-wide text-[#111111] uppercase dark:text-[#FAFAFA]">
                    Current Goal · Google Play Launch ($25)
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                    Publishing CopyCat on Google Play removes sideload Play Protect
                    warnings and Android 13+ Restricted Settings friction for every user.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#52525B] dark:text-[#A1A1AA]">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-[#E83330]" aria-hidden="true" />
              One-time voluntary contribution
            </span>
            <span>·</span>
            <span>No subscriptions</span>
            <span>·</span>
            <span>Global (Ko-fi &amp; PayPal) + Nepal (eSewa &amp; Khalti)</span>
          </div>
        </div>
      </section>

      {/* 2. Interactive Contribution Panel */}
      <SupportSection standalone />
    </div>
  );
}
